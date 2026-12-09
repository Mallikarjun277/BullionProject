
<template>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th class="selection-column" />
          <th>Bill No.</th>
          <th>Bill Date</th>
          <th>Customer Name</th>
          <th>GST No</th>
          <th>PAN No.</th>
          <th>Address</th>
          <th>Item Name</th>
          <th>No. Of Grams</th>
          <th>Gram Rate</th>
          <th>Amount</th>
          <th>CGST %</th>
          <th>SGST %</th>
          <th>IGST %</th>
          <th>TCS %</th>
          <th>CGST Amt</th>
          <th>SGST Amt</th>
          <th>IGST Amt</th>
          <th>TCS Amt</th>
          <th>Total Amount</th>
          <th>Transaction Type</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(row, index) in searchResults"
          :key="row.id ?? index"
          :class="{
            'selected-row': selectedRowId === String(row.id)
          }"
          @click="selectRow(row.id)"
        >
          <td class="selection-column">
            <input
              v-model="selectedRowId"
              type="radio"
              name="selectedBill"
              :value="String(row.id)"
              :aria-label="`Select bill ${row.billNo}`"
              @change="onSelectionChanged"
              @click.stop
            >
          </td>

          <td class="bill-number">
            {{ row.billNo }}
          </td>
          <td>{{ row.billDate }}</td>
          <td class="customer-cell">
            {{ row.customerName }}
          </td>
          <td>{{ row.gstNo }}</td>
          <td>{{ row.panNo }}</td>
          <td class="address-cell">
            {{ row.address }}
          </td>

          <td>
            <span
              class="item-badge"
              :class="{
                'gold-badge': row.itemName === 'GOLD 999',
                'silver-badge': row.itemName === 'SILVER 999'
              }"
            >
              {{ row.itemName }}
            </span>
          </td>

          <td class="numeric-cell">
            {{ row.weight }}
          </td>
          <td class="numeric-cell">
            {{ row.unitPrice }}
          </td>
          <td class="numeric-cell">
            {{ row.amount }}
          </td>
          <td class="numeric-cell">
            {{ row.cgstp }}
          </td>
          <td class="numeric-cell">
            {{ row.sgstp }}
          </td>
          <td class="numeric-cell">
            {{ row.igstp }}
          </td>
          <td class="numeric-cell">
            {{ row.tcsp }}
          </td>
          <td class="numeric-cell">
            {{ row.cgstAmt }}
          </td>
          <td class="numeric-cell">
            {{ row.sgstAmt }}
          </td>
          <td class="numeric-cell">
            {{ row.igstAmt }}
          </td>
          <td class="numeric-cell">
            {{ row.tcsAmt }}
          </td>
          <td class="total-cell">
            {{ row.totalBill }}
          </td>

          <td>
            <span class="transaction-badge">
              {{ row.transactionType }}
            </span>
          </td>
        </tr>

        <tr v-if="!searchResults.length">
          <td
            colspan="21"
            class="no-results"
          >
            No billing records found.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType, watch } from 'vue';
import type { IBill } from '../../types/bullion-types';

const selectedRowId = ref('');

const props = defineProps({
  searchResults: {
    type: Array as PropType<IBill[]>,
    required: true
  },
  gridHeight: {
    type: Number,
    required: true
  }
});

const emit = defineEmits<{
  (event: 'on-row-selected', rowId: string): void;
}>();

function selectRow(rowId: string | number | undefined) {
  if (rowId === undefined || rowId === null) return;

  selectedRowId.value = String(rowId);
  onSelectionChanged();
}

function onSelectionChanged() {
  emit('on-row-selected', selectedRowId.value);
}

watch(
  () => props.searchResults,
  () => {
    selectedRowId.value = '';
  }
);

defineExpose({
  selectedRowId
});
</script>

<style lang="scss" scoped>
.table-container {
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;

  overflow: auto;

  border: 1px solid #e5e9ef;
  border-radius: 8px;

  background: #ffffff;

  scrollbar-width: thin;
  scrollbar-color: #b8c1ce #f1f3f6;
}

.table-container::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.table-container::-webkit-scrollbar-track {
  background: #f1f3f6;
}

.table-container::-webkit-scrollbar-thumb {
  background: #b8c1ce;
  border-radius: 8px;
}

.table-container::-webkit-scrollbar-thumb:hover {
  background: #8996a7;
}

table {
  width: 100%;
  min-width: 1850px;

  border-collapse: separate;
  border-spacing: 0;

  table-layout: auto;
  color: #344258;

  font-family: inherit;
  font-size: 12px;
}

/* Sticky Table Header */

thead {
  position: sticky;
  top: 0;
  z-index: 2;
}

th {
  padding: 12px 11px;

  background: #25364d;
  color: #ffffff;

  border-right: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 2px solid #b39455;

  text-align: center;
  white-space: nowrap;

  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2px;
}

th:first-child {
  border-top-left-radius: 7px;
}

th:last-child {
  border-top-right-radius: 7px;
  border-right: none;
}

.selection-column {
  width: 42px;
  min-width: 42px;
  text-align: center;
}

/* Table Body */

td {
  padding: 10px 11px;

  border-bottom: 1px solid #edf0f4;
  border-right: 1px solid #f0f2f5;

  text-align: center;
  vertical-align: middle;

  white-space: nowrap;
  font-size: 11px;
}

td:last-child {
  border-right: none;
}

tbody tr {
  background: #ffffff;
  transition: background 0.15s ease;
}

tbody tr:nth-child(even) {
  background: #f8fafc;
}

tbody tr:hover {
  background: #f1f5fa;
}

tbody tr.selected-row {
  background: #f8f3e9;
}

tbody tr.selected-row td {
  border-bottom-color: #eadfc8;
}

/* Radio Button */

input[type='radio'] {
  width: 15px;
  height: 15px;

  margin: 0;

  accent-color: #a88745;
  cursor: pointer;
  vertical-align: middle;
}

/* Cell Styling */

.bill-number {
  color: #344d6b;
  font-weight: 700;
}

.customer-cell {
  min-width: 140px;
  text-align: left;
  font-weight: 600;
}

.address-cell {
  min-width: 170px;
  max-width: 230px;

  text-align: left;
  white-space: normal;
  line-height: 1.4;
}

.numeric-cell {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.total-cell {
  color: #263b56;
  font-weight: 700;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

/* Item Badges */

.item-badge,
.transaction-badge {
  display: inline-block;

  padding: 4px 8px;

  border-radius: 4px;

  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.gold-badge {
  background: #f8f0dc;
  color: #92702e;
}

.silver-badge {
  background: #edf0f4;
  color: #5d6c7e;
}

.transaction-badge {
  background: #eef2f7;
  color: #445a76;
}

/* Empty State */

.no-results {
  padding: 35px 15px;

  color: #8a96a5;
  text-align: center;

  font-size: 13px;
}

/* Responsive */

@media (max-width: 768px) {
  table {
    min-width: 1600px;
  }

  th {
    padding: 10px;
  }

  td {
    padding: 9px;
  }
}
</style>
