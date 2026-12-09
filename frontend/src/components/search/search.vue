
<template>
  <section class="search-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="page-heading">
        <span class="page-eyebrow">TRIMURTI JEWELLERS</span>
        <h1>Search Bills</h1>
        <p>Find, review and manage your billing transactions.</p>
      </div>

      <div class="header-icon">
        <span>⌕</span>
      </div>
    </div>

    <!-- Search Criteria -->
    <form
      ref="searchFormRef"
      class="search-card"
      @submit.prevent="getSearchResults"
    >
      <div class="card-heading">
        <div class="heading-icon">
          ⌕
        </div>
        <div>
          <h2>Search Criteria</h2>
          <p>Select a search field and enter the details below.</p>
        </div>
      </div>

      <div class="search-fields">
        <!-- Search Type -->
        <div class="form-group search-type-group">
          <label for="searchField">
            <span class="label-icon">▤</span>
            Search Field
          </label>

          <select
            id="searchField"
            v-model="searchField"
            @change="calGridHeight(); $emit('hide-notification')"
          >
            <option value="">
              Select Search Field
            </option>
            <option value="billNo">
              Bill No
            </option>
            <option value="customerName">
              Customer Name
            </option>
            <option value="address">
              Address
            </option>
            <option value="itemName">
              Item Name
            </option>
            <option value="gstNo">
              GST No
            </option>
            <option value="panNo">
              PAN No
            </option>
            <option value="billDate">
              Bill Date
            </option>
            <option value="dateRange">
              Date Range
            </option>
          </select>
        </div>

        <!-- Dynamic Search Fields -->
        <div
          v-if="searchField"
          class="dynamic-fields"
          :class="{ 'date-range-fields': searchField === 'dateRange' }"
        >
          <div
            v-if="searchField === 'billNo'"
            class="form-group"
          >
            <label for="billNo">
              <span class="label-icon">#</span>
              Bill Number
            </label>

            <input
              id="billNo"
              v-model="billNo"
              type="number"
              step="1"
              placeholder="Enter bill number"
              @change="$emit('hide-notification')"
            >
          </div>

          <div
            v-if="searchField === 'customerName'"
            class="form-group"
          >
            <label for="customerName">
              <span class="label-icon">♙</span>
              Customer Name
            </label>

            <input
              id="customerName"
              v-model="customerName"
              type="text"
              placeholder="Enter customer name"
              @change="$emit('hide-notification')"
            >
          </div>

          <div
            v-if="searchField === 'address'"
            class="form-group"
          >
            <label for="address">
              <span class="label-icon">⌖</span>
              Address
            </label>

            <input
              id="address"
              v-model="address"
              type="text"
              placeholder="Enter customer address"
              @change="$emit('hide-notification')"
            >
          </div>

          <div
            v-if="searchField === 'itemName'"
            class="form-group"
          >
            <label for="itemName">
              <span class="label-icon">▤</span>
              Item Name
            </label>

            <select
              id="itemName"
              v-model="itemName"
              @change="$emit('hide-notification')"
            >
              <option value="">
                Select Item
              </option>
              <option value="SILVER 999">
                999 Silver
              </option>
              <option value="GOLD 999">
                999 Gold
              </option>
            </select>
          </div>

          <div
            v-if="searchField === 'gstNo'"
            class="form-group"
          >
            <label for="gstNo">
              <span class="label-icon">▧</span>
              GST Number
            </label>

            <input
              id="gstNo"
              v-model="gstNo"
              type="text"
              placeholder="Enter GST number"
              @change="$emit('hide-notification')"
            >
          </div>

          <div
            v-if="searchField === 'panNo'"
            class="form-group"
          >
            <label for="panNo">
              <span class="label-icon">▣</span>
              PAN Number
            </label>

            <input
              id="panNo"
              v-model="panNo"
              type="text"
              placeholder="Enter PAN number"
              @change="$emit('hide-notification')"
            >
          </div>

          <div
            v-if="searchField === 'billDate'"
            class="form-group"
          >
            <label for="billDate">
              <span class="label-icon">▦</span>
              Bill Date
            </label>

            <input
              id="billDate"
              v-model="billDate"
              type="date"
              @change="$emit('hide-notification')"
            >
          </div>

          <template v-if="searchField === 'dateRange'">
            <div class="form-group">
              <label for="fromDate">
                <span class="label-icon">▦</span>
                From Date
              </label>

              <input
                id="fromDate"
                v-model="fromDate"
                type="date"
                :max="toDate || undefined"
                @change="$emit('hide-notification')"
              >
            </div>

            <div class="form-group">
              <label for="toDate">
                <span class="label-icon">▦</span>
                To Date
              </label>

              <input
                id="toDate"
                v-model="toDate"
                type="date"
                :min="fromDate || undefined"
                @change="$emit('hide-notification')"
              >
            </div>
          </template>
        </div>

        <!-- Search Button -->
        <button
          type="submit"
          class="action-button submit-button"
          :class="{ disabled: isSubmitDisabled }"
          :style="btnStyles"
          :disabled="isSubmitDisabled"
        >
          Search
          <span>→</span>
        </button>
      </div>
    </form>

    <!-- Search Results -->
    <section
      v-if="showResults"
      class="results-card"
    >
      <div class="results-header">
        <div class="results-title">
          <div class="results-icon">
            ▤
          </div>

          <div>
            <h2>Search Results</h2>
            <p>{{ searchResults.length }} records found</p>
          </div>
        </div>

        <div
          ref="btnContainerRef"
          class="results-actions"
        >
          <button
            type="button"
            class="action-button secondary-button"
            :style="btnStyles"
            :disabled="isDeleteDisabled"
            @click="onDeleteClicked"
          >
            <span>⌫</span>
            Delete
          </button>

          <button
            type="button"
            class="action-button secondary-button"
            :style="btnStyles"
            :disabled="isDeleteDisabled"
            @click="onEditClicked"
          >
            <span>✎</span>
            Edit
          </button>

          <button
            type="button"
            class="action-button secondary-button"
            :style="btnStyles"
            :disabled="isDeleteDisabled"
            @click="onInvoiceClicked"
          >
            <span>▤</span>
            Invoice
          </button>

          <button
            type="button"
            class="action-button download-button"
            :style="btnStyles"
            @click="onDownloadClicked"
          >
            <span>↓</span>
            Download
          </button>
        </div>
      </div>

      <div class="results-table-container">
        <SearchResults
          ref="searchResultsRef"
          :grid-height="gridHeight"
          :search-results="searchResults"
          @on-row-selected="onRowSelected"
        />
      </div>

      <div class="results-footer">
        <span>TRIMURTI JEWELLERS</span>
        <span>Search Results · {{ searchResults.length }} Transactions</span>
      </div>
    </section>

    <!-- Empty State -->
    <div
      v-else
      class="empty-state"
    >
      <div class="empty-icon">
        ⌕
      </div>

      <h3>Ready to find your bills?</h3>

      <p>
        Select a search field above, enter the required details
        and click Search to view your billing transactions.
      </p>
    </div>

    <!-- Page Footer -->
    <footer class="search-page-footer">
      <span>PRECISION • TRUST • EXCELLENCE</span>
      <span>TRIMURTI JEWELLERS</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  inject,
  nextTick
} from 'vue';

