
<template>
  <div class="stock-page">
    <div class="stock-container">
      <!-- Page Header -->
      <div class="form-header">
        <div>
          <h2>Stock Management</h2>
          <p>Manage gold and silver bullion stock entries</p>
        </div>

        <div class="stock-badge">
          <span>⚖️</span>
          <strong>Stock Register</strong>
        </div>
      </div>

      <!-- Add Stock Form -->
      <section class="form-section add-stock-section">
        <div class="section-heading">
          <span class="section-icon">📦</span>
          <div>
            <h3>Add New Stock</h3>
            <p>Enter purchase and bullion stock details</p>
          </div>
        </div>

        <form @submit.prevent="onAddStock">
          <div class="stock-form-grid">
            <div class="form-field">
              <label for="stockDate">Date <span>*</span></label>
              <input
                id="stockDate"
                v-model="stock.billDate"
                type="date"
                required
              >
            </div>

            <div class="form-field">
              <label for="stockBillNo">Bill No.</label>
              <input
                id="stockBillNo"
                v-model.trim="stock.billNo"
                type="text"
                placeholder="Enter bill number"
                required
              >
            </div>

            <div class="form-field">
              <label for="stockItem">Item Name <span>*</span></label>
              <select
                id="stockItem"
                v-model="stock.metalType"
                required
              >
                <option value="GOLD 999">
                  999 GOLD
                </option>
                <option value="SILVER 999">
                  999 SILVER
                </option>
              </select>
            </div>

            <div class="form-field">
              <label for="stockWeight">Weight (grams) <span>*</span></label>
              <input
                id="stockWeight"
                v-model.number="stock.weight"
                type="number"
                min="0.001"
                step="0.001"
                placeholder="0.000"
                required
              >
            </div>

            <div class="form-field">
              <label for="gramRate">Gram Rate (₹) <span>*</span></label>
              <input
                id="gramRate"
                v-model.number="stock.gramRate"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                required
              >
            </div>
          </div>

          <!-- Amount Preview -->
          <div class="stock-form-footer">
            <div class="stock-amount">
              <div>
                <span>Stock Value</span>
                <small>Weight × Gram Rate</small>
              </div>

              <strong>₹ {{ formatAmount(stockValue) }}</strong>
            </div>

            <button
              type="submit"
              class="submit-button"
              :disabled="isAddDisabled"
              @click="onAddStockClicked"
            >
              Add Stock
              <span>→</span>
            </button>
          </div>
        </form>
      </section>

      <!-- Stock Tables -->
      <div class="stock-tables-grid">
        <!-- GOLD STOCK -->
        <section class="form-section stock-list-section gold-section">
          <div class="table-heading">
            <div class="table-title">
              <span class="metal-icon gold-icon">🥇</span>
              <div>
                <h3>Gold Stock</h3>
                <p>GOLD 999 inventory</p>
              </div>
            </div>

            <div class="table-actions">
              <div class="stock-count gold-count">
                {{ goldStocksList.length }} Entries
              </div>

              <button
                type="button"
                class="action-button delete-button"
                :disabled="!selectedGoldStock"
                @click="onDeleteStock(selectedGoldStock)"
              >
                🗑 Delete
              </button>

              <button
                type="button"
                class="action-button download-button"
                :disabled="!goldStocksList.length"
                @click="onDownloadStock('GOLD 999', goldStocksList)"
              >
                ↓ Download
              </button>
            </div>
          </div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th class="select-column">
                    Select
                  </th>
                  <th>Bill Date</th>
                  <th>Bill No.</th>
                  <th>Item Type</th>
                  <th class="text-right">
                    Weight
                  </th>
                  <th class="text-right">
                    Gram Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in goldStocksList"
                  :key="item.id || index"
                  :class="{
                    'selected-row': selectedGoldId === item.id
                  }"
                >
                  <td class="select-column">
                    <input
                      v-model="selectedGoldId"
                      type="radio"
                      name="goldStockSelection"
                      :value="item.id"
                      :aria-label="`Select gold stock ${item.billNo}`"
                    >
                  </td>

                  <td>{{ formatDate(item.billDate) }}</td>

                  <td class="bill-no">
                    {{ item.billNo }}
                  </td>

                  <td>
                    <span class="item-tag gold-tag">
                      {{ item.metalType }}
                    </span>
                  </td>

                  <td class="text-right numeric">
                    {{ formatWeight(item.weight) }}
                  </td>

                  <td class="text-right numeric">
                    ₹ {{ formatAmount(item.gramRate) }}
                  </td>
                </tr>

                <tr v-if="!goldStocksList.length">
                  <td
                    colspan="6"
                    class="empty-state"
                  >
                    <span>📦</span>
                    <strong>No gold stock entries</strong>
                    <small>New gold entries will appear here</small>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- SILVER STOCK -->
        <section class="form-section stock-list-section silver-section">
          <div class="table-heading">
            <div class="table-title">
              <span class="metal-icon silver-icon">🥈</span>
              <div>
                <h3>Silver Stock</h3>
                <p>SILVER 999 inventory</p>
              </div>
            </div>

            <div class="table-actions">
              <div class="stock-count silver-count">
                {{ silverStocksList.length }} Entries
              </div>

              <button
                type="button"
                class="action-button delete-button"
                :disabled="!selectedSilverStock"
                @click="onDeleteStock(selectedSilverStock)"
              >
                🗑 Delete
              </button>

              <button
                type="button"
                class="action-button download-button"
                :disabled="!silverStocksList.length"
                @click="onDownloadStock('SILVER 999', silverStocksList)"
              >
                ↓ Download
              </button>
            </div>
          </div>

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th class="select-column">
                    Select
                  </th>
                  <th>Bill Date</th>
                  <th>Bill No.</th>
                  <th>Item Type</th>
                  <th class="text-right">
                    Weight
                  </th>
                  <th class="text-right">
                    Gram Rate
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr
                  v-for="(item, index) in silverStocksList"
                  :key="item.id || index"
                  :class="{
                    'selected-row': selectedSilverId === item.id
                  }"
                >
                  <td class="select-column">
                    <input
                      v-model="selectedSilverId"
                      type="radio"
                      name="silverStockSelection"
                      :value="item.id"
                      :aria-label="`Select silver stock ${item.billNo}`"
                    >
                  </td>

                  <td>{{ formatDate(item.billDate) }}</td>

                  <td class="bill-no">
                    {{ item.billNo }}
                  </td>

                  <td>
                    <span class="item-tag silver-tag">
                      {{ item.metalType }}
                    </span>
                  </td>

                  <td class="text-right numeric">
                    {{ formatWeight(item.weight) }}
                  </td>

                  <td class="text-right numeric">
                    ₹ {{ formatAmount(item.gramRate) }}
                  </td>
                </tr>

                <tr v-if="!silverStocks.length">
                  <td
                    colspan="6"
                    class="empty-state"
                  >
                    <span>📦</span>
                    <strong>No silver stock entries</strong>
                    <small>New silver entries will appear here</small>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DOWNLOAD_COLUMNS_STOCK } from '@/constants/bullion-constants';
