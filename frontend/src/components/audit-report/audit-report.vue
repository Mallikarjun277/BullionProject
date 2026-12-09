<template>
  <section class="audit-page">
    <!-- PAGE HEADER -->
    <div class="page-header">
      <div class="page-heading">
        <span class="page-eyebrow">TRIMURTI JEWELLERS</span>
        <h1>Audit Report</h1>
        <p>Review and download billing transactions for a selected date range.</p>
      </div>

      <div class="header-icon">
        <span>▤</span>
      </div>
    </div>

    <!-- DATE FILTER -->
    <form
      ref="auditCriteriaRef"
      class="filter-card"
      @submit.prevent="getAuditDetails"
    >
      <div class="card-heading">
        <div class="heading-icon">
          ▦
        </div>
        <div>
          <h2>Report Criteria</h2>
          <p>Select a date range to view your billing records.</p>
        </div>
      </div>

      <div class="filter-fields">
        <div class="form-group">
          <label for="fromDate">
            <span class="label-icon">▣</span>
            From Date
          </label>
          <input
            id="fromDate"
            v-model="fromDate"
            type="date"
            @change="$emit('hide-notification')"
          >
        </div>

        <div class="date-separator">
          <span>TO</span>
        </div>

        <div class="form-group">
          <label for="toDate">
            <span class="label-icon">▣</span>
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
      </div>

      <div class="filter-footer">
        <span class="filter-hint">Choose the period for your audit report</span>

        <button
          type="submit"
          class="action-button submit-button"
          :class="{ disabled: isSubmitDisabled }"
          :style="btnStyles"
          :disabled="isSubmitDisabled"
        >
          Generate Report
          <span>→</span>
        </button>
      </div>
    </form>

    <!-- REPORT TABLE -->
    <section
      v-if="showAudittable"
      class="report-card"
    >
      <div class="report-header">
        <div class="report-title">
          <span class="report-icon">▤</span>
          <div>
            <h2>Billing Transactions</h2>
            <p>{{ auditDetails.length }} records found</p>
          </div>
        </div>

        <button
          ref="btnContainerRef"
          type="button"
          class="action-button download-button"
          :style="btnStyles"
          @click="onDownloadClicked"
        >
          <span>↓</span>
          Download Excel
        </button>
      </div>

      <div
        class="table-container"
        :style="tableContainerStyles"
      >
        <table>
          <thead>
            <tr class="header-item">
              <th>S. No.</th>
              <th>B. No.</th>
              <th>Bill Date</th>
              <th>Customer Name</th>
              <th>Item Name</th>
              <th>Weight</th>
              <th>Net Value</th>
              <th>SGST Amt</th>
              <th>CGST Amt</th>
              <th>IGST Amt</th>
              <th>Total Amount</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(row, index) in auditDetails"
              :key="index"
            >
              <td>{{ index + 1 }}</td>
              <td class="bill-number">
                {{ row.billNo }}
              </td>
              <td>{{ row.billDate }}</td>
              <td class="customer-name">
                {{ row.customerName }}
              </td>
              <td>
                <span class="item-badge">{{ row.itemName }}</span>
              </td>
              <td class="numeric-cell">
                {{ row.weight }}
              </td>
              <td class="numeric-cell">
                {{ row.amount }}
              </td>
              <td class="numeric-cell">
                {{ row.sgstAmt }}
              </td>
              <td class="numeric-cell">
                {{ row.cgstAmt }}
              </td>
              <td class="numeric-cell">
                {{ row.igstAmt }}
              </td>
              <td class="total-cell">
                {{ row.totalBill }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="table-footer">
        <span>TRIMURTI JEWELLERS</span>
        <span>Audit Report · {{ auditDetails.length }} Transactions</span>
      </div>
    </section>

    <!-- EMPTY STATE -->
    <div
      v-else
      class="empty-state"
    >
      <div class="empty-icon">
        ▤
      </div>
      <h3>Ready to generate your report?</h3>
      <p>Select a date range above and click Generate Report to view your billing transactions.</p>
    </div>

    <!-- FOOTER -->
    <footer class="audit-footer">
      <span>PRECISION • TRUST • EXCELLENCE</span>
      <span>TRIMURTI JEWELLERS</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, inject, nextTick } from 'vue';
import type { IBill, INotification } from '../../types/bullion-types';
import { searchByDateRange } from '../../utils/backend-services';
import { exportTableToExcel } from '../../utils/excel-utils';
import { DOWNLOAD_COLUMNS_AUDIT } from '../../constants/bullion-constants';
import type AppState from '../../app-state';

const appState = inject('appState') as AppState;

const fromDate = ref('');
const toDate = ref('');
const auditDetails = ref<IBill[]>([]);
const gridHeight = ref(250);

const auditCriteriaRef = ref<HTMLElement | null>(null);
const btnContainerRef = ref<HTMLElement | null>(null);