import type { IBill, INotification } from '../../types/bullion-types';
import SearchResults from './search-results.vue';

import {
  searchByDateRange,
  searchByColumn,
  deleteRowById
} from '../../utils/backend-services';

import type AppState from '../../app-state';
import { useRouter } from 'vue-router';

import { exportTableToExcel } from '../../utils/excel-utils';
import { DOWNLOAD_COLUMNS_SEARCH } from '../../constants/bullion-constants';
import { cloneDeep } from 'lodash';

const appState = inject('appState') as AppState;
const router = useRouter();

const searchField = ref('');
const billNo = ref(0);
const customerName = ref('');
const address = ref('');
const itemName = ref('');
const gstNo = ref('');
const panNo = ref('');
const billDate = ref('');
const fromDate = ref('');
const toDate = ref('');

const searchResults = ref<IBill[]>([]);
const selectedRowId = ref('');
const gridHeight = ref(0);

const searchFormRef = ref<HTMLElement | null>(null);
const btnContainerRef = ref<HTMLElement | null>(null);
const searchResultsRef = ref<typeof SearchResults | null>(null);

const isSubmitDisabled = computed(() => {
  if (searchField.value === 'billNo') {
    return !billNo.value;
  } else if (searchField.value === 'customerName') {
    return !customerName.value.trim();
  } else if (searchField.value === 'address') {
    return !address.value.trim();
  } else if (searchField.value === 'itemName') {
    return !itemName.value;
  } else if (searchField.value === 'gstNo') {
    return !gstNo.value.trim();
  } else if (searchField.value === 'panNo') {
    return !panNo.value.trim();
  } else if (searchField.value === 'billDate') {
    return !billDate.value;
  } else if (searchField.value === 'dateRange') {
    return !fromDate.value || !toDate.value || toDate.value < fromDate.value;
  }

  return true;
});

