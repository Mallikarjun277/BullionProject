<template>
  <div class="bill-page">
    <form class="bill-form" :style="formStyles" @submit.prevent="onCreateBill">
      <!-- Header -->
      <div class="form-header">
        <div>
          <h2>{{ bill.id ? "Update Bill" : "Create New Bill" }}</h2>
          <p>Enter customer and bullion transaction details</p>
        </div>

        <div class="bill-number">
          <span>INVOICE NO. </span>
          <strong>#{{ bill.billNo }}</strong>
        </div>
      </div>

      <!-- Customer Details -->
      <section class="form-section customer-section">
        <div class="section-heading">
          <span class="section-icon">👤</span>
          <div>
            <h3>Customer Details</h3>
            <p>Basic customer information</p>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-field">
            <label for="customerName">Customer Name <span>*</span></label>
            <input
              id="customerName"
              v-model="bill.customerName"
              type="text"
              placeholder="Enter customer name"
              required
              @input="$emit('hide-notification')"
            />
          </div>

          <div class="form-field">
            <label for="billDate">Bill Date <span>*</span></label>
            <input
              id="billDate"
              v-model="bill.billDate"
              type="date"
              required
              @change="onBillDateChanged"
            />
          </div>

          <div class="form-field full-width">
            <label for="address">Address</label>
            <input
              id="address"
              v-model="bill.address"
              type="text"
              placeholder="Enter customer address"
              @input="$emit('hide-notification')"
            />
          </div>

          <div class="form-field">
            <label for="gstNo">GST Number</label>
            <input
              id="gstNo"
              v-model="bill.gstNo"
              type="text"
              placeholder="Enter GST number"
              @input="$emit('hide-notification')"
            />
          </div>

          <div class="form-field">
            <label for="panNo">PAN Number</label>
            <input
              id="panNo"
              v-model="bill.panNo"
              type="text"
              placeholder="Enter PAN number"
              @input="$emit('hide-notification')"
            />
          </div>
        </div>
      </section>

      <!-- Item Details and Tax Breakdown -->
      <div class="details-grid">
        <!-- Item Details -->
        <section class="form-section details-section">
          <div class="section-heading">
            <span class="section-icon">⚖️</span>
            <div>
              <h3>Item Details</h3>
              <p>Bullion product and pricing information</p>
            </div>
          </div>

          <div class="form-grid">
            <div class="product-selection">
              <div class="form-field">
                <label for="itemName">Product <span>*</span></label>
                <select
                  id="itemName"
                  v-model="bill.itemName"
                  @change="$emit('hide-notification')"
                >
                  <option value="SILVER 999">999 Silver</option>
                  <option value="GOLD 999">999 Gold</option>
                </select>
              </div>

              <div
                v-if="bill.itemName"
                class="available-stock"
                :class="availableStock <= 0 ? 'stock-unavailable' : 'stock-available'"
              >
                <span class="stock-label"> Available Stock </span>

                <strong>
                  {{
                    availableStock.toLocaleString("en-IN", {
                      minimumFractionDigits: 3,
                      maximumFractionDigits: 3,
                    })
                  }}
                  <small>g</small>
                </strong>

                <span class="stock-status">
                  <span class="status-dot"></span>
                  {{ availableStock <= 0 ? 'Out of Stock' : 'In Stock' }}
                </span>
              </div>
            </div>

            <div class="form-field">
              <label for="transaction">Payment Mode</label>
              <select
                id="transaction"
                v-model="bill.transactionType"
                @change="$emit('hide-notification')"
              >
                <option value="CASH">Cash</option>
                <option value="RTGS">RTGS</option>
                <option value="NEFT">NEFT</option>
              </select>
            </div>

            <div class="form-field">
              <label for="weight">Weight (grams) <span>*</span></label>
              <input
                id="weight"
                v-model="bill.weight"
                type="number"
                step="0.001"
                min="0"
                placeholder="0.000"
                required
                @change="onPriceUpdated"
              />
            </div>

            <div class="form-field">
              <label for="unitPrice">Unit Price (₹) <span>*</span></label>
              <input
                id="unitPrice"
                v-model="bill.unitPrice"
                type="number"
                min="0"
                placeholder="0.00"
                required
                @change="onPriceUpdated"
              />
            </div>
          </div>

          <!-- Item Amount -->
          <div class="amount-preview">
            <div>
              <span>Item Amount</span>
              <small>Weight × Unit Price</small>
            </div>

            <strong>
              ₹
              {{
                Number(bill.amount || 0).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })
              }}
            </strong>
          </div>
        </section>

        <!-- Tax Breakdown -->
        <section class="form-section details-section tax-section">
          <div class="section-heading">
            <span class="section-icon">🧾</span>
            <div>
              <h3>Tax Breakdown</h3>
              <p>Configure applicable tax percentages</p>
            </div>
          </div>

          <div class="tax-grid">
            <!-- CGST -->
            <div class="tax-card">
              <label for="cgst">CGST</label>

              <div class="tax-inputs">
                <div>
                  <input
                    id="cgst"
                    v-model="bill.cgstp"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0"
                    @change="onPriceUpdated"
                  />
                  <small>Rate (%)</small>
                </div>

                <div>
                  <strong class="calculated-field">
                    ₹ {{ Number(bill.cgstAmt || 0).toFixed(2) }}
                  </strong>
                  <small>Amount</small>
                </div>
              </div>
            </div>

            <!-- SGST -->
            <div class="tax-card">
              <label for="sgst">SGST</label>

              <div class="tax-inputs">
                <div>
                  <input
                    id="sgst"
                    v-model="bill.sgstp"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0"
                    @change="onPriceUpdated"
                  />
                  <small>Rate (%)</small>
                </div>

                <div>
                  <strong class="calculated-field">
                    ₹ {{ Number(bill.sgstAmt || 0).toFixed(2) }}
                  </strong>
                  <small>Amount</small>
                </div>
              </div>
            </div>

            <!-- IGST -->
            <div class="tax-card">
              <label for="igst">IGST</label>

              <div class="tax-inputs">
                <div>
                  <input
                    id="igst"
                    v-model="bill.igstp"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0"
                    @change="onPriceUpdated"
                  />
                  <small>Rate (%)</small>
                </div>

                <div>
                  <strong class="calculated-field">
                    ₹ {{ Number(bill.igstAmt || 0).toFixed(2) }}
                  </strong>
                  <small>Amount</small>
                </div>
              </div>
            </div>

            <!-- TCS -->
            <div class="tax-card">
              <label for="tcs">TCS</label>

              <div class="tax-inputs">
                <div>
                  <input
                    id="tcs"
                    v-model="bill.tcsp"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0"
                    @change="onPriceUpdated"
                  />
                  <small>Rate (%)</small>
                </div>

                <div>
                  <strong class="calculated-field">
                    ₹ {{ Number(bill.tcsAmt || 0).toFixed(2) }}
                  </strong>
                  <small>Amount</small>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Bill Summary -->
      <section class="bill-summary">
        <div>
          <span>Invoice Total </span>
          <small> (Including applicable taxes)</small>
        </div>

        <strong>
          ₹
          {{
            Number(bill.totalBill || 0).toLocaleString("en-IN", {
              minimumFractionDigits: 0,
            })
          }}
        </strong>
      </section>

      <!-- Footer -->
      <div class="form-footer">
        <div class="required-note">* Required fields</div>

        <button
          type="submit"
          class="submit-button"
          :style="btnStyles"
          :disabled="isSubmitDisabled"
        >
          {{ bill.id ? "Update Bill" : "Create Bill" }}
          <span>→</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from "vue";
