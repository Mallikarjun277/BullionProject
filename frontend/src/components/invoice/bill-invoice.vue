<template>
  <div
    class="invoice-container"
    :style="printStyles"
  >
    <!-- Premium Invoice Header -->
    <div class="invoice-header">
      <div class="logo">
        <img
          src="../../assets/tmb-logo-6.jpeg"
          alt="Trimurti Logo"
        >
      </div>

      <div class="shop-info">
        <h1>TRIMURTI BULLION & JEWELLERS</h1>
        <p>D.No. 23-1-355, Shop No.4, Gandhi Road</p>
        <p>Ongole - 523001, Prakasam Dist., A.P.</p>
      </div>

      <div class="gst-info">
        <p><strong>GSTIN</strong></p>
        <p>37EERPB8808C1ZC</p>
        <p><strong>Phone</strong></p>
        <p>9912159995</p>
      </div>
    </div>

    <!-- Invoice Title -->
    <div class="invoice-title">
      <span>TAX INVOICE</span>
      <span class="invoice-date">{{ billDate }}</span>
    </div>

    <!-- Customer & Invoice Information -->
    <div class="invoice-details">
      <div class="detail-section">
        <span class="section-label">BILLED TO</span>
        <h3>{{ selectedBill?.customerName }}</h3>
        <p>{{ selectedBill?.address }}</p>
        <p v-if="selectedBill?.gstNo">
          <strong>GSTIN:</strong> {{ selectedBill?.gstNo }}
        </p>
        <p v-if="selectedBill?.panNo">
          <strong>PAN:</strong> {{ selectedBill?.panNo }}
        </p>
      </div>

      <div class="detail-section invoice-meta">
        <span class="section-label">INVOICE DETAILS</span>
        <div class="meta-row">
          <span>Bill Number</span>
          <strong>{{ selectedBill?.billNo }}</strong>
        </div>
        <div class="meta-row">
          <span>Invoice Date</span>
          <strong>{{ billDate }}</strong>
        </div>
        <div class="meta-row">
          <span>Transaction Type</span>
          <strong>{{ selectedBill?.transactionType }}</strong>
        </div>
      </div>
    </div>

    <!-- Product Details -->
    <div class="section-heading">
      <span>01</span>
      <h3>ITEM DETAILS</h3>
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>Product Description</th>
          <th>HSN</th>
          <th class="text-center">
            Weight (Gms.)
          </th>
          <th class="text-right">
            Rate (₹)
          </th>
          <th class="text-right">
            Amount (₹)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr class="product-row">
          <td class="product-name">
            {{ selectedBill?.itemName }}
          </td>
          <td>{{ hsnValue }}</td>
          <td class="text-center">
            {{ selectedBill?.weight }}
          </td>
          <td class="text-right">
            {{ unitPrice }}
          </td>
          <td class="text-right amount-cell">
            {{ amount }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Tax Summary -->
    <div class="section-heading tax-heading">
      <span>02</span>
      <h3>TAX BREAKDOWN</h3>
    </div>

    <div class="billing-summary">
      <div class="tax-section">
        <div class="tax-grid">
          <div class="tax-card">
            <span class="tax-label">
              CGST @ {{ selectedBill?.cgstp }}%
            </span>
            <strong>₹ {{ cgstAmt }}</strong>
          </div>

          <div class="tax-card">
            <span class="tax-label">
              SGST @ {{ selectedBill?.sgstp }}%
            </span>
            <strong>₹ {{ sgstAmt }}</strong>
          </div>

          <div class="tax-card">
            <span class="tax-label">
              IGST @ {{ selectedBill?.igstp }}%
            </span>
            <strong>₹ {{ igstAmt }}</strong>
          </div>

          <div class="tax-card">
            <span class="tax-label">
              TCS @ {{ selectedBill?.tcsp }}%
            </span>
            <strong>₹ {{ tcsAmt }}</strong>
          </div>
        </div>
      </div>

      <div class="total-section">
        <span class="total-label">NET AMOUNT PAID</span>
        <div class="total-amount">
          <span>₹</span>
          {{ formattedTotalBill }}
        </div>
        <span class="total-note">Inclusive of applicable taxes</span>
      </div>
    </div>

    <!-- Amount in Words -->
    <div class="amount-words">
      <span>AMOUNT IN WORDS</span>
      <p>{{ totalBillInWords }} Rupees Only</p>
    </div>

    <!-- Declaration & Signature -->
    <div class="invoice-bottom">
      <div class="declaration">
        <strong>TERMS & DECLARATION</strong>
        <p>Goods sold and delivered at our shop only.</p>
        <p class="eoe">
          E. & O.E.
        </p>
      </div>

      <div class="signature-area">
        <div class="signature-line" />
        <strong>Customer Signature</strong>
      </div>

      <div class="signature-area authorized-signatory">
        <div class="signature-line" />
        <strong>For Trimurti Bullion & Jewellers</strong>
        <span>Authorized Signatory</span>
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      <span>THANK YOU FOR YOUR BUSINESS</span>
      <p>We appreciate your trust and patronage.</p>
    </div>

    <!-- Print Button -->
    <div class="button-container">
      <button
        class="submit-button hideprint"
        :style="btnStyles"
        onclick="window.print()"
      >
        Print Invoice
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, inject, computed } from 'vue';
import AppState from '../../app-state';
import {HSN_VALUES} from '../../constants/bullion-constants';