const btnStyles = computed(() => ({
  ...appState.selectedTheme,
  color: '#FFFFFF'
}));

const isDeleteDisabled = computed(() => !selectedRowId.value);

const showResults = computed(() => !!searchResults.value.length);

const emit = defineEmits<{
  (event: 'show-notification', data: INotification): void;
  (event: 'hide-notification'): void;
}>();

onMounted(async () => {
  await nextTick();
  calGridHeight();
  window.addEventListener('resize', calGridHeight);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', calGridHeight);
});

function calGridHeight() {
  // The results area is now flex-based. Give the child table a generous
  // maximum height and let its parent control the actual available height.
  gridHeight.value = Math.max(180, appState.height);
}

async function updateGridHeight() {
  await nextTick();
  calGridHeight();
}

async function searchResultsByDateRange() {
  try {
    const response = await searchByDateRange(
      fromDate.value,
      toDate.value
    );

    searchResults.value = response.data.map(rowData => ({
      ...rowData,
      weight: parseFloat(rowData.weight).toFixed(3)
    }));

    if (!searchResults.value.length) {
      emit('show-notification', {
        message: 'No search results found.',
        isSuccess: false
      });
    } else {
      emit('show-notification', {
        message: 'Search results fetched successfully.',
        isSuccess: true
      });
    }
  } catch (error) {
    searchResults.value = [];

    emit('show-notification', {
      message: 'Error fetching search results. Please try again...',
      isSuccess: false
    });
  }
}

async function searchResultsByColumn(
  column: string,
  value: string | number
) {
  try {
    const response = await searchByColumn(column, value);

    searchResults.value = response.data.map(rowData => ({
      ...rowData,
      weight: parseFloat(rowData.weight).toFixed(3)
    }));

    if (!searchResults.value.length) {
      emit('show-notification', {
        message: 'No search results found.',
        isSuccess: false
      });
    } else {
      emit('show-notification', {
        message: 'Search results fetched successfully.',
        isSuccess: true
      });
    }
  } catch (error) {
    searchResults.value = [];

    emit('show-notification', {
      message: 'Error fetching search results. Please try again...',
      isSuccess: false
    });
  }
}

async function getSearchResults() {
  if (isSubmitDisabled.value) return;

  emit('hide-notification');

  selectedRowId.value = '';
  searchResults.value = [];

  if (searchField.value === 'billNo') {
    await searchResultsByColumn('billNo', billNo.value);
  } else if (searchField.value === 'customerName') {
    await searchResultsByColumn('customerName', customerName.value);
  } else if (searchField.value === 'address') {
    await searchResultsByColumn('address', address.value);
  } else if (searchField.value === 'itemName') {
    await searchResultsByColumn('itemName', itemName.value);
  } else if (searchField.value === 'gstNo') {
    await searchResultsByColumn('gstNo', gstNo.value);
  } else if (searchField.value === 'panNo') {
    await searchResultsByColumn('panNo', panNo.value);
  } else if (searchField.value === 'billDate') {
    await searchResultsByColumn('billDate', billDate.value);
  } else if (searchField.value === 'dateRange') {
    await searchResultsByDateRange();
  }

  await updateGridHeight();
}

function onRowSelected(rowId: string) {
  emit('hide-notification');
  selectedRowId.value = rowId;
}