import type { IBill, INotification } from "../../types/bullion-types";
import { DEFAULT_BILL } from "../../constants/bullion-constants";
import {
  createNewBill,
  updateRowById,
  fetchAllBills,
  fetchStockBalance,
} from "../../utils/backend-services";
import type AppState from "../../app-state";
import { cloneDeep, isEqual } from "lodash";
import { useRouter } from "vue-router";

const bill = ref<IBill>(cloneDeep(DEFAULT_BILL));

const router = useRouter();
const appState = inject("appState") as AppState;

const isSubmitDisabled = computed(() => {
  const isSubmitDisabled =
    !bill.value.billNo ||
    !bill.value.billDate ||
    !bill.value.customerName ||
    !bill.value.itemName ||
    !bill.value.weight ||
    !bill.value.unitPrice;
  if (bill.value.id) {
    return isSubmitDisabled || isEqual(bill.value, appState.selectedBill);
  }
  return isSubmitDisabled;
});

const btnStyles = computed(() => {
  return { ...appState.selectedTheme, color: "#FFFFFF" };
});

const formStyles = computed(() => {
  const formHeight = appState.height;
  return {
    "max-height": `${formHeight}px`,
    "overflow-y": "auto",
  };
});

const availableStock = computed(() => {
  const stock = appState.stockBalance.find((item) => item.metalType === bill.value.itemName);
  return stock ? stock.balance : 0;
});