const appState = inject('appState') as AppState;

function formatAmount(amount: number) {
    return amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 
    'Eighteen', 'Nineteen'
];
const b = [
    '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
];

function numberToWords(totalAmt: number) {
    const numToWords = (num: number): string => {
        if (num < 20) return a[num];
        if (num < 100) return b[Math.floor(num / 10)] + (num % 10 !== 0 ? ' ' + a[num % 10] : '');
        if (num < 1000) return a[Math.floor(num / 100)] + ' Hundred' + (num % 100 !== 0 ? ' and ' + numToWords(num % 100) : '');
        if (num < 100000) return numToWords(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 !== 0 ? ' ' + numToWords(num % 1000) : '');
        if (num < 10000000) return numToWords(Math.floor(num / 100000)) + ' Lakh' + (num % 100000 !== 0 ? ' ' + numToWords(num % 100000) : '');
        return numToWords(Math.floor(num / 10000000)) + ' Crore' + (num % 10000000 !== 0 ? ' ' + numToWords(num % 10000000) : '');
    };

    return totalAmt === 0 ? 'Zero' : numToWords(totalAmt);
}

function formatDate(dateString: string) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
}

const selectedBill = computed(() => appState.printBill);

const printStyles = computed(() => {
    return {
        'max-height': `${appState.height - 30}px`,
        'overflow-y': 'auto',
    };
});

const btnStyles = computed(() => {
  return {...appState.selectedTheme, color: '#FFFFFF'};
});

const hsnValue = computed(() => {
    return HSN_VALUES[selectedBill.value?.itemName ?? ''] ?? '';
});

const billDate = computed(() => {
    return selectedBill.value?.billDate ? formatDate(selectedBill.value?.billDate) : '';
});

const unitPrice = computed(() => {
    return formatAmount(selectedBill.value?.unitPrice ?? 0);
});

const amount = computed(() => {
    return formatAmount(selectedBill.value?.amount ?? 0);
});

const cgstAmt = computed(() => {
    return formatAmount(selectedBill.value?.cgstAmt ?? 0);
});

const sgstAmt = computed(() => {
    return formatAmount(selectedBill.value?.sgstAmt ?? 0);
});

const igstAmt = computed(() => {
    return formatAmount(selectedBill.value?.igstAmt ?? 0);
});

const tcsAmt = computed(() => {
    return formatAmount(selectedBill.value?.tcsAmt ?? 0);
});

const totalBill = computed(() => {
    return Math.ceil(selectedBill.value?.totalBill ?? 0);
});

const formattedTotalBill = computed(() => {
    return formatAmount(Math.ceil(selectedBill.value?.totalBill ?? 0));
});

const totalBillInWords = computed(() => {
    return numberToWords(totalBill.value);
});

onMounted(() => {
    setTimeout(() => {
        window.print();
    }, 1000);
});
</script>

<style lang="scss" scoped>
.invoice-container {
    --navy: #182b3a;
    --navy-light: #263f50;
    --gold: #b58a45;
    --gold-light: #e8d7b5;
    --ivory: #faf8f3;
    --text: #303942;
    --muted: #78828a;
    --border: #e8e3d9;

    max-width: 850px;
    margin: 20px auto;
    padding: 32px 36px;
    background: #ffffff;
    color: var(--text);
    font-family: Arial, Helvetica, sans-serif;
    font-size: 13px;
    line-height: 1.5;
    box-sizing: border-box;
    border: 1px solid #eee9df;
    box-shadow: 0 8px 35px rgba(25, 39, 50, 0.08);
}

/* HEADER */

