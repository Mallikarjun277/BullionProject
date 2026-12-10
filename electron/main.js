
const {
  app,
  BrowserWindow,
  dialog,
  utilityProcess
} = require("electron");

const { spawn, execFile } = require("child_process");
const net = require("net");
const http = require("http");
const path = require("path");
const fs = require("fs");

// --------------------------------------------------
// Startup Logging
// --------------------------------------------------

const logDirectory = app.getPath("userData");
const logFile = path.join(logDirectory, "bullion-startup.log");

function writeLog(message) {
  const timestamp = new Date().toISOString();

  try {
    fs.mkdirSync(logDirectory, { recursive: true });

    const lines = String(message)
      .split(/\r?\n/)
      .filter(line => line.length > 0);

    for (const line of lines) {
      fs.appendFileSync(
        logFile,
        `[${timestamp}] ${line}\n`,
        "utf8"
      );
    }
  } catch (error) {
    console.error("Unable to write startup log:", error);
  }
}

function logInfo(message) {
  console.log(message);
  writeLog(message);
}

function logError(message, error) {
  console.error(message, error || "");

  writeLog(
    `${message}${error ? `: ${error.stack || error.message || error}` : ""}`
  );
}

// --------------------------------------------------
// Application State
// --------------------------------------------------

let mainWindow;
let backendProcess;
let frontendProcess;
let isQuitting = false;

const isDev = !app.isPackaged;

// --------------------------------------------------
// Project Paths
// --------------------------------------------------

const rootDir = app.getAppPath();

const frontendDir = path.join(rootDir, "frontend");

const backendDir = isDev
  ? path.join(rootDir, "backend")
  : path.join(process.resourcesPath, "backend");

const CONFIG = {
  xamppDir: "C:\\xampp",

  apachePort: 80,
  mysqlPort: 3306,

  backendPort: 5000,
  frontendPort: 5173
};

const FRONTEND_URL =
  `http://127.0.0.1:${CONFIG.frontendPort}`;

const BACKEND_ENTRY = path.join(
  backendDir,
  "app.js"
);

const FRONTEND_INDEX = path.join(
  frontendDir,
  "dist",
  "index.html"
);

const BACKEND_ENV = path.join(backendDir, ".env");
const BACKEND_PACKAGE = path.join(backendDir, "package.json");
const BACKEND_MODULES = path.join(backendDir, "node_modules");

// --------------------------------------------------
// Utility Functions
// --------------------------------------------------

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function isPortOpen(port) {
  return new Promise(resolve => {
    const socket = new net.Socket();

    socket.setTimeout(1000);

    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });

    socket.once("error", () => {
      socket.destroy();
      resolve(false);
    });

    socket.once("timeout", () => {
      socket.destroy();
      resolve(false);
    });

    socket.connect(port, "127.0.0.1");
  });
}

async function waitForPort(
  port,
  serviceName,
  timeout = 60000
) {
  const maxAttempts = Math.ceil(timeout / 1000);

  for (let i = 0; i < maxAttempts; i++) {
    if (await isPortOpen(port)) {
      logInfo(`${serviceName} is running.`);
      return true;
    }

    await delay(1000);
  }

  throw new Error(
    `${serviceName} failed to start within ${timeout / 1000} seconds.`
  );
}

// --------------------------------------------------
// Backend Health Check
// --------------------------------------------------

async function waitForBackendHealth(timeout = 60000) {
  const maxAttempts = Math.ceil(timeout / 1000);

  const healthUrl =
    `http://127.0.0.1:${CONFIG.backendPort}/health`;

  logInfo(`Waiting for backend health check: ${healthUrl}`);

  for (let i = 0; i < maxAttempts; i++) {
    const isHealthy = await new Promise(resolve => {
      const request = http.get(healthUrl, response => {
        response.resume();
        resolve(response.statusCode === 200);
      });

      request.setTimeout(2000, () => {
        request.destroy();
        resolve(false);
      });

      request.on("error", () => {
        resolve(false);
      });
    });

    if (isHealthy) {
      logInfo("Backend health check successful.");
      return true;
    }

    await delay(1000);
  }

  writeLog(
    `Backend health check timed out after ${timeout / 1000} seconds.`
  );

  writeLog(
    `Backend expected URL: ${healthUrl}`
  );

  throw new Error(
    `Backend health check failed after ${timeout / 1000} seconds. Log file: ${logFile}`
  );
}

// --------------------------------------------------
// XAMPP Startup
// --------------------------------------------------

