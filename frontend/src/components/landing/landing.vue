<template>
  <section class="home-container">
    <div class="home-content">
      <!-- HERO SECTION -->
      <div class="hero-section">
        <div class="hero-content">
          <div class="welcome-label">
            <span class="status-dot" />
            BULLION BILLING & INVENTORY MANAGEMENT
          </div>

          <h1>
            Welcome to
            <span class="brand-highlight">Bullion Billing</span>
            System
          </h1>

          <p class="hero-description">
            A smarter way to manage your bullion business.
            Simplify billing, track gold and silver inventory,
            and keep your business operations organized.
          </p>

          <div class="hero-actions">
            <button
              class="primary-button"
              @click="navigateToBill"
            >
              Create New Bill
              <span>→</span>
            </button>

            <button
              class="secondary-button"
              @click="navigateToStock"
            >
              Manage Stock
              <span>↗</span>
            </button>
          </div>

          <div class="hero-features">
            <div>
              <span class="feature-check">✓</span>
              Easy Billing
            </div>
            <div>
              <span class="feature-check">✓</span>
              Stock Tracking
            </div>
            <div>
              <span class="feature-check">✓</span>
              GST Management
            </div>
          </div>
        </div>

        <!-- HERO VISUAL -->
        <div class="hero-visual">
          <div class="visual-glow" />

          <div class="visual-card">
            <div class="visual-card-header">
              <div>
                <span class="visual-eyebrow">BUSINESS OVERVIEW</span>
                <h3>Precision in every gram.</h3>
              </div>

              <span class="visual-icon">⚖️</span>
            </div>

            <div class="metal-cards">
              <div class="metal-card gold-metal">
                <div class="metal-card-top">
                  <span class="metal-symbol">Au</span>
                  <span class="metal-status">GOLD</span>
                </div>

                <h3>Gold 999</h3>
                <p>Premium bullion management</p>

                <div class="metal-card-bottom">
                  <span>Purity</span>
                  <strong>99.9%</strong>
                </div>
              </div>

              <div class="metal-card silver-metal">
                <div class="metal-card-top">
                  <span class="metal-symbol">Ag</span>
                  <span class="metal-status">SILVER</span>
                </div>

                <h3>Silver 999</h3>
                <p>Reliable inventory tracking</p>

                <div class="metal-card-bottom">
                  <span>Purity</span>
                  <strong>99.9%</strong>
                </div>
              </div>
            </div>

            <div class="visual-footer">
              <span class="footer-icon">✦</span>
              <div>
                <strong>Everything in one place</strong>
                <small>Billing · Inventory · Business Management</small>
              </div>
            </div>
          </div>

          <div class="floating-element floating-gold">
            <span>✦</span> GOLD
          </div>

          <div class="floating-element floating-silver">
            <span>✧</span> SILVER
          </div>
        </div>
      </div>

      <!-- SECTION DIVIDER -->
      <div class="section-divider" />

      <!-- QUICK ACCESS -->
      <!-- <div class="quick-access-section">

        <div class="section-header">
          <div>
            <span class="section-eyebrow">GET STARTED</span>
            <h2>Your Business, One Dashboard</h2>
            <p>Everything you need to manage your bullion operations.</p>
          </div>

          <span class="section-decoration">✦</span>
        </div>

        <div class="module-grid">

          <div class="module-card billing-card">
            <div class="module-icon billing-icon">
              <span>🧾</span>
            </div>

            <div class="module-content">
              <h3>Billing & Invoicing</h3>
              <p>
                Create professional invoices, manage customer
                details and calculate GST with ease.
              </p>
            </div>

            <button
              class="module-link"
              @click="emit('navigate-billing')"
            >
              Create Invoice <span>→</span>
            </button>
          </div>

          <div class="module-card stock-card">
            <div class="module-icon stock-icon">
              <span>📦</span>
            </div>

            <div class="module-content">
              <h3>Stock Management</h3>
              <p>
                Monitor gold and silver inventory, record
                purchases and track available stock.
              </p>
            </div>

            <button
              class="module-link"
              @click="emit('navigate-stock')"
            >
              Manage Inventory <span>→</span>
            </button>
          </div>

          <div class="module-card reports-card">
            <div class="module-icon reports-icon">
              <span>📊</span>
            </div>

            <div class="module-content">
              <h3>Business Reports</h3>
              <p>
                Review billing records, analyze transactions
                and keep track of your business activity.
              </p>
            </div>

            <button
              class="module-link"
              @click="emit('navigate-reports')"
            >
              View Reports <span>→</span>
            </button>
          </div>

        </div>

      </div> -->

      <!-- BOTTOM BANNER -->
      <div class="bottom-banner">
        <div class="banner-icon">
          ⚖
        </div>

        <div class="banner-content">
          <h3>Built for precision. Designed for simplicity.</h3>
          <p>
            Your trusted companion for smarter gold and silver business management.
          </p>
        </div>

        <div class="banner-decoration">
          Au · Ag
        </div>
      </div>

      <!-- FOOTER -->
      <footer class="home-footer">
        <span>BULLION BILLING SYSTEM</span>
        <span>Precision • Trust • Excellence</span>
      </footer>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const navigateToBill = () => {
  router.push('/bill');
};