async function onDeleteClicked() {
  emit('hide-notification');

  try {
    const response = await deleteRowById(selectedRowId.value);

    if (response) {
      searchResults.value = searchResults.value.filter(
        row => row.id !== selectedRowId.value
      );

      selectedRowId.value = '';

      if (searchResultsRef.value) {
        searchResultsRef.value.selectedRowId = '';
      }

      emit('show-notification', {
        message: 'Row deleted successfully.',
        isSuccess: true
      });

      await updateGridHeight();
    }
  } catch (error) {
    console.error('Error deleting row:', error);
    emit('show-notification', {
      message: 'Error deleting row. Please try again...',
      isSuccess: false
    });
  }
}

async function onEditClicked() {
  emit('hide-notification');

  const selectedRow = searchResults.value.find(
    row => row.id === selectedRowId.value
  );

  if (selectedRow) {
    appState.selectedBill = selectedRow;

    await router.push({
      path: '/bill',
      query: { mode: 'edit' }
    });
  }
}

async function onInvoiceClicked() {
  emit('hide-notification');

  const selectedRow = searchResults.value.find(
    row => row.id === selectedRowId.value
  );

  if (selectedRow) {
    appState.printBill = cloneDeep(selectedRow);

    await router.push({ path: '/invoice' });
  }
}

function onDownloadClicked() {
  emit('hide-notification');

  exportTableToExcel(
    searchResults.value.map((result, index) => ({
      ...result,
      sNo: index + 1
    })),
    'search_results',
    DOWNLOAD_COLUMNS_SEARCH,
    'Search Results'
  );
}
</script>

<style lang="scss" scoped>
.search-page {
  display: flex;
  flex-direction: column;
  gap: 9px;

  width: 100%;
  height: calc(100% - 19px);
  min-height: 0;

  padding: 10px 20px 8px;

  background: #f3f5f8;
  color: #263449;

  overflow: hidden;
}

/* Page Header */

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  flex: 0 0 auto;

  padding: 2px 2px;
}

.page-eyebrow {
  display: block;
  margin-bottom: 2px;

  color: #a88745;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.page-heading h1 {
  margin: 0;

  color: #1d2b40;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.page-heading p {
  margin: 3px 0 0;

  color: #788596;
  font-size: 11px;
}

.header-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;

  border-radius: 10px;
  background: #e9edf3;

  color: #a88745;
  font-size: 25px;
}

/* Cards */

.search-card,
.results-card {
  background: #ffffff;
  border: 1px solid #e5e9ef;
  border-radius: 10px;

  box-shadow: 0 3px 12px rgba(27, 42, 63, 0.045);
}

/* Compact Search Criteria */

.search-card {
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;

  padding: 10px 14px;
}

.card-heading {
  display: flex;
  align-items: center;
  gap: 9px;

  margin-bottom: 9px;
}

.heading-icon,
.results-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 30px;
  height: 30px;

  flex: 0 0 30px;

  border-radius: 8px;
  background: #f4f0e7;

  color: #a88745;
  font-size: 19px;
}

.card-heading h2,
.results-title h2 {
  margin: 0;

  color: #263449;
  font-size: 13px;
  font-weight: 700;
}

.card-heading p,
.results-title p {
  margin: 2px 0 0;

  color: #8994a3;
  font-size: 10px;
}

/* Single Row Search Fields */

.search-fields {
  display: flex;
  align-items: flex-end;
  flex-wrap: nowrap;
  gap: 10px;

  width: 100%;
  min-width: 0;
}

.form-group {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  min-width: 0;
}

.search-type-group {
  flex: 0 0 300px;
}

.dynamic-fields {
  display: flex;
  flex: 1 1 0;
  align-items: flex-end;
  gap: 10px;
  min-width: 0;
}

.dynamic-fields > .form-group {
  flex: 1 1 0;
}

.date-range-fields > .form-group {
  flex: 1 1 0;
}

.form-group label {
  display: block;
  margin-bottom: 4px;

  color: #44536a;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.label-icon {
  margin-right: 4px;
  color: #a88745;
}

.form-group input,
.form-group select {
  display: block;

  width: 100%;
  height: 34px;
  min-width: 0;

  padding: 0 9px;

  border: 1px solid #dce2e9;
  border-radius: 6px;

  background: #fbfcfd;
  color: #344258;

  font-family: inherit;
  font-size: 12px;

  outline: none;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #a88745;
  background: #ffffff;

  box-shadow: 0 0 0 3px rgba(168, 135, 69, 0.12);
}