const emit = defineEmits<{
  (event: "show-notification", data: INotification): void;
  (event: "hide-notification"): void;
}>();

onMounted(async () => {
  await getStockBalance();
  if (appState.selectedBill) {
    bill.value = cloneDeep(appState.selectedBill);
  }
  if (!bill.value.id) {
    const billNo = await setBillNo();
    bill.value.billNo = billNo || 0;
    setBillDate();
  }
});

function setBillDate() {
  if (appState.selectedDate) {
    bill.value.billDate = appState.selectedDate;
  } else {
    bill.value.billDate = new Date().toISOString().split("T")[0];
  }
}

function onBillDateChanged() {
  console.log(bill.value.billDate);
  emit("hide-notification");
  appState.selectedDate = bill.value.billDate;
}

function isWithinCurrentFinancialYear(dateString: string) {
  const inputDate = new Date(dateString);
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1; // Months are zero-indexed in JavaScript

  let financialYearStart, financialYearEnd;

  // If current month is before April, financial year is from last year April to this year March
  if (currentMonth < 4) {
    financialYearStart = new Date(`${currentYear - 1}-04-01`);
    financialYearEnd = new Date(`${currentYear}-03-31`);
  } else {
    // If current month is April or later, financial year is from this year April to next year March
    financialYearStart = new Date(`${currentYear}-04-01`);
    financialYearEnd = new Date(`${currentYear + 1}-03-31`);
  }

  return inputDate >= financialYearStart && inputDate <= financialYearEnd;
}

async function setBillNo() {
  try {
    const allBills: IBill[] = await fetchAllBills();
    const currentYearBills = allBills.filter((bill) =>
      isWithinCurrentFinancialYear(bill.billDate),
    );
    if (currentYearBills.length) {
      currentYearBills.sort((a, b) => a.billNo - b.billNo);
      const lastBill = currentYearBills.splice(-1, 1);
      if (lastBill) {
        return lastBill[0].billNo + 1;
      } else {
        return 1;
      }
    } else {
      return 1;
    }
  } catch (error) {
    emit("show-notification", {
      message: "Failed to generate bill number. Please reload...",
      isSuccess: false,
    });
  }
}

async function getStockBalance() {
  emit("hide-notification");
  try {
    appState.stockBalance = await fetchStockBalance();
  } catch (error) {
    emit("show-notification", {
      message: "Error fetching stock balance. Please try again...",
      isSuccess: false,
    });
  }
}

function onPriceUpdated() {
  emit("hide-notification");
  bill.value.weight = bill.value.weight
    ? parseFloat(bill.value.weight).toFixed(3)
    : bill.value.weight;
  const { weight, unitPrice } = bill.value;
  const amount = weight * unitPrice;
  bill.value.amount = +amount.toFixed(2);
  const cgstAmt = (bill.value.amount * bill.value.cgstp) / 100;
  const sgstAmt = (bill.value.amount * bill.value.sgstp) / 100;
  const igstAmt = (bill.value.amount * bill.value.igstp) / 100;
  const tcsAmt = (bill.value.amount * bill.value.tcsp) / 100;
  bill.value.cgstAmt = +cgstAmt.toFixed(2);
  bill.value.sgstAmt = +sgstAmt.toFixed(2);
  bill.value.igstAmt = +igstAmt.toFixed(2);
  bill.value.tcsAmt = +tcsAmt.toFixed(2);
  const totalValue =
    bill.value.amount +
    bill.value.cgstAmt +
    bill.value.sgstAmt +
    bill.value.igstAmt +
    bill.value.tcsAmt;
  bill.value.totalBill = Math.ceil(totalValue);
}

