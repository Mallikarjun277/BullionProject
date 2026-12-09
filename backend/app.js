
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables before importing DB service
dotenv.config({
  path: path.join(__dirname, ".env")
});

const dbService = require("./dbService");

const app = express();

const USERNAME = "admin";
const PASSWORD = "admin123";

const port = process.env.PORT || 5000;
const HOST = "127.0.0.1";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --------------------------------------------------
// Common Error Handler
// --------------------------------------------------

function handleError(res, error) {
  console.error("API Error:", error);

  if (!res.headersSent) {
    res.status(500).json({
      message: "Something went wrong. Please try again.",
      success: false
    });
  }
}

// --------------------------------------------------
// Bill APIs
// --------------------------------------------------

app.post("/createNewBill", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.createNewBill(req.body);

    res.json({
      message: "Row inserted",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/getAll", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.getAllData();

    res.json({
      message: "Get all data",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.delete("/deleteRowById/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = dbService.getDbServiceInstance();
    const result = await db.deleteRowById(id);

    res.json({
      message: "Row deleted",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.patch("/updateRowById", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.editRowById(req.body);

    res.json({
      message: "Row updated",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/searchByDateRange", async (req, res) => {
  try {
    const { fromDate, toDate } = req.body;
    const db = dbService.getDbServiceInstance();
    const result = await db.searchByDateRange(fromDate, toDate);

    res.json({
      message: "Get audit details",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/searchByColumn", async (req, res) => {
  try {
    const { columnName, searchValue } = req.body;
    const db = dbService.getDbServiceInstance();
    const result = await db.searchByColumn(columnName, searchValue);

    res.json({
      message: `Search by ${columnName}`,
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

// --------------------------------------------------
// Stock APIs
// --------------------------------------------------

app.get("/getStockBalance", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.getStockBalance();

    res.json({
      message: "Get stock balance",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/getStockEntriesList", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.getStockEntriesList();

    res.json({
      message: "Get stock entries",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/addStock", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.addStock(req.body);

    res.json({
      message: "Row inserted",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.delete("/deleteStockByRowId/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = dbService.getDbServiceInstance();
    const result = await db.deleteStockByRowId(id);

    res.json({
      message: "Row deleted",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

app.patch("/updateStockById", async (req, res) => {
  try {
    const db = dbService.getDbServiceInstance();
    const result = await db.updateStockById(req.body);

    res.json({
      message: "Row updated",
      success: true,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

// --------------------------------------------------
// Login API
// --------------------------------------------------

app.post("/login", async (req, res) => {
  try {
    const { userName, password } = req.body;

    const decodedUsername = Buffer
      .from(userName || "", "base64")
      .toString("utf8");

    const decodedPassword = Buffer
      .from(password || "", "base64")
      .toString("utf8");

    if (
      decodedUsername !== USERNAME ||
      decodedPassword !== PASSWORD
    ) {
      return res.status(400).json({
        message: "Login failed",
        success: false
      });
    }

    return res.status(200).json({
      message: "Login",
      success: true
    });

  } catch (error) {
    handleError(res, error);
  }
});

// --------------------------------------------------
// Health Check
// --------------------------------------------------

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Bullion Billing backend is running"
  });
});

// --------------------------------------------------
// Start Server
// --------------------------------------------------

const server = app.listen(port, HOST, () => {
  console.log(
    `Bullion Billing backend running at http://${HOST}:${port}`
  );
});

server.on("error", error => {
  console.error("Backend server error:", error);
});
