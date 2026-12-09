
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
      console.log(`${serviceName} is running.`);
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

  for (let i = 0; i < maxAttempts; i++) {
    const isHealthy = await new Promise(resolve => {
      const request = http.get(
        `http://127.0.0.1:${CONFIG.backendPort}/health`,
        response => {
          response.resume();
          resolve(response.statusCode === 200);
        }
      );

      request.setTimeout(2000, () => {
        request.destroy();
        resolve(false);
      });

      request.on("error", () => {
        resolve(false);
      });
    });

    if (isHealthy) {
      console.log("Backend health check successful.");
      return true;
    }

    await delay(1000);
  }

  throw new Error(
    "Backend health check failed. Please check the backend logs."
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

  console.log(`Launching XAMPP: ${fileName}`);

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
    console.error(
      `Failed to launch ${fileName}:`,
      error
    );
  });

  child.unref();

  return child;
}

async function ensureXamppService(
  serviceName,
  port
) {
  if (await isPortOpen(port)) {
    console.log(`${serviceName} is already running.`);
    return;
  }

  console.log(`Starting ${serviceName}...`);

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

  console.log(`${serviceName} started successfully.`);
}

async function startXampp() {
  console.log("Checking XAMPP services...");

  await ensureXamppService(
    "Apache",
    CONFIG.apachePort
  );

  await ensureXamppService(
    "MySQL",
    CONFIG.mysqlPort
  );

  console.log("XAMPP services are ready.");
}

// --------------------------------------------------
// Backend Startup
// --------------------------------------------------

function startBackend() {
  console.log(
    isDev
      ? "Starting Node backend in development mode..."
      : "Starting Node backend in production mode..."
  );

  if (!fs.existsSync(BACKEND_ENTRY)) {
    throw new Error(
      `Backend entry file not found: ${BACKEND_ENTRY}`
    );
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
    child = utilityProcess.fork(
      BACKEND_ENTRY,
      [],
      {
        cwd: backendDir,
        env: {
          ...process.env,
          NODE_ENV: "production"
        },
        stdio: "pipe",
        serviceName: "Bullion Billing Backend"
      }
    );
  }

  child.stdout?.on("data", data => {
    console.log(
      `[BACKEND] ${data.toString().trim()}`
    );
  });

  child.stderr?.on("data", data => {
    console.error(
      `[BACKEND] ${data.toString().trim()}`
    );
  });

  child.on("error", error => {
    console.error(
      "Backend startup error:",
      error
    );
  });

  child.on("exit", (code, signal) => {
    console.log(
      `Backend exited. Code: ${code}, Signal: ${signal}`
    );
  });

  return child;
}

// --------------------------------------------------
// Frontend Startup (Development Only)
// --------------------------------------------------

function startFrontend() {
  console.log("Starting Vue frontend...");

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

  child.stdout.on("data", data => {
    console.log(
      `[VUE] ${data.toString().trim()}`
    );
  });

  child.stderr.on("data", data => {
    console.error(
      `[VUE] ${data.toString().trim()}`
    );
  });

  child.on("error", error => {
    console.error(
      "Frontend startup error:",
      error
    );
  });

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
  }

  console.log("Application services are ready.");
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
      console.error("Frontend failed to load:", {
        errorCode,
        errorDescription,
        validatedURL
      });
    }
  );

  mainWindow.webContents.on(
    "render-process-gone",
    (event, details) => {
      console.error(
        "Renderer process crashed:",
        details
      );
    }
  );

  mainWindow.webContents.on(
    "console-message",
    (event, details) => {
      console.log(
        "[BROWSER]",
        details.message
      );
    }
  );

  try {
    if (isDev) {
      console.log(
        "Loading development frontend:",
        FRONTEND_URL
      );

      await mainWindow.loadURL(FRONTEND_URL);
    } else {
      console.log(
        "Loading production frontend:",
        FRONTEND_INDEX
      );

      await mainWindow.loadFile(FRONTEND_INDEX);
    }

    console.log("Frontend loaded successfully.");

    mainWindow.show();

    if (isDev) {
      mainWindow.webContents.openDevTools();
    }

  } catch (error) {
    console.error(
      "Electron frontend loading error:",
      error
    );

    dialog.showErrorBox(
      "Frontend Loading Error",
      error.message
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

  console.log(`Stopping ${serviceName}...`);

  if (isUtilityProcess) {
    child.kill();

    console.log(`${serviceName} stopped.`);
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
        console.log(
          `${serviceName} may already be stopped.`
        );
      } else {
        console.log(`${serviceName} stopped.`);
      }
    }
  );
}

function stopServices() {
  console.log("Stopping application services...");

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
    console.log(
      `Bullion Billing starting in ${isDev ? "development" : "production"} mode`
    );

    await startXampp();

    await startApplicationServices();

    await createWindow();

    console.log(
      "Bullion Billing started successfully."
    );

  } catch (error) {
    console.error(
      "Application startup failed:",
      error
    );

    dialog.showErrorBox(
      "Bullion Billing Startup Error",
      error.message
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