async function onCreateBill() {
  emit("hide-notification");
  if (bill.value.id) {
    try {
      const response = await updateRowById(bill.value);
      if (response) {
        appState.printBill = cloneDeep(bill.value);
        bill.value = cloneDeep(DEFAULT_BILL);
        appState.selectedBill = cloneDeep(bill.value);
        emit("show-notification", {
          message: "Bill updated successfully.",
          isSuccess: true,
        });
        router.push({ path: "/invoice" });
      }
    } catch (error) {
      emit("show-notification", {
        message: "Error updating bill. Please try again...",
        isSuccess: false,
      });
    }
  } else {
    const newBill = { ...bill.value, id: new Date().getTime().toString() };
    try {
      const response = await createNewBill(newBill);
      if (response) {
        bill.value = cloneDeep(DEFAULT_BILL);
        appState.selectedBill = cloneDeep(bill.value);
        emit("show-notification", {
          message: "Bill created successfully.",
          isSuccess: true,
        });
        appState.printBill = cloneDeep(newBill);
        router.push({ path: "/invoice" });
      }
    } catch (error) {
      emit("show-notification", {
        message: "Error creating bill. Please try again...",
        isSuccess: false,
      });
    }
  }
}
</script>

<style lang="scss" scoped>
/* ==========================================
   PAGE BACKGROUND
========================================== */
.bill-page {
  min-height: 100%;
  height: 100%;
  padding-left: 24px;
  overflow-y: auto;
  box-sizing: border-box;

  background:
    radial-gradient(
      ellipse at 5% 5%,
      rgba(190, 215, 248, 0.42) 0%,
      transparent 38%
    ),
    radial-gradient(
      ellipse at 95% 90%,
      rgba(222, 215, 246, 0.35) 0%,
      transparent 38%
    ),
    linear-gradient(135deg, #f4f7fc 0%, #edf2f9 50%, #f8f9fc 100%);
}

/* ==========================================
   MAIN FORM
========================================== */

.bill-form {
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-sizing: border-box;
}

/* ==========================================
   HEADER
========================================== */

.form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 2px;
  margin-right: 24px;
  margin-top: 10px;
}

.form-header h2 {
  margin: 0;
  color: #1c3558;
  font-size: 22px;
  font-weight: 700;
}

.bill-number {
  padding: 9px 16px;
  border: 1px solid #dce7f5;
  border-radius: 10px;
  background: #ffffff;
  color: #315f98;
  font-size: 14px;
  font-weight: 700;
}

/* ==========================================
   COMMON SECTION CARD
========================================== */

.form-section {
  min-width: 0;
  padding: 22px 24px;
  border: 1px solid #e3eaf4;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 5px 18px rgba(30, 55, 90, 0.05);
  box-sizing: border-box;
}

/* Customer section */

.customer-section {
  background: linear-gradient(120deg, #ffffff 0%, #f7faff 100%);
  border-left: 4px solid #548bd0;
  margin-right: 24px;
}

/* ==========================================
   SECTION HEADING
========================================== */

.section-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f7;
  color: #1c3558;
  font-size: 17px;
  font-weight: 700;
}

.section-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #3975c6;
  font-size: 19px;
}

/* ==========================================
   CUSTOMER FORM GRID
========================================== */

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 18px;
}

.full-width {
  grid-column: 1 / -1;
}

/* ==========================================
   FORM FIELDS
========================================== */

.form-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 7px;
}