.invoice-header {
    display: grid;
    grid-template-columns: 110px 1fr 145px;
    align-items: center;
    gap: 15px;
    padding-bottom: 22px;
    border-bottom: 2px solid var(--gold);
}

.logo {
    display: flex;
    align-items: center;
    justify-content: center;
}

.invoice-header img {
    max-width: 100px;
    max-height: 90px;
    object-fit: contain;
}

.shop-info {
    text-align: center;
}

.shop-info h1 {
    margin: 0 0 7px;
    color: var(--navy);
    font-size: 21px;
    font-weight: 800;
    letter-spacing: 1.1px;
}

.shop-info p {
    margin: 2px 0;
    color: #66717a;
    font-size: 11px;
}

.gst-info {
    text-align: right;
    border-left: 1px solid var(--border);
    padding-left: 12px;
}

.gst-info p {
    margin: 1px 0;
    font-size: 11px;
    color: var(--text);
}

.gst-info p strong {
    color: var(--gold);
    font-size: 10px;
    letter-spacing: 0.8px;
}

/* INVOICE TITLE */

.invoice-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0;
}

.invoice-title span:first-child {
    display: inline-block;
    background: var(--navy);
    color: #fff;
    padding: 8px 22px;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 2px;
    border-left: 4px solid var(--gold);
}

.invoice-date {
    color: var(--muted);
    font-size: 12px;
    font-weight: 600;
}

/* CUSTOMER DETAILS */

.invoice-details {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 25px;
    padding: 19px 21px;
    margin-bottom: 26px;
    background: var(--ivory);
    border: 1px solid var(--border);
    border-radius: 6px;
}

.detail-section {
    min-width: 0;
}

.section-label {
    display: block;
    margin-bottom: 10px;
    color: var(--gold);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.3px;
}

.detail-section h3 {
    margin: 0 0 6px;
    color: var(--navy);
    font-size: 15px;
    font-weight: 700;
}

.detail-section p {
    margin: 4px 0;
    color: #626d75;
    font-size: 11px;
    overflow-wrap: anywhere;
}

.detail-section p strong {
    color: var(--text);
}

.invoice-meta {
    padding-left: 22px;
    border-left: 1px solid var(--border);
}

.meta-row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin: 7px 0;
    font-size: 11px;
}

.meta-row span {
    color: var(--muted);
}

.meta-row strong {
    color: var(--navy);
    text-align: right;
    overflow-wrap: anywhere;
}

/* SECTION HEADINGS */

.section-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 22px 0 12px;
}

.section-heading > span {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 25px;
    height: 25px;
    flex-shrink: 0;
    background: var(--gold-light);
    color: var(--navy);
    border-radius: 4px;
    font-size: 11px;
    font-weight: 800;
}

.section-heading h3 {
    margin: 0;
    color: var(--navy);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.2px;
}

/* PRODUCT TABLE */

.invoice-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    margin-bottom: 25px;
}

.invoice-table th {
    padding: 12px 10px;
    background: var(--navy);
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    text-align: left;
    letter-spacing: 0.3px;
}

.invoice-table th:first-child {
    border-radius: 5px 0 0 0;
    width: 31%;
}

.invoice-table th:nth-child(2) {
    width: 12%;
}

.invoice-table th:nth-child(3) {
    width: 18%;
}

.invoice-table th:nth-child(4) {
    width: 18%;
}

.invoice-table th:last-child {
    width: 21%;
    border-radius: 0 5px 0 0;
}

.invoice-table td {
    padding: 16px 10px;
    border-bottom: 1px solid var(--border);
    color: var(--text);
    font-size: 12px;
    vertical-align: middle;
    overflow-wrap: anywhere;
}

.product-row {
    background: #fff;
}

.product-name {
    color: var(--navy) !important;
    font-weight: 700;
}

.amount-cell {
    color: var(--navy) !important;
    font-weight: 800;
}

.text-center {
    text-align: center !important;
}

.text-right {
    text-align: right !important;
}

/* TAX AND TOTAL SUMMARY */

.tax-heading {
    margin-top: 12px;
}

.billing-summary {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 16px;
    align-items: stretch;
}

.tax-section {
    padding: 13px;
    background: var(--ivory);
    border: 1px solid var(--border);
    border-radius: 6px;
}

.tax-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    height: 100%;
}

.tax-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    min-width: 0;
    padding: 12px;
    background: #fff;
    border: 1px solid #eee8dc;
    border-radius: 5px;
}