const navigateToStock = () => {
  router.push('/stock');
};

</script>

<style lang="scss" scoped>

.home-container {
  min-height: 100%;
  height: 100%;
  padding: 24px;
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

.home-content {
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

/* HERO SECTION */

.hero-section {
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 35px;
  min-height: 390px;
  padding: 35px 42px;
  border: 1px solid #e0e8f3;
  border-radius: 20px;
  margin-top: 5rem;
  background:
    linear-gradient(
      115deg,
      rgba(255, 255, 255, 0.98),
      rgba(242, 247, 255, 0.96)
    );
  box-shadow: 0 8px 28px rgba(30, 55, 90, 0.06);
  overflow: hidden;
  box-sizing: border-box;
}

/* SUBTLE LOGO WATERMARK */

.hero-section::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('../../assets/tj-logo-2.svg');
  background-repeat: no-repeat;
  background-position: 48% center;
  background-size: 35%;
  opacity: 0.035;
  pointer-events: none;
}

/* HERO CONTENT */

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 620px;
}

.welcome-label {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 13px;
  border: 1px solid #dce7f5;
  border-radius: 20px;
  background: #f1f6fd;
  color: #4773a7;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.1px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #53aa7b;
  box-shadow: 0 0 0 3px rgba(83, 170, 123, 0.12);
}

.hero-content h1 {
  max-width: 600px;
  margin: 24px 0 15px;
  color: #1c3558;
  font-size: clamp(30px, 3.1vw, 45px);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -1.3px;
}

.brand-highlight {
  display: block;
  color: #326db4;
}

.hero-description {
  max-width: 530px;
  margin: 0;
  color: #77879c;
  font-size: 14px;
  line-height: 1.9;
}

/* HERO BUTTONS */

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 27px;
}

.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  min-height: 44px;
  padding: 11px 19px;
  border-radius: 9px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.primary-button {
  border: 1px solid #326db4;
  background: linear-gradient(120deg, #326db4, #24558f);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(43, 99, 165, 0.18);
}

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 7px 16px rgba(43, 99, 165, 0.24);
}

.secondary-button {
  border: 1px solid #d8e3f1;
  background: #ffffff;
  color: #315f98;
}

.secondary-button:hover {
  background: #edf4ff;
  border-color: #b9cde6;
}

/* HERO FEATURES */

.hero-features {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 26px;
  padding-top: 19px;
  border-top: 1px solid #e8edf5;
}

.hero-features > div {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #687991;
  font-size: 11px;
  font-weight: 600;
}