const emit = defineEmits<{
  (event: 'show-notification', data: INotification): void;
  (event: 'hide-notification'): void;
}>();

const isSubmitDisabled = computed(() => {
  return !fromDate.value || !toDate.value || toDate.value < fromDate.value;
});

const btnStyles = computed(() => {
  return {
    ...appState.selectedTheme,
    color: '#FFFFFF'
  };
});

const showAudittable = computed(() => {
  return auditDetails.value.length > 0;
});

const tableContainerStyles = computed(() => {
  return {
    maxHeight: `${Math.max(180, gridHeight.value - 100)}px`
  };
});

onMounted(() => {
  calGridHeight();
  window.addEventListener('resize', calGridHeight);
});

onUnmounted(() => {
  window.removeEventListener('resize', calGridHeight);
});

function calGridHeight() {
  const auditCriteriaHeight = auditCriteriaRef.value?.clientHeight ?? 0;
  const btnContainerHeight = btnContainerRef.value?.clientHeight ?? 0;

  gridHeight.value = Math.max(
    250,
    appState.height - auditCriteriaHeight - btnContainerHeight
  );
}

async function getAuditDetails() {
  if (isSubmitDisabled.value) return;

  emit('hide-notification');

  auditDetails.value = [];

  try {
    const response = await searchByDateRange(fromDate.value, toDate.value);

    auditDetails.value = response.data.map(rowData => ({
      ...rowData,
      weight: parseFloat(rowData.weight).toFixed(3)
    }));

    if (!auditDetails.value.length) {
      emit('show-notification', {
        message: 'No results found in the given date range.',
        isSuccess: false
      });
    } else {
      emit('show-notification', {
        message: 'Audit details fetched successfully.',
        isSuccess: true
      });
    }

    await nextTick();
    calGridHeight();

  } catch (error) {
    auditDetails.value = [];

    emit('show-notification', {
      message: 'Error fetching audit details. Please try again...',
      isSuccess: false
    });
  }
}

function onDownloadClicked() {
  exportTableToExcel(
    auditDetails.value.map((result, index) => ({
      ...result,
      sNo: index + 1
    })),
    'Audit_Report',
    DOWNLOAD_COLUMNS_AUDIT,
    'Audit Report'
  );
}
</script>

<style lang="scss" scoped>
.audit-page {
  min-height: 100%;
  height: 100%;
  padding: 25px 30px;
  box-sizing: border-box;
  overflow-y: auto;

  background:
    radial-gradient(
      ellipse at 5% 5%,
      rgba(190, 215, 248, 0.30) 0%,
      transparent 38%
    ),
    radial-gradient(
      ellipse at 95% 90%,
      rgba(222, 215, 246, 0.25) 0%,
      transparent 38%
    ),
    linear-gradient(
      135deg,
      #f4f7fc 0%,
      #edf2f9 50%,
      #f8f9fc 100%
    );
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1600px;
  margin: 0 auto 23px;
}

.page-eyebrow {
  color: #b18a42;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.page-heading h1 {
  margin: 7px 0 5px;
  color: #1c3558;
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -0.6px;
}

.page-heading p {
  margin: 0;
  color: #8492a5;
  font-size: 12px;
}

.header-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid #e0e8f3;
  border-radius: 13px;
  background: #ffffff;
  color: #b18a42;
  font-size: 25px;
  box-shadow: 0 4px 12px rgba(30, 55, 90, 0.05);
}

/* FILTER CARD */

.filter-card {
  max-width: 1600px;
  margin: 0 auto 22px;
  padding: 24px 27px;
  border: 1px solid #e0e8f3;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.97);
  box-shadow: 0 5px 20px rgba(30, 55, 90, 0.045);
  box-sizing: border-box;
}

.card-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid #edf1f6;
}

.heading-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  border-radius: 10px;
  background: #edf4ff;
  color: #4778b2;
  font-size: 19px;
}

.card-heading h2,
.report-title h2 {
  margin: 0 0 5px;
  color: #284361;
  font-size: 15px;
  font-weight: 800;
}

.card-heading p,
.report-title p {
  margin: 0;
  color: #8997a9;
  font-size: 11px;
}

/* DATE FIELDS */

.filter-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 45px minmax(0, 1fr);
  align-items: end;
  gap: 17px;
  max-width: 850px;
  padding: 23px 0 17px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.form-group label {
  color: #536985;
  font-size: 12px;
  font-weight: 700;
}

.label-icon {
  margin-right: 6px;
  color: #b18a42;
}