import type { INotification, IStock } from '@/types/bullion-types';
import { addStock, deleteStockById, fetchStockEntriesList } from '@/utils/backend-services';
import { exportTableToExcel } from '@/utils/excel-utils';
import { ref, computed, watch, onMounted } from 'vue';

const props = withDefaults(defineProps<{
  stocks?: IStock[];
}>(), {
  stocks: () => []
});

const emit = defineEmits<{
  (event: 'show-notification', data: INotification): void;
  (event: 'hide-notification'): void;
}>();

function getTodayDate() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split('T')[0];
}

const stock = ref<IStock>({
  id: '',
  billDate: getTodayDate(),
  billNo: '',
  metalType: 'GOLD 999',
  weight: 0,
  gramRate: 0
});

// Selected rows
const selectedGoldId = ref<string | null>(null);
const selectedSilverId = ref<string | null>(null);
const goldStocks = ref<IStock[]>([]);
const silverStocks = ref<IStock[]>([]);

const isAddDisabled = computed(() => {
  return (
    !stock.value.billDate ||
    !stock.value.weight ||
    !stock.value.gramRate ||
    stock.value.weight <= 0 ||
    stock.value.gramRate <= 0
  );
});

// Stock value preview
const stockValue = computed(() => {
  return Number(
    (
      Number(stock.value.weight || 0) *
      Number(stock.value.gramRate || 0)
    ).toFixed(2)
  );
});