.tax-label {
    color: var(--muted);
    font-size: 10px;
    font-weight: 600;
}

.tax-card strong {
    color: var(--navy);
    font-size: 13px;
    font-weight: 700;
    overflow-wrap: anywhere;
}

.total-section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 20px 16px;
    background: var(--navy);
    border-radius: 6px;
    border-bottom: 4px solid var(--gold);
    color: #fff;
}

.total-label {
    color: #d5c19e;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
}

.total-amount {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin: 10px 0;
    color: #fff;
    font-size: 25px;
    font-weight: 800;
    overflow-wrap: anywhere;
}

.total-amount span {
    color: var(--gold-light);
    font-size: 17px;
}

.total-note {
    color: #bdc9d0;
    font-size: 10px;
}

/* AMOUNT IN WORDS */

.amount-words {
    margin-top: 16px;
    padding: 13px 16px;
    background: #fffdf8;
    border: 1px solid var(--gold-light);
    border-left: 4px solid var(--gold);
    border-radius: 4px;
}

.amount-words span {
    color: var(--gold);
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1.2px;
}

.amount-words p {
    margin: 5px 0 0;
    color: var(--navy);
    font-size: 12px;
    font-weight: 700;
    overflow-wrap: anywhere;
    text-transform: capitalize;
}

/* DECLARATION AND SIGNATURE */

.invoice-bottom {
    display: grid;
    grid-template-columns: 1.3fr 1fr 1.2fr;
    gap: 20px;
    align-items: end;
    margin-top: 30px;
    padding-bottom: 22px;
}

.declaration strong {
    color: var(--navy);
    font-size: 10px;
    letter-spacing: 0.5px;
}

.declaration p {
    margin: 7px 0;
    color: #66717a;
    font-size: 10px;
}

.declaration .eoe {
    color: var(--navy);
    font-weight: 700;
}

.signature-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.signature-line {
    width: 100%;
    margin-bottom: 9px;
    border-top: 1px solid #8c9296;
}

.signature-area strong {
    color: var(--navy);
    font-size: 10px;
}

.signature-area span {
    margin-top: 3px;
    color: var(--muted);
    font-size: 9px;
}

/* FOOTER */

.footer {
    padding: 15px 0 5px;
    text-align: center;
    border-top: 1px solid var(--border);
}

.footer span {
    color: var(--gold);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
}

.footer p {
    margin: 4px 0;
    color: var(--muted);
    font-size: 10px;
}

/* PRINT BUTTON */

.button-container {
    margin-top: 20px;
    text-align: right;
}

.submit-button {
    min-width: 120px;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    background: var(--navy);
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.authorized-signatory {
    margin-bottom: -16px;
}

.submit-button:hover {
    box-shadow: 0 4px 12px rgba(24, 43, 58, 0.2);
    transform: translateY(-1px);
}

/* RESPONSIVE */

@media screen and (max-width: 650px) {
    .invoice-container {
        padding: 18px 14px;
    }

    .invoice-header {
        grid-template-columns: 70px 1fr;
        gap: 10px;
    }

    .invoice-header img {
        max-width: 65px;
    }

    .shop-info h1 {
        font-size: 15px;
    }

    .gst-info {
        grid-column: 1 / -1;
        display: flex;
        justify-content: center;
        gap: 7px;
        padding: 8px 0 0;
        border-left: 0;
        border-top: 1px solid var(--border);
        text-align: center;
    }

    .invoice-details {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .invoice-meta {
        padding: 14px 0 0;
        border-left: 0;
        border-top: 1px solid var(--border);
    }

    .billing-summary {
        grid-template-columns: 1fr;
    }

    .invoice-bottom {
        grid-template-columns: 1fr 1fr;
    }

    .declaration {
        grid-column: 1 / -1;
    }

    .invoice-table th,
    .invoice-table td {
        padding: 9px 5px;
        font-size: 10px;
    }

    .total-amount {
        font-size: 23px;
    }
}

/* PRINT STYLING */

@media print {
    @page {
        size: A4 portrait;
        margin: 10mm;
    }

    .invoice-container {
        width: 100%;
        max-width: none;
        margin: 0;
        padding: 0;
        border: none;
        box-shadow: none;
        overflow: visible !important;
        max-height: none !important;
        height: auto !important;
        font-size: 11px;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    .hideprint,
    .button-container {
        display: none !important;
    }

    .invoice-header,
    .invoice-details,
    .invoice-table,
    .billing-summary,
    .amount-words,
    .invoice-bottom {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    .invoice-container * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }
}
</style>