function startBatchFile(fileName) {
  const batchPath = path.join(
    CONFIG.xamppDir,
    fileName
  );

  logInfo(`Launching XAMPP: ${batchPath}`);

  if (!fs.existsSync(batchPath)) {
    throw new Error(`XAMPP batch file not found: ${batchPath}`);
  }

  const child = spawn(
    "cmd.exe",
    [
      "/d",
      "/c",
      "start",
      '""',
      "/min",
      batchPath
    ],
    {
      cwd: CONFIG.xamppDir,
      windowsHide: true,
      detached: true,
      stdio: "ignore"
    }
  );

  child.on("error", error => {
    logError(`Failed to launch ${fileName}`, error);
  });

  child.unref();

  return child;
}

async function ensureXamppService(
  serviceName,
  port
) {
  if (await isPortOpen(port)) {
    logInfo(`${serviceName} is already running.`);
    return;
  }

  logInfo(`Starting ${serviceName}...`);

  const scriptName =
    serviceName === "Apache"
      ? "apache_start.bat"
      : "mysql_start.bat";

  startBatchFile(scriptName);

  await waitForPort(
    port,
    serviceName,
    60000
  );

  logInfo(`${serviceName} started successfully.`);
}

async function startXampp() {
  logInfo("Checking XAMPP services...");

  if (!fs.existsSync(CONFIG.xamppDir)) {
    throw new Error(
      `XAMPP directory not found: ${CONFIG.xamppDir}`
    );
  }

  await ensureXamppService(
    "Apache",
    CONFIG.apachePort
  );

  await ensureXamppService(
    "MySQL",
    CONFIG.mysqlPort
  );

  logInfo("XAMPP services are ready.");
}

// --------------------------------------------------
// Backend Process Logging
// --------------------------------------------------

function attachProcessLogging(child, processName) {
  if (child.stdout) {
    child.stdout.on("data", data => {
      const output = data.toString().trim();

      if (output) {
        logInfo(`[${processName}] ${output}`);
      }
    });
  } else {
    writeLog(`[${processName}] stdout stream is unavailable.`);
  }

  if (child.stderr) {
    child.stderr.on("data", data => {
      const output = data.toString().trim();

      if (output) {
        logError(`[${processName} ERROR] ${output}`);
      }
    });
  } else {
    writeLog(`[${processName}] stderr stream is unavailable.`);
  }

  child.on("error", error => {
    logError(`${processName} process error`, error);
  });

  child.on("exit", (code, signal) => {
    writeLog(
      `${processName} exited. Code: ${code}, Signal: ${signal}`
    );
  });
}

// --------------------------------------------------
// Backend Startup
// --------------------------------------------------

function startBackend() {
  logInfo(
    isDev
      ? "Starting Node backend in development mode..."
      : "Starting Node backend in production mode..."
  );

  logInfo(`Backend directory: ${backendDir}`);
  logInfo(`Backend entry: ${BACKEND_ENTRY}`);
  logInfo(`Backend environment file: ${BACKEND_ENV}`);
  logInfo(`Backend package file: ${BACKEND_PACKAGE}`);
  logInfo(`Backend node_modules: ${BACKEND_MODULES}`);

  // Check required backend files.

  const requiredPaths = [
    { name: "Backend app.js", path: BACKEND_ENTRY },
    { name: "Backend package.json", path: BACKEND_PACKAGE },
    { name: "Backend .env", path: BACKEND_ENV },
    { name: "Backend node_modules", path: BACKEND_MODULES }
  ];

  for (const item of requiredPaths) {
    const exists = fs.existsSync(item.path);

    writeLog(
      `${item.name} exists: ${exists} (${item.path})`
    );

    if (!exists) {
      throw new Error(
        `${item.name} not found: ${item.path}`
      );
    }
  }

  let child;

  if (isDev) {
    child = spawn(
      "cmd.exe",
      [
        "/d",
        "/s",
        "/c",
        "npm run dev"
      ],
      {
        cwd: backendDir,
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
        shell: false
      }
    );
  } else {
    logInfo("Launching packaged backend using Electron utility process...");

    child = utilityProcess.fork(
      BACKEND_ENTRY,
      [],
      {
        cwd: backendDir,
        env: {
          ...process.env,
          NODE_ENV: "production"
        },
        stdio: ["ignore", "pipe", "pipe"],
        serviceName: "Bullion Billing Backend"
      }
    );
  }

  if (!child) {
    throw new Error("Backend process could not be created.");
  }

  attachProcessLogging(child, "BACKEND");

  logInfo("Backend process launch requested successfully.");

  return child;
}

// --------------------------------------------------
// Frontend Startup (Development Only)
// --------------------------------------------------