.feature-check {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: #e5f4ec;
  color: #319365;
  font-size: 11px;
  font-weight: 800;
}

/* HERO VISUAL */

.hero-visual {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
}

.visual-glow {
  position: absolute;
  width: 270px;
  height: 270px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(188, 207, 238, 0.42),
    transparent 70%
  );
}

.visual-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 420px;
  padding: 23px;
  border: 1px solid rgba(216, 228, 244, 0.9);
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 12px 35px rgba(39, 66, 103, 0.11);
  box-sizing: border-box;
}

.visual-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 19px;
}

.visual-eyebrow {
  color: #8b9bb0;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.3px;
}

.visual-card-header h3 {
  margin: 7px 0 0;
  color: #1c3558;
  font-size: 17px;
  font-weight: 800;
}

.visual-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: #edf4ff;
  font-size: 22px;
}

/* METAL CARDS */

.metal-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.metal-card {
  padding: 15px;
  border-radius: 12px;
  border: 1px solid transparent;
}

.gold-metal {
  background: linear-gradient(145deg, #fffaf0, #fff2d7);
  border-color: #f2e2bb;
}

.silver-metal {
  background: linear-gradient(145deg, #f6f9fc, #eaf0f7);
  border-color: #dce5ef;
}

.metal-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.metal-symbol {
  font-size: 24px;
  font-weight: 800;
}

.gold-metal .metal-symbol {
  color: #b68b32;
}

.silver-metal .metal-symbol {
  color: #71869f;
}

.metal-status {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #8290a5;
}

.metal-card h3 {
  margin: 16px 0 4px;
  color: #334965;
  font-size: 14px;
  font-weight: 800;
}

.metal-card p {
  margin: 0;
  color: #8795a7;
  font-size: 10px;
  line-height: 1.5;
}

.metal-card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
  padding-top: 11px;
  border-top: 1px solid rgba(160, 170, 185, 0.2);
}

.metal-card-bottom span {
  color: #8995a5;
  font-size: 10px;
}

.metal-card-bottom strong {
  color: #50637d;
  font-size: 12px;
}

/* VISUAL FOOTER */

.visual-footer {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-top: 16px;
  padding: 12px;
  border-radius: 9px;
  background: #f5f8fc;
}

.footer-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #e5effc;
  color: #4778b2;
  font-size: 18px;
}

.visual-footer div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.visual-footer strong {
  color: #435b78;
  font-size: 11px;
}

.visual-footer small {
  color: #8997a9;
  font-size: 9px;
}

/* FLOATING ELEMENTS */

.floating-element {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid #e6eaf0;
  border-radius: 9px;
  background: #ffffff;
  box-shadow: 0 5px 15px rgba(30, 55, 90, 0.08);
  color: #536985;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
}

.floating-gold {
  top: 17px;
  right: 4px;
}

.floating-gold span {
  color: #c79b3e;
  font-size: 16px;
}

.floating-silver {
  bottom: 18px;
  left: -12px;
}

.floating-silver span {
  color: #8299b2;
  font-size: 17px;
}

/* SECTION DIVIDER */

.section-divider {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    #dbe4ef,
    transparent
  );
}

/* QUICK ACCESS */

.quick-access-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.section-eyebrow {
  color: #5d84b1;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.section-header h2 {
  margin: 7px 0 5px;
  color: #1c3558;
  font-size: 21px;
  font-weight: 800;
}

.section-header p {
  margin: 0;
  color: #8290a5;
  font-size: 12px;
}

.section-decoration {
  color: #cba34f;
  font-size: 30px;
}

/* MODULE GRID */

.module-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.module-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 205px;
  padding: 21px;
  border: 1px solid #e3eaf4;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 4px 15px rgba(30, 55, 90, 0.035);
  transition: all 0.25s ease;
  box-sizing: border-box;
}