.form-field label {
  color: #52627a;
  font-size: 13px;
  font-weight: 600;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  min-height: 42px;
  padding: 10px 12px;
  border: 1px solid #dce4ef;
  border-radius: 9px;
  outline: none;
  background: #ffffff;
  color: #26364d;
  font-family: inherit;
  font-size: 14px;
  box-sizing: border-box;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.form-field input:hover,
.form-field select:hover,
.form-field textarea:hover {
  border-color: #b7c9df;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: #548bd0;
  box-shadow: 0 0 0 3px rgba(84, 139, 208, 0.13);
}

.form-field input::placeholder,
.form-field textarea::placeholder {
  color: #a2adbd;
}

.form-field input:disabled,
.form-field select:disabled {
  background: #f2f5f9;
  color: #7b8798;
  cursor: not-allowed;
}

/* ==========================================
   PRODUCT SELECTION + AVAILABLE STOCK
========================================== */

.product-selection {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 12px;
  min-width: 0;
}

.available-stock {
  min-width: 145px;
  min-height: 42px;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;

  border: 1px solid #cfe5d8;
  border-radius: 9px;

  background: linear-gradient(
    120deg,
    #f0faf4,
    #e7f5ed
  );

  box-sizing: border-box;
}

/* ==========================================
   STOCK STATUS VARIANTS
========================================== */

/* Available Stock - Green */
.stock-available {
  border-color: #cfe5d8;
  background: linear-gradient(120deg, #f0faf4, #e7f5ed);
}

.stock-available > strong {
  color: #187747;
}

.stock-available .stock-label {
  color: #648472;
}

.stock-available .stock-status {
  color: #32845a;
}

.stock-available .status-dot {
  background: #27ae60;
}

/* Out of Stock - Red */
.stock-unavailable {
  border-color: #f1caca;
  background: linear-gradient(120deg, #fff3f3, #fde8e8);
}

.stock-unavailable > strong {
  color: #c62828;
}

.stock-unavailable .stock-label {
  color: #a66b6b;
}

.stock-unavailable .stock-status {
  color: #c62828;
}

.stock-unavailable .status-dot {
  background: #dc3545;
}

.stock-label {
  color: #648472;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.available-stock > strong {
  color: #187747;
  font-size: 17px;
  font-weight: 800;
  white-space: nowrap;
}

.available-stock > strong small {
  font-size: 11px;
  font-weight: 600;
}

.stock-status {
  display: flex;
  align-items: center;
  gap: 5px;

  color: #32845a;
  font-size: 10px;
  font-weight: 600;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #27ae60;
}

/* Responsive */
@media (max-width: 480px) {
  .product-selection {
    grid-template-columns: 1fr;
  }

  .available-stock {
    min-height: 65px;
  }
}

/* ==========================================
   ITEM DETAILS + TAX BREAKDOWN
========================================== */

.details-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 20px;
}

.details-grid > .details-section,
.details-grid > .tax-section {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
  margin-right: 0;
  box-sizing: border-box;
}

/* Item Details */
.details-grid > .details-section:first-child {
  background: linear-gradient(145deg, #ffffff, #f1f7ff);
  border-left: 3px solid #5792d8;
}

/* Tax Breakdown */
.details-grid > .tax-section {
  background: linear-gradient(145deg, #ffffff, #f6f4ff);
  border-left: 3px solid #8a78d6;
  margin-right: 24px;
}

/* ==========================================
   TAX GRID - 2 COLUMNS
   CGST | SGST
   IGST | TCS
========================================== */

.tax-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
}

/* Individual tax card */
.tax-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 14px;
  border: 1px solid #e2e7f0;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.9);
  box-sizing: border-box;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.tax-card:hover {
  border-color: #b9b2e5;
  box-shadow: 0 4px 12px rgba(75, 68, 150, 0.07);
}

/* CGST / SGST / IGST / TCS labels */
.tax-card > label {
  display: block;
  margin-bottom: 12px;
  color: #554b91;
  font-size: 14px;
  font-weight: 700;
}

/* Rate and calculated amount side by side */
.tax-inputs {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

/* Both tax field columns */
.tax-inputs > div {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 6px;
}

/* Percentage input */
.tax-inputs input {
  display: block;
  width: 100%;
  min-width: 0;
  height: 40px;
  padding: 8px;
  border: 1px solid #dce4ef;
  border-radius: 8px;
  outline: none;
  background: #ffffff;
  color: #26364d;
  font-size: 14px;
  box-sizing: border-box;
}

.tax-inputs input:focus {
  border-color: #8577ca;
  box-shadow: 0 0 0 3px rgba(133, 119, 202, 0.12);
}

/* Rate / Amount captions */
.tax-inputs small {
  display: block;
  color: #8792a3;
  font-size: 11px;
  font-weight: 500;
}

/* Calculated tax amount */
.tax-inputs .calculated-field {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  min-width: 0;
  min-height: 40px;
  padding: 8px;
  border: 1px solid #e4e6f2;
  border-radius: 8px;
  background: #f3f4fb;
  box-sizing: border-box;
}

strong.calculated-field {
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
  color: #51478c;
  font-weight: bold;
}

/* ==========================================
   RESPONSIVE
========================================== */

@media (max-width: 850px) {
  .details-grid {
    grid-template-columns: 1fr;
  }

  .details-grid > .details-section,
  .details-grid > .tax-section {
    height: auto;
  }
}

@media (max-width: 480px) {
  .tax-grid {
    gap: 10px;
  }

  .tax-card {
    padding: 10px;
  }

  .tax-inputs {
    gap: 7px;
  }

  .tax-inputs input,
  .tax-inputs .calculated-field {
    padding: 7px 5px;
    font-size: 12px;
  }
}
/* ==========================================
   AMOUNT PREVIEW
========================================== */

.amount-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding: 15px 16px;
  border: 1px solid #d7e6fa;
  border-radius: 12px;
  background: linear-gradient(110deg, #eaf3ff, #f4f8ff);
  color: #245b9c;
  font-weight: 700;
}

/* ==========================================
   BILL SUMMARY
========================================== */

.bill-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 28px;
  border: 1px solid #263f65;
  border-radius: 16px;
  margin-right: 24px;
  background: linear-gradient(120deg, #172b4d 0%, #243f69 100%);
  box-shadow: 0 8px 22px rgba(23, 43, 77, 0.16);
  color: #ffffff;
}

.bill-summary h3,
.bill-summary .summary-label {
  margin: 0;
  color: #d5e0f0;
  font-size: 15px;
  font-weight: 600;
}

.bill-summary .summary-amount,
.bill-summary .total-amount {
  color: #f4d58d;
  font-size: 30px;
  font-weight: 800;
}

/* ==========================================
   FOOTER
========================================== */

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 0 12px;
}

.required-note {
  color: #8995a6;
  font-size: 12px;
}

.submit-button {
  min-width: 150px;
  padding: 12px 24px;
  border: none;
  border-radius: 9px;
  margin-right: 24px;
  background: linear-gradient(120deg, #326db4, #24558f);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(43, 99, 165, 0.2);
  transition: all 0.2s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-1px);
  background: linear-gradient(120deg, #285f9f, #1d477b);
  box-shadow: 0 6px 14px rgba(43, 99, 165, 0.25);
}

.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

/* ==========================================
   TABLET
========================================== */

@media (max-width: 1000px) {
  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-section {
    padding: 20px;
  }
}

/* ==========================================
   MOBILE
========================================== */

@media (max-width: 850px) {
  .bill-page {
    padding: 14px;
  }

  .details-grid {
    grid-template-columns: 1fr;
  }

  .details-section,
  .tax-section {
    height: auto;
  }

  .amount-preview {
    margin-top: 20px;
  }
}

@media (max-width: 600px) {
  .form-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-section {
    padding: 16px;
    border-radius: 12px;
  }

  .section-heading {
    font-size: 15px;
  }

  .tax-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .tax-card {
    padding: 10px;
  }

  .bill-summary {
    align-items: flex-start;
    flex-direction: column;
    padding: 20px;
    gap: 8px;
  }

  .bill-summary .summary-amount,
  .bill-summary .total-amount {
    font-size: 26px;
  }

  .form-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .submit-button {
    width: 100%;
  }
}

@media (max-width: 380px) {
  .tax-grid {
    grid-template-columns: 1fr;
  }
}

p,
h3 {
  margin-top: 0.5em;
  margin-bottom: 0.5em;
}
</style>