function startFrontend() {
  logInfo("Starting Vue frontend...");

  const child = spawn(
    "cmd.exe",
    [
      "/d",
      "/s",
      "/c",
      "npm run dev -- --host 127.0.0.1"
    ],
    {
      cwd: frontendDir,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      shell: false
    }
  );

  attachProcessLogging(child, "VUE");

  return child;
}

// --------------------------------------------------
// Start Application Services
// --------------------------------------------------

async function startApplicationServices() {
  backendProcess = startBackend();

  await waitForBackendHealth(60000);

  if (isDev) {
    frontendProcess = startFrontend();

    await waitForPort(
      CONFIG.frontendPort,
      "Vue frontend"
    );
  } else {
    if (!fs.existsSync(FRONTEND_INDEX)) {
      throw new Error(
        `Production frontend not found: ${FRONTEND_INDEX}. Run npm run build in frontend first.`
      );
    }

    logInfo(`Production frontend found: ${FRONTEND_INDEX}`);
  }

  logInfo("Application services are ready.");
}

// --------------------------------------------------
// Electron Window
// --------------------------------------------------

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 650,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#f5f6fa",

    webPreferences: {
      preload: path.join(
        rootDir,
        "electron",
        "preload.js"
      ),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.webContents.on(
    "did-fail-load",
    (
      event,
      errorCode,
      errorDescription,
      validatedURL
    ) => {
      const message = JSON.stringify({
        errorCode,
        errorDescription,
        validatedURL
      });

      logError(`Frontend failed to load: ${message}`);
    }
  );

  mainWindow.webContents.on(
    "render-process-gone",
    (event, details) => {
      logError(
        `Renderer process crashed: ${JSON.stringify(details)}`
      );
    }
  );

  mainWindow.webContents.on(
    "console-message",
    (event, details) => {
      writeLog(`[BROWSER] ${details.message}`);
    }
  );

  try {
    if (isDev) {
      logInfo(`Loading development frontend: ${FRONTEND_URL}`);

      await mainWindow.loadURL(FRONTEND_URL);
    } else {
      logInfo(`Loading production frontend: ${FRONTEND_INDEX}`);

      await mainWindow.loadFile(FRONTEND_INDEX);
    }

    logInfo("Frontend loaded successfully.");

    mainWindow.show();

    if (isDev) {
      mainWindow.webContents.openDevTools();
    }

  } catch (error) {
    logError("Electron frontend loading error", error);

    dialog.showErrorBox(
      "Frontend Loading Error",
      `${error.message}\n\nLog file: ${logFile}`
    );

    throw error;
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// --------------------------------------------------
// Process Shutdown
// --------------------------------------------------

function stopProcess(
  child,
  serviceName,
  isUtilityProcess = false
) {
  if (!child) return;

  logInfo(`Stopping ${serviceName}...`);

  if (isUtilityProcess) {
    child.kill();

    logInfo(`${serviceName} stopped.`);
    return;
  }

  if (!child.pid) return;

  execFile(
    "taskkill",
    [
      "/pid",
      String(child.pid),
      "/T",
      "/F"
    ],
    error => {
      if (error) {
        logInfo(`${serviceName} may already be stopped.`);
      } else {
        logInfo(`${serviceName} stopped.`);
      }
    }
  );
}

function stopServices() {
  logInfo("Stopping application services...");

  stopProcess(
    backendProcess,
    "Node backend",
    !isDev
  );

  stopProcess(
    frontendProcess,
    "Vue frontend"
  );

  // Apache and MySQL intentionally remain running.
}

// --------------------------------------------------
// Application Lifecycle
// --------------------------------------------------

app.whenReady().then(async () => {
  try {
    writeLog("========================================");
    logInfo("Bullion Billing startup initiated.");
    logInfo(`Mode: ${isDev ? "development" : "production"}`);
    logInfo(`App version: ${app.getVersion()}`);
    logInfo(`User data directory: ${logDirectory}`);
    logInfo(`Log file: ${logFile}`);
    logInfo(`Packaged: ${app.isPackaged}`);
    logInfo(`App path: ${rootDir}`);
    logInfo(`Resources path: ${process.resourcesPath}`);

    await startXampp();

    await startApplicationServices();

    await createWindow();

    logInfo("Bullion Billing started successfully.");

  } catch (error) {
    logError("Application startup failed", error);

    dialog.showErrorBox(
      "Bullion Billing Startup Error",
      `${error.message}\n\nPlease share this log file:\n${logFile}`
    );

    app.quit();
  }
});

app.on("before-quit", () => {
  if (!isQuitting) {
    isQuitting = true;
    stopServices();
  }
});

app.on("window-all-closed", () => {
  app.quit();
});