.module-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 9px 23px rgba(30, 55, 90, 0.09);
}

.billing-card {
  border-top: 3px solid #548bd0;
}

.stock-card {
  border-top: 3px solid #cba34f;
}

.reports-card {
  border-top: 3px solid #8298b0;
}

/* MODULE ICONS */

.module-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 43px;
  height: 43px;
  margin-bottom: 15px;
  border-radius: 11px;
  font-size: 21px;
}

.billing-icon {
  background: #edf4ff;
}

.stock-icon {
  background: #fff5df;
}

.reports-icon {
  background: #edf2f8;
}

/* MODULE CONTENT */

.module-content {
  flex: 1;
}

.module-content h3 {
  margin: 0 0 8px;
  color: #284361;
  font-size: 15px;
  font-weight: 800;
}

.module-content p {
  max-width: 320px;
  margin: 0;
  color: #8492a5;
  font-size: 12px;
  line-height: 1.8;
}

/* MODULE LINKS */

.module-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: 19px;
  padding: 12px 0 0;
  border: none;
  border-top: 1px solid #edf1f6;
  background: transparent;
  color: #326db4;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.module-link span {
  font-size: 17px;
  transition: transform 0.2s ease;
}

.module-link:hover {
  color: #1d508c;
}

.module-link:hover span {
  transform: translateX(4px);
}

/* BOTTOM BANNER */

.bottom-banner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 19px 24px;
  border: 1px solid #dce7f5;
  border-radius: 13px;
  background: linear-gradient(
    110deg,
    #eaf2fc,
    #f5f8fd
  );
  overflow: hidden;
}

.banner-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 43px;
  height: 43px;
  border-radius: 11px;
  background: #ffffff;
  color: #b28b3c;
  font-size: 25px;
}

.banner-content {
  position: relative;
  z-index: 1;
}

.banner-content h3 {
  margin: 0 0 5px;
  color: #315477;
  font-size: 14px;
  font-weight: 800;
}

.banner-content p {
  margin: 0;
  color: #8091a8;
  font-size: 11px;
}

.banner-decoration {
  position: absolute;
  right: 25px;
  color: rgba(66, 107, 158, 0.12);
  font-size: 37px;
  font-weight: 900;
  letter-spacing: 5px;
}

/* FOOTER */

.home-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 3px 8px;
  color: #96a2b2;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* RESPONSIVE */

@media (max-width: 1200px) {
  .hero-section {
    grid-template-columns: 1fr 0.9fr;
    padding: 28px;
    gap: 20px;
  }

  .module-grid {
    gap: 12px;
  }

  .module-card {
    padding: 17px;
  }
}

@media (max-width: 950px) {
  .hero-section {
    grid-template-columns: 1fr;
  }

  .hero-content {
    max-width: 100%;
  }

  .hero-visual {
    min-height: 300px;
  }

  .visual-card {
    max-width: 500px;
  }

  .floating-gold {
    right: 5%;
  }

  .floating-silver {
    left: 5%;
  }

  .module-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 650px) {
  .home-container {
    padding: 14px;
  }

  .home-content {
    gap: 19px;
  }

  .hero-section {
    padding: 23px 18px;
    border-radius: 14px;
  }

  .hero-content h1 {
    font-size: 32px;
  }

  .hero-description {
    font-size: 13px;
  }

  .hero-features {
    gap: 12px;
  }

  .hero-features > div {
    font-size: 10px;
  }

  .hero-visual {
    min-height: 280px;
  }

  .visual-card {
    padding: 17px;
  }

  .floating-element {
    font-size: 9px;
  }

  .section-header h2 {
    font-size: 19px;
  }

  .module-grid {
    grid-template-columns: 1fr;
  }

  .module-card {
    min-height: 180px;
  }

  .bottom-banner {
    align-items: flex-start;
    padding: 17px;
  }

  .banner-decoration {
    display: none;
  }

  .home-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

</style>