// Gold and Silver stock lists
const goldStocksList = computed(() => {
  return goldStocks.value
    .filter(item => item.metalType === 'GOLD 999')
    .slice()
    .sort((a, b) => b.billDate.localeCompare(a.billDate));
});

const silverStocksList = computed(() => {
  return silverStocks.value
    .filter(item => item.metalType === 'SILVER 999')
    .slice()
    .sort((a, b) => b.billDate.localeCompare(a.billDate));
});

// Selected stock records
const selectedGoldStock = computed(() => {
  return goldStocks.value.find(
    item => item.id === selectedGoldId.value
  ) || null;
});

const selectedSilverStock = computed(() => {
  return silverStocks.value.find(
    item => item.id === selectedSilverId.value
  ) || null;
});

// Clear selection when selected entry is removed or changes metal
watch(goldStocks, (stocks) => {
  if (
    selectedGoldId.value &&
    !stocks.some(item => item.id === selectedGoldId.value)
  ) {
    selectedGoldId.value = null;
  }
});

watch(silverStocks, (stocks) => {
  if (
    selectedSilverId.value &&
    !stocks.some(item => item.id === selectedSilverId.value)
  ) {
    selectedSilverId.value = null;
  }
});

onMounted(async () => {
  await fetchInitialStocks();
});

async function fetchInitialStocks() {
  emit('hide-notification');
  try {
    const stockBalance: IStock[] = await fetchStockEntriesList();
    console.log('Fetched stock balance:', stockBalance);
    stockBalance.forEach(item => {
      if (item.metalType === 'GOLD 999') {
        goldStocks.value.push(item);
      } else if (item.metalType === 'SILVER 999') {
        silverStocks.value.push(item);
      }
    });
    emit('show-notification', { message: 'Stock balance fetched successfully.', isSuccess: true });
  } catch (error) {
    console.log('Error fetching stock balance:', error);
    emit('show-notification', { message: 'Error fetching stock balance.', isSuccess: false });
  }
}

// Formatting helpers
function formatAmount(value: number) {
  return Number(value || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatWeight(value: number) {
  return Number(value || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3
  });
}

function formatDate(value: string) {
  if (!value) return '-';

  const [year, month, day] = value.split('-');

  return `${day}-${month}-${year}`;
}

// Delete stock
async function onDeleteStock(item: IStock | null) {
  if (!item) return;
  try {
    const response = await deleteStockById(item.id);
    if (response) {
      if (item.metalType === 'GOLD 999') {
        goldStocks.value = goldStocks.value.filter(stock => stock.id !== item.id);
        selectedGoldId.value = null;
      } else if (item.metalType === 'SILVER 999') {
        silverStocks.value = silverStocks.value.filter(stock => stock.id !== item.id);
        selectedSilverId.value = null;
      }
      emit('show-notification', { message: 'Stock deleted successfully.', isSuccess: true });
    }
  } catch (error) {
    emit('show-notification', { message: 'Failed to delete stock. Please try again...', isSuccess: false });
  }
}

// Download stock
function onDownloadStock(
  metalType: string,
  stocks: IStock[]
) {
  if (!stocks.length) return;

  const rowData = metalType === 'GOLD 999' ? goldStocksList.value : silverStocksList.value;
  const sheetName = metalType === 'GOLD 999' ? 'Gold Stock' : 'Silver Stock';
  exportTableToExcel(
    rowData.map((result, index) => ({
      ...result,
      sNo: index + 1
    })),
    sheetName,
    DOWNLOAD_COLUMNS_STOCK,
    sheetName
  );
}

// Add stock
function onAddStock() {
  if (
    !stock.value.billNo ||
    !stock.value.billDate ||
    !stock.value.weight ||
    !stock.value.gramRate ||
    stock.value.weight <= 0 ||
    stock.value.gramRate <= 0
  ) {
    return;
  }

  stock.value = {
    id: '', 
    billDate: getTodayDate(),
    billNo: '',
    metalType: 'GOLD 999',
    weight: 0,
    gramRate: 0
  };
}

async function onAddStockClicked() {
  emit('hide-notification');
  const newStock: IStock = {
    ...stock.value,
    id: new Date().getTime().toString(),
    weight: Number(Number(stock.value.weight).toFixed(3)),
    gramRate: Number(stock.value.gramRate)
  };
  try {
    const response = await addStock(newStock);
    if (response) {
      if (newStock.metalType === 'GOLD 999') {
        selectedGoldId.value = newStock.id;
        goldStocks.value.push(newStock);
      } else if (newStock.metalType === 'SILVER 999') {
        selectedSilverId.value = newStock.id;
        silverStocks.value.push(newStock);
      }
      emit('show-notification', {message: 'Stock added successfully.', isSuccess: true});
    }
  } catch (error) {
    emit('show-notification', {message: 'Failed to add stock. Please try again...', isSuccess: false});
  }
}
</script>

<style lang="scss" scoped>

.stock-page {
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
    linear-gradient(
      135deg,
      #f4f7fc 0%,
      #edf2f9 50%,
      #f8f9fc 100%
    );
}

.stock-container {
  width: 100%;
  margin: 0 auto;
  padding-right: 24px;
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-sizing: border-box;
}

/* HEADER */

.form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 10px;
  padding: 4px 2px;
}