.form-group input {
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 1px solid #dce5f0;
  border-radius: 8px;
  outline: none;
  background: #f9fbfe;
  color: #344d6a;
  font-family: inherit;
  font-size: 12px;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.form-group input:hover {
  border-color: #b8cbe2;
}

.form-group input:focus {
  border-color: #5485bb;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(84, 133, 187, 0.11);
}

.date-separator {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 43px;
  color: #a0adbd;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

/* ACTION BUTTONS */

.filter-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding-top: 16px;
  border-top: 1px solid #edf1f6;
}

.filter-hint {
  color: #99a5b4;
  font-size: 10px;
}

.action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 40px;
  padding: 0 19px;
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 13px rgba(39, 76, 123, 0.18);
}

.action-button:focus-visible {
  outline: 3px solid rgba(84, 133, 187, 0.25);
  outline-offset: 2px;
}

.submit-button {
  min-width: 150px;
}

.submit-button.disabled,
.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* REPORT CARD */

.report-card {
  max-width: 1600px;
  margin: 0 auto 22px;
  padding: 21px 22px 14px;
  border: 1px solid #e0e8f3;
  border-radius: 15px;
  background: #ffffff;
  box-shadow: 0 5px 20px rgba(30, 55, 90, 0.045);
  box-sizing: border-box;
}

.report-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 17px;
}

.report-title {
  display: flex;
  align-items: center;
  gap: 11px;
}

.report-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  border-radius: 10px;
  background: #fdf5e5;
  color: #b18a42;
  font-size: 20px;
}

.download-button {
  min-width: 145px;
}

/* TABLE */

.table-container {
  width: 100%;
  overflow: auto;
  border: 1px solid #e6edf5;
  border-radius: 9px;
  background: #ffffff;
}

table {
  width: 100%;
  min-width: 1150px;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: auto;
  font-size: 11px;
}

thead {
  position: sticky;
  top: 0;
  z-index: 2;
}

.header-item {
  background: #edf3fa;
}

th {
  padding: 14px 12px;
  border-bottom: 1px solid #dce6f1;
  color: #365575;
  font-size: 10px;
  font-weight: 800;
  text-align: center;
  white-space: nowrap;
}

td {
  padding: 12px;
  border-bottom: 1px solid #edf1f6;
  color: #64758b;
  text-align: center;
  white-space: nowrap;
}

tbody tr {
  transition: background-color 0.15s ease;
}

tbody tr:nth-child(even) {
  background: #f9fbfd;
}

tbody tr:hover {
  background: #eef5fd;
}

tbody tr:last-child td {
  border-bottom: none;
}

.bill-number {
  color: #326db4;
  font-weight: 700;
}

.customer-name {
  color: #435b78;
  font-weight: 600;
  text-align: left;
}

.numeric-cell {
  font-variant-numeric: tabular-nums;
}

.item-badge {
  display: inline-block;
  padding: 5px 9px;
  border-radius: 5px;
  background: #fdf5e5;
  color: #a77c2d;
  font-size: 9px;
  font-weight: 800;
}

.total-cell {
  color: #244e7c;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

/* TABLE FOOTER */

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 3px 0;
  color: #9aa6b5;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.8px;
}

/* EMPTY STATE */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 1600px;
  min-height: 230px;
  margin: 0 auto 22px;
  padding: 25px;
  border: 1px dashed #d7e1ed;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.65);
  text-align: center;
  box-sizing: border-box;
}

.empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 53px;
  height: 53px;
  margin-bottom: 13px;
  border-radius: 15px;
  background: #edf4ff;
  color: #5682b5;
  font-size: 27px;
}

.empty-state h3 {
  margin: 0 0 8px;
  color: #365575;
  font-size: 15px;
  font-weight: 800;
}

.empty-state p {
  max-width: 400px;
  margin: 0;
  color: #8997a9;
  font-size: 11px;
  line-height: 1.7;
}

/* FOOTER */

.audit-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 1600px;
  margin: 18px auto 0;
  padding: 0 3px 8px;
  color: #96a2b2;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* RESPONSIVE */

@media (max-width: 768px) {
  .audit-page {
    padding: 20px 15px;
  }

  .filter-card {
    padding: 19px;
  }

  .report-card {
    padding: 17px 14px 12px;
  }

  .filter-fields {
    max-width: none;
  }

  .filter-hint {
    max-width: 180px;
    line-height: 1.5;
  }
}

@media (max-width: 520px) {
  .audit-page {
    padding: 15px 11px;
  }

  .page-heading h1 {
    font-size: 23px;
  }

  .page-heading p {
    max-width: 270px;
    line-height: 1.6;
  }

  .header-icon {
    width: 41px;
    height: 41px;
  }

  .filter-fields {
    grid-template-columns: 1fr;
    gap: 13px;
    padding: 18px 0;
  }

  .date-separator {
    display: none;
  }

  .filter-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .filter-hint {
    max-width: none;
  }

  .submit-button {
    width: 100%;
  }

  .report-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .download-button {
    width: 100%;
  }

  .table-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 7px;
  }

  .audit-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 7px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
</style>