.form-group input::placeholder {
  color: #aab3bf;
}

.submit-button {
  flex: 0 0 105px;
  min-height: 34px;
  margin-left: 2px;
}

/* Buttons */

.action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  min-height: 34px;
  padding: 0 12px;

  border: none;
  border-radius: 6px;

  color: #ffffff;

  font-family: inherit;
  font-size: 11px;
  font-weight: 600;

  cursor: pointer;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    opacity 0.15s ease;
}

.action-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 3px 9px rgba(25, 40, 60, 0.18);
}

.action-button:focus-visible {
  outline: 3px solid rgba(168, 135, 69, 0.35);
  outline-offset: 2px;
}

.action-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

.disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* Results Card */

.results-card {
  display: flex;
  flex-direction: column;

  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}

.results-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  flex: 0 0 auto;

  padding: 9px 14px;

  border-bottom: 1px solid #edf0f4;
}

.results-title {
  display: flex;
  align-items: center;
  gap: 9px;

  min-width: 150px;
}

.results-icon {
  background: #eef2f7;
  color: #354b67;
}

.results-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 6px;
}

.secondary-button,
.download-button {
  min-height: 30px;
  padding: 0 10px;
  font-size: 10px;
}

.secondary-button span,
.download-button span {
  font-size: 13px;
}

/* Results Table */

.results-table-container {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;

  min-height: 0;
  min-width: 0;

  padding: 8px 12px;

  overflow: hidden;
}

.results-table-container :deep(.table-container) {
  flex: 1 1 0%;
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;
  overflow: auto;
}

.results-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;

  flex: 0 0 auto;

  padding: 7px 14px;

  border-top: 1px solid #edf0f4;

  color: #929dac;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1px;
}

/* Empty State */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  flex: 1 1 0%;
  min-height: 120px;

  padding: 20px;

  border: 1px dashed #d8dee7;
  border-radius: 10px;

  background: rgba(255, 255, 255, 0.65);

  text-align: center;
}

.empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  margin-bottom: 10px;

  border-radius: 50%;
  background: #f4f0e7;

  color: #a88745;
  font-size: 29px;
}

.empty-state h3 {
  margin: 0;

  color: #344258;
  font-size: 14px;
}

.empty-state p {
  max-width: 420px;
  margin: 6px 0 0;

  color: #8994a3;
  font-size: 11px;
  line-height: 1.6;
}

/* Page Footer */

.search-page-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;

  flex: 0 0 auto;

  padding: 0 2px;

  color: #929dac;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.3px;
}

/* Smaller Desktop / Tablet */

@media (max-width: 1000px) {
  .search-page {
    padding: 10px 14px 8px;
  }

  .search-fields {
    gap: 7px;
  }

  .search-type-group {
    flex-basis: 160px;
  }

  .dynamic-fields {
    gap: 7px;
  }

  .submit-button {
    flex-basis: 85px;
  }
}

/* Mobile / Narrow Screens */

@media (max-width: 700px) {
  .search-page {
    height: 100%;
    overflow-y: auto;
    padding: 12px;
    gap: 10px;
  }

  .search-fields {
    flex-wrap: wrap;
    align-items: flex-end;
  }

  .search-type-group {
    flex: 1 1 100%;
  }

  .dynamic-fields {
    flex: 1 1 100%;
  }

  .submit-button {
    flex: 1 1 100%;
  }

  .results-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .results-actions {
    justify-content: flex-start;
    width: 100%;
  }

  .results-card {
    flex: 0 0 auto;
    min-height: 350px;
  }

  .results-table-container {
    min-height: 250px;
    max-height: 450px;
  }

  .results-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .results-actions button {
    width: 100%;
  }

  .search-page-footer {
    font-size: 8px;
    letter-spacing: 0.5px;
  }
}

@media (max-width: 450px) {
  .dynamic-fields {
    flex-wrap: wrap;
  }

  .dynamic-fields > .form-group {
    flex: 1 1 100%;
  }

  .date-range-fields > .form-group {
    flex: 1 1 100%;
  }

  .page-heading h1 {
    font-size: 20px;
  }

  .search-page-footer {
    gap: 8px;
    font-size: 7px;
  }
}
</style>