.form-header h2 {
  margin: 0;
  color: #1c3558;
  font-size: 22px;
  font-weight: 700;
}

.form-header p {
  margin: 6px 0 0;
  color: #8290a5;
  font-size: 13px;
}

.stock-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid #dce7f5;
  border-radius: 10px;
  background: #ffffff;
  color: #315f98;
  font-size: 13px;
}

/* COMMON CARD */

.form-section {
  min-width: 0;
  padding: 22px 24px;
  border: 1px solid #e3eaf4;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 5px 18px rgba(30, 55, 90, 0.05);
  box-sizing: border-box;
}

/* SECTION HEADING */

.section-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f7;
}

.section-heading h3,
.table-heading h3 {
  margin: 0;
  color: #1c3558;
  font-size: 17px;
  font-weight: 700;
}

.section-heading p,
.table-heading p {
  margin: 5px 0 0;
  color: #8a96a8;
  font-size: 12px;
}

.section-icon {
  font-size: 20px;
}

/* ADD STOCK SECTION */

.add-stock-section {
  margin-right: 0;
  background: linear-gradient(120deg, #ffffff, #f5f9ff);
  border-left: 4px solid #548bd0;
}

.stock-form-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

/* FORM FIELDS */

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

.form-field label span {
  color: #df6565;
}

.form-field input,
.form-field select {
  width: 100%;
  height: 43px;
  padding: 10px 12px;
  border: 1px solid #dce4ef;
  border-radius: 9px;
  outline: none;
  background: #ffffff;
  color: #26364d;
  font-family: inherit;
  font-size: 14px;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.form-field input:hover,
.form-field select:hover {
  border-color: #b7c9df;
}

.form-field input:focus,
.form-field select:focus {
  border-color: #548bd0;
  box-shadow: 0 0 0 3px rgba(84, 139, 208, 0.13);
}

.form-field input::placeholder {
  color: #a2adbd;
}

/* FORM FOOTER */

.stock-form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid #edf1f7;
}

.stock-amount {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 12px 18px;
  border: 1px solid #d7e6fa;
  border-radius: 11px;
  background: linear-gradient(110deg, #eaf3ff, #f4f8ff);
  color: #245b9c;
}

.stock-amount > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stock-amount span {
  font-size: 13px;
  font-weight: 700;
}

.stock-amount small {
  color: #8297b3;
  font-size: 11px;
}

.stock-amount strong {
  font-size: 19px;
  font-weight: 800;
}

/* BUTTON */

.submit-button {
  min-width: 155px;
  padding: 12px 24px;
  border: none;
  border-radius: 9px;
  background: linear-gradient(120deg, #326db4, #24558f);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(43, 99, 165, 0.2);
  transition: all 0.2s ease;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
}

.submit-button span {
  margin-left: 10px;
  font-size: 17px;
}

.submit-button:hover {
  transform: translateY(-1px);
  background: linear-gradient(120deg, #285f9f, #1d477b);
  box-shadow: 0 6px 14px rgba(43, 99, 165, 0.25);
}

/* STOCK TABLE GRID */

.stock-tables-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 20px;
}

.stock-list-section {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 20px;
}

/* GOLD / SILVER CARD ACCENTS */

.gold-section {
  background: linear-gradient(145deg, #ffffff, #fffcf3);
  border-left: 3px solid #d5a744;
}

.silver-section {
  background: linear-gradient(145deg, #ffffff, #f3f7fb);
  border-left: 3px solid #8298b0;
}

/* TABLE HEADER */

.table-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
}

.table-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.table-heading h3 {
  font-size: 16px;
}

.metal-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  font-size: 20px;
}

.gold-icon {
  background: #fff3d6;
}

.silver-icon {
  background: #eaf0f7;
}

.stock-count {
  flex-shrink: 0;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.gold-count {
  background: #fff1cf;
  color: #a57920;
}

.silver-count {
  background: #e9eff6;
  color: #58718d;
}

/* TABLE ACTIONS */

.table-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 7px;
}

.action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 11px;
  border: 1px solid transparent;
  border-radius: 7px;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.action-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  box-shadow: none;
}

.delete-button {
  color: #c44e4e;
  background: #fff0f0;
  border-color: #f6dada;
}

.delete-button:not(:disabled):hover {
  background: #ffe0e0;
}

.download-button {
  color: #27815c;
  background: #eaf8f0;
  border-color: #d2eddf;
}

.download-button:not(:disabled):hover {
  background: #d8f2e4;
}

/* STOCK SUMMARY */

.stock-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
  padding: 13px;
  border-radius: 11px;
}

.stock-summary > div {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.stock-summary span {
  font-size: 11px;
  font-weight: 600;
  color: #7f8b9d;
}

.stock-summary strong {
  font-size: 16px;
  font-weight: 800;
  overflow-wrap: anywhere;
}

/* TABLE */

.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e8edf4;
  border-radius: 10px;
  background: #ffffff;
  height: 300px;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
  font-size: 12px;
}

thead {
  background: #f3f6fb;
}

th {
  padding: 13px 10px;
  color: #62738b;
  font-size: 11px;
  font-weight: 700;
  text-align: left;
  border-bottom: 1px solid #e6ebf3;
}

td {
  padding: 13px 10px;
  color: #46566c;
  border-bottom: 1px solid #edf1f6;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:not(:last-child):hover {
  background: #f8faff;
}

.text-right {
  text-align: right;
}

.numeric {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: #334a68;
}

.bill-no {
  font-weight: 700;
  color: #315f98;
}

/* RADIO BUTTON */

.select-column {
  width: 55px;
  text-align: center !important;
}

.select-column input[type="radio"] {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: #326db4;
  cursor: pointer;
  vertical-align: middle;
}

/* SELECTED ROW */

tbody tr.selected-row {
  background: #edf4ff;
}

tbody tr.selected-row td {
  border-bottom-color: #dce8f8;
}

/* ITEM TAGS */

.item-tag {
  display: inline-block;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
}

.gold-tag {
  color: #9a701e;
  background: #fff3d8;
}

.silver-tag {
  color: #58718d;
  background: #edf2f8;
}

/* EMPTY STATE */

.empty-state {
  height: 140px;
  text-align: center;
  color: #9aa6b6;
}

.empty-state span,
.empty-state strong,
.empty-state small {
  display: block;
}

.empty-state span {
  margin-bottom: 8px;
  font-size: 25px;
}

.empty-state strong {
  color: #718096;
  font-size: 13px;
}

.empty-state small {
  margin-top: 5px;
  font-size: 11px;
}

/* RESPONSIVE */

@media (max-width: 1200px) {
  .stock-form-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .stock-tables-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1400px) {
  .table-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .table-actions {
    width: 100%;
    justify-content: flex-start;
  }
}

@media (max-width: 850px) {
  .stock-page {
    padding: 14px;
  }

  .stock-container {
    padding-right: 0;
  }

  .stock-form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .form-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-section {
    padding: 16px;
    border-radius: 12px;
  }

  .stock-form-grid {
    grid-template-columns: 1fr;
  }

  .stock-form-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .stock-amount {
    justify-content: space-between;
  }

  .submit-button {
    width: 100%;
  }

  .stock-summary {
    gap: 8px;
    padding: 10px;
  }

  .stock-summary strong {
    font-size: 14px;
  }

  .table-heading {
    flex-wrap: wrap;
  }

  .table-actions {
    gap: 6px;
  }

  .action-button {
    padding: 7px 9px;
    font-size: 10px;
  }
}

p {
  margin-top: 0.5em;
  margin-bottom: 0.5em;
}

</style>
