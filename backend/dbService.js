const mysql = require("mysql2");
const dotenv = require("dotenv");
dotenv.config();

let instance = null;

const connection = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: process.env.DB_PORT,
});

connection.connect((err) => {
  if (err) {
    console.log(err.message);
  }
  console.log("db " + connection.state);
});

class DbService {
  static getDbServiceInstance() {
    return instance ? instance : new DbService();
  }

  async getAllData() {
    try {
      const response = await new Promise((resolve, reject) => {
        const query = "SELECT * FROM fs1";
        connection.query(query, (err, results) => {
          if (err) reject(new Error(err.message));
          resolve(results);
        });
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async createNewBill(reqBody) {
    return new Promise((resolve, reject) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return reject(transactionError);
        }

        try {
          // 1. Reduce stock balance after sale
          await new Promise((resolve, reject) => {
            const query = `
                        UPDATE stockbalance
                        SET balance = balance - ?
                        WHERE metalType = ?
                    `;

            connection.query(
              query,
              [Number(reqBody.weight), reqBody.itemName],
              (err, result) => {
                if (err) {
                  return reject(err);
                }

                if (result.affectedRows === 0) {
                  // Metal type does not exist.
                  // Create a new record with negative balance.
                  const insertQuery = `
                                    INSERT INTO stockbalance
                                    (metalType, balance)
                                    VALUES (?, ?)
                                `;

                  connection.query(
                    insertQuery,
                    [reqBody.itemName, -Number(reqBody.weight)],
                    (insertErr, insertResult) => {
                      if (insertErr) {
                        return reject(insertErr);
                      }

                      resolve(insertResult);
                    },
                  );
                } else {
                  resolve(result);
                }
              },
            );
          });

          // 2. Insert new bill into fs1
          const response = await new Promise((resolve, reject) => {
            const query = `
                        INSERT INTO fs1
                        (
                            id, billNo, billDate, customerName, gstNo,
                            panNo, address, itemName, weight, unitPrice,
                            amount, sgstp, sgstAmt, cgstp, cgstAmt,
                            igstp, igstAmt, tcsp, tcsAmt, totalBill,
                            transactionType
                        )
                        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
                    `;

            connection.query(
              query,
              [
                reqBody.id,
                reqBody.billNo,
                reqBody.billDate,
                reqBody.customerName,
                reqBody.gstNo,
                reqBody.panNo,
                reqBody.address,
                reqBody.itemName,
                reqBody.weight,
                reqBody.unitPrice,
                reqBody.amount,
                reqBody.sgstp,
                reqBody.sgstAmt,
                reqBody.cgstp,
                reqBody.cgstAmt,
                reqBody.igstp,
                reqBody.igstAmt,
                reqBody.tcsp,
                reqBody.tcsAmt,
                reqBody.totalBill,
                reqBody.transactionType,
              ],
              (err, result) => {
                if (err) {
                  return reject(err);
                }

                if (!result || result.affectedRows !== 1) {
                  return reject(new Error("Bill insertion failed"));
                }

                resolve(result);
              },
            );
          });

          // 3. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => {
                reject(err);
              });
            }

            // Return success only after successful commit
            resolve({
              success: true,
              message: "Bill created and stock balance updated successfully",
              data: response,
            });
          });
        } catch (error) {
          connection.rollback(() => {
            reject(error);
          });
        }
      });
    });
  }

  async deleteRowById(id) {
    return new Promise((resolve, reject) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return reject(transactionError);
        }

        try {
          // 1. Fetch existing bill details
          const bill = await new Promise((resolve, reject) => {
            const query = `
            SELECT itemName, weight
            FROM fs1
            WHERE id = ?
            FOR UPDATE
          `;

            connection.query(query, [id], (err, result) => {
              if (err) return reject(err);
              resolve(result[0] || null);
            });
          });

          if (!bill) {
            throw new Error("Bill record not found");
          }

          // 2. Restore bill weight to stock balance
          await new Promise((resolve, reject) => {
            const query = `
            UPDATE stockbalance
            SET balance = balance + ?
            WHERE metalType = ?
          `;

            connection.query(
              query,
              [Number(bill.weight), bill.itemName],
              (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows === 0) {
                  // Metal type does not exist.
                  // Create a new balance record with restored weight.
                  const insertQuery = `
                  INSERT INTO stockbalance (metalType, balance)
                  VALUES (?, ?)
                `;

                  connection.query(
                    insertQuery,
                    [bill.itemName, Number(bill.weight)],
                    (insertErr, insertResult) => {
                      if (insertErr) return reject(insertErr);
                      resolve(insertResult);
                    },
                  );
                } else {
                  resolve(result);
                }
              },
            );
          });

          // 3. Delete bill from fs1
          const response = await new Promise((resolve, reject) => {
            const query = `
            DELETE FROM fs1
            WHERE id = ?
          `;

            connection.query(query, [id], (err, result) => {
              if (err) return reject(err);

              if (result.affectedRows !== 1) {
                return reject(new Error("Bill deletion failed"));
              }

              resolve(result.affectedRows);
            });
          });

          // 4. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => reject(err));
            }

            resolve(true);
          });
        } catch (error) {
          connection.rollback(() => reject(error));
        }
      });
    });
  }

  async editRowById(reqBody) {
    return new Promise((resolve, reject) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return reject(transactionError);
        }

        try {
          // 1. Fetch existing bill record
          const oldBill = await new Promise((resolve, reject) => {
            const query = `
            SELECT itemName, weight
            FROM fs1
            WHERE id = ?
            FOR UPDATE
          `;

            connection.query(query, [reqBody.id], (err, result) => {
              if (err) return reject(err);
              resolve(result[0] || null);
            });
          });

          if (!oldBill) {
            throw new Error("Bill record not found");
          }

          // 2. Restore old bill weight to stock balance
          await new Promise((resolve, reject) => {
            const query = `
            UPDATE stockbalance
            SET balance = balance + ?
            WHERE metalType = ?
          `;

            connection.query(
              query,
              [Number(oldBill.weight), oldBill.itemName],
              (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows === 0) {
                  // Metal type does not exist.
                  // Create a new balance record with restored weight.
                  const insertQuery = `
                  INSERT INTO stockbalance (metalType, balance)
                  VALUES (?, ?)
                `;

                  connection.query(
                    insertQuery,
                    [oldBill.itemName, Number(oldBill.weight)],
                    (insertErr, insertResult) => {
                      if (insertErr) return reject(insertErr);
                      resolve(insertResult);
                    },
                  );
                } else {
                  resolve(result);
                }
              },
            );
          });

          // 3. Deduct new bill weight from stock balance
          await new Promise((resolve, reject) => {
            const query = `
            UPDATE stockbalance
            SET balance = balance - ?
            WHERE metalType = ?
          `;

            connection.query(
              query,
              [Number(reqBody.weight), reqBody.itemName],
              (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows === 0) {
                  // Metal type does not exist.
                  // Create a new record with negative balance.
                  const insertQuery = `
                  INSERT INTO stockbalance (metalType, balance)
                  VALUES (?, ?)
                `;

                  connection.query(
                    insertQuery,
                    [reqBody.itemName, -Number(reqBody.weight)],
                    (insertErr, insertResult) => {
                      if (insertErr) return reject(insertErr);
                      resolve(insertResult);
                    },
                  );
                } else {
                  resolve(result);
                }
              },
            );
          });

          // 4. Update bill record in fs1
          const response = await new Promise((resolve, reject) => {
            const query = `
            UPDATE fs1
            SET id = ?,
                billNo = ?,
                billDate = ?,
                customerName = ?,
                gstNo = ?,
                panNo = ?,
                transactionType = ?,
                address = ?,
                itemName = ?,
                weight = ?,
                unitPrice = ?,
                amount = ?,
                sgstp = ?,
                sgstAmt = ?,
                cgstp = ?,
                cgstAmt = ?,
                igstp = ?,
                igstAmt = ?,
                tcsp = ?,
                tcsAmt = ?,
                totalBill = ?
            WHERE id = ?
          `;

            connection.query(
              query,
              [
                reqBody.id,
                reqBody.billNo,
                reqBody.billDate,
                reqBody.customerName,
                reqBody.gstNo,
                reqBody.panNo,
                reqBody.transactionType,
                reqBody.address,
                reqBody.itemName,
                reqBody.weight,
                reqBody.unitPrice,
                reqBody.amount,
                reqBody.sgstp,
                reqBody.sgstAmt,
                reqBody.cgstp,
                reqBody.cgstAmt,
                reqBody.igstp,
                reqBody.igstAmt,
                reqBody.tcsp,
                reqBody.tcsAmt,
                reqBody.totalBill,
                reqBody.id,
              ],
              (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows === 0) {
                  return reject(new Error("Bill update failed"));
                }

                resolve(result);
              },
            );
          });

          // 5. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => reject(err));
            }

            resolve({
              success: true,
              message: "Bill updated and stock balance adjusted successfully",
              data: response,
            });
          });
        } catch (error) {
          connection.rollback(() => reject(error));
        }
      });
    });
  }

  async searchByColumn(columnName, columnValue) {
    try {
      const response = await new Promise((resolve, reject) => {
        const query = `SELECT * FROM fs1 WHERE ${columnName} LIKE ?`;
        connection.query(query, "%" + [columnValue] + "%", (err, results) => {
          if (err) reject(new Error(err.message));
          resolve(results);
        });
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async searchByDateRange(fromDate, toDate) {
    try {
      const response = await new Promise((resolve, reject) => {
        const query = "SELECT * FROM fs1 WHERE billDate BETWEEN ? AND ?";
        connection.query(query, [fromDate, toDate], (err, results) => {
          if (err) reject(new Error(err.message));
          resolve(results);
        });
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async getStockBalance() {
    try {
      const response = await new Promise((resolve, reject) => {
        const query = "SELECT * FROM stockbalance";
        connection.query(query, (err, results) => {
          if (err) reject(new Error(err.message));
          resolve(results);
        });
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async getStockEntriesList() {
    try {
      const response = await new Promise((resolve, reject) => {
        const query = "SELECT * FROM stock";
        connection.query(query, (err, results) => {
          if (err) reject(new Error(err.message));
          resolve(results);
        });
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async addStock(reqBody) {
    return new Promise((resolve, reject) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return reject(transactionError);
        }

        try {
          // 1. Insert stock entry
          await new Promise((resolve, reject) => {
            const query = `
            INSERT INTO stock
            (id, billNo, metalType, billDate, weight, gramRate)
            VALUES (?, ?, ?, ?, ?, ?)
          `;

            connection.query(
              query,
              [
                reqBody.id,
                reqBody.billNo,
                reqBody.metalType,
                reqBody.billDate,
                reqBody.weight,
                reqBody.gramRate,
              ],
              (err, result) => {
                if (err) return reject(err);
                resolve(result);
              },
            );
          });

          // 2. Fetch existing stock balance
          const stockBalance = await new Promise((resolve, reject) => {
            const query = `
            SELECT metalType, balance
            FROM stockbalance
            WHERE metalType = ?
            FOR UPDATE
          `;

            connection.query(query, [reqBody.metalType], (err, result) => {
              if (err) return reject(err);
              resolve(result);
            });
          });

          let updatedBalance;

          if (!stockBalance.length) {
            // 3. Create new stock balance record
            updatedBalance = Number(reqBody.weight);

            await new Promise((resolve, reject) => {
              const query = `
              INSERT INTO stockbalance (metalType, balance)
              VALUES (?, ?)
            `;

              connection.query(
                query,
                [reqBody.metalType, updatedBalance],
                (err, result) => {
                  if (err) return reject(err);
                  resolve(result);
                },
              );
            });
          } else {
            // 4. Update existing stock balance
            const currentBalance = Number(stockBalance[0].balance) || 0;

            updatedBalance = currentBalance + Number(reqBody.weight);

            await new Promise((resolve, reject) => {
              const query = `
              UPDATE stockbalance
              SET balance = ?
              WHERE metalType = ?
            `;

              connection.query(
                query,
                [updatedBalance, stockBalance[0].metalType],
                (err, result) => {
                  if (err) return reject(err);
                  resolve(result);
                },
              );
            });
          }

          // 5. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => reject(err));
            }

            resolve({
              success: true,
              message: "Stock added and balance updated successfully",
              balance: updatedBalance,
            });
          });
        } catch (error) {
          // Rollback if any operation fails
          connection.rollback(() => reject(error));
        }
      });
    });
  }

  async deleteStockByRowId(id) {
    return new Promise((resolve, reject) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return resolve(false);
        }

        try {
          // 1. Fetch stock details before deleting
          const stock = await new Promise((resolve, reject) => {
            const query = `
                        SELECT metalType, weight
                        FROM stock
                        WHERE id = ?
                        FOR UPDATE
                    `;

            connection.query(query, [id], (err, result) => {
              if (err) return reject(err);
              resolve(result[0]);
            });
          });

          // Stock record not found
          if (!stock) {
            return connection.rollback(() => resolve(false));
          }

          // 2. Subtract weight from stockbalance
          await new Promise((resolve, reject) => {
            const query = `
                        UPDATE stockbalance
                        SET balance = balance - ?
                        WHERE metalType = ?
                    `;

            connection.query(
              query,
              [stock.weight, stock.metalType],
              (err, result) => {
                if (err) return reject(err);
                if (result.affectedRows !== 1) {
                  return reject(new Error("Stock balance record not found"));
                }
                resolve(result);
              },
            );
          });

          // 3. Delete stock record
          await new Promise((resolve, reject) => {
            const query = `DELETE FROM stock WHERE id = ?`;

            connection.query(query, [id], (err, result) => {
              if (err) return reject(err);
              resolve(result);
            });
          });

          // 4. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => resolve(false));
            }

            resolve(true);
          });
        } catch (error) {
          connection.rollback(() => resolve(false));
        }
      });
    });
  }

  async updateStockById(reqBody) {
    return new Promise((resolve) => {
      connection.beginTransaction(async (transactionError) => {
        if (transactionError) {
          return resolve(false);
        }

        try {
          // 1. Fetch existing stock record
          const oldStock = await new Promise((resolve, reject) => {
            const query = `
                        SELECT metalType, weight
                        FROM stock
                        WHERE id = ?
                        FOR UPDATE
                    `;

            connection.query(query, [reqBody.id], (err, result) => {
              if (err) return reject(err);
              resolve(result[0]);
            });
          });

          if (!oldStock) {
            return connection.rollback(() => resolve(false));
          }

          // 2. Subtract old weight from existing metal balance
          await new Promise((resolve, reject) => {
            const query = `
                        UPDATE stockbalance
                        SET totalWeight = totalWeight - ?
                        WHERE metalType = ?
                        AND totalWeight >= ?
                    `;

            connection.query(
              query,
              [oldStock.weight, oldStock.metalType, oldStock.weight],
              (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows !== 1) {
                  return reject(
                    new Error(
                      "Insufficient stock balance or balance record not found",
                    ),
                  );
                }

                resolve(result);
              },
            );
          });

          // 3. Add new weight to the new metal balance
          await new Promise((resolve, reject) => {
            const query = `
                        INSERT INTO stockbalance (metalType, totalWeight)
                        VALUES (?, ?)
                        ON DUPLICATE KEY UPDATE
                        totalWeight = totalWeight + VALUES(totalWeight)
                    `;

            connection.query(
              query,
              [reqBody.metalType, reqBody.weight],
              (err, result) => {
                if (err) return reject(err);
                resolve(result);
              },
            );
          });

          // 4. Update stock record
          const response = await new Promise((resolve, reject) => {
            const query = `
                        UPDATE stock
                        SET billNo = ?,
                            metalType = ?,
                            billDate = ?,
                            weight = ?,
                            gramRate = ?
                        WHERE id = ?
                    `;

            connection.query(
              query,
              [
                reqBody.billNo,
                reqBody.metalType,
                reqBody.billDate,
                reqBody.weight,
                reqBody.gramRate,
                reqBody.id,
              ],
              (err, result) => {
                if (err) return reject(err);
                resolve(result);
              },
            );
          });

          // 5. Commit transaction
          connection.commit((err) => {
            if (err) {
              return connection.rollback(() => resolve(false));
            }

            resolve(response);
          });
        } catch (error) {
          connection.rollback(() => resolve(false));
        }
      });
    });
  }
}

module.exports = DbService;
