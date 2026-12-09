```vue
<template>
  <section
    class="login-page"
    :style="themeContainerStyles"
  >
    <div class="login-background-decoration decoration-one" />
    <div class="login-background-decoration decoration-two" />

    <div class="login-layout">
      <!-- Left branding section -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="brand-logo">
            <img
              src="../../assets/tj-logo-2.svg"
              alt="Trimurti Jewellers Logo"
            >
          </div>

          <div class="brand-heading">
            <span class="eyebrow">PRECISION • TRUST • QUALITY</span>

            <div class="business-name">
              <h1>TRIMURTI</h1>
              <span class="business-subtitle">JEWELLERS</span>

              <div class="business-divider">
                <span />
                <span class="divider-diamond">◆</span>
                <span />
              </div>
            </div>

            <h2 class="brand-tagline">
              A Legacy of Trust.<br>
              <span>A Standard of Purity.</span>
            </h2>

            <p>
              Experience seamless management of gold and silver billing,
              inventory and business transactions — all in one place.
            </p>
          </div>

          <!-- Gold / Silver highlights -->
          <div class="metal-cards">
            <div class="metal-card gold-card">
              <div class="metal-icon">
                <span>Au</span>
              </div>

              <div>
                <span class="metal-label">GOLD</span>
                <h3>Gold 999</h3>
                <p>Pure gold inventory</p>
              </div>

              <div class="metal-decoration" />
            </div>

            <div class="metal-card silver-card">
              <div class="metal-icon">
                <span>Ag</span>
              </div>

              <div>
                <span class="metal-label">SILVER</span>
                <h3>Silver 999</h3>
                <p>Pure silver inventory</p>
              </div>

              <div class="metal-decoration" />
            </div>
          </div>

          <div class="brand-footer">
            <span class="footer-line" />
            <span>YOUR BUSINESS. YOUR CONTROL.</span>
          </div>
        </div>
      </div>

      <!-- Right login section -->
      <div class="login-section">
        <div class="login-card">
          <div class="login-card-header">
            <div class="welcome-icon">
              <span>↗</span>
            </div>

            <span class="login-eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your credentials to continue.</p>
          </div>

          <form @submit.prevent="onLoginClicked">
            <div class="form-group">
              <label for="username">User Name</label>

              <div class="input-wrapper">
                <span class="input-icon">♙</span>

                <input
                  id="username"
                  v-model.trim="userName"
                  type="text"
                  placeholder="Enter your username"
                  autocomplete="username"
                  :disabled="isLoading"
                  required
                  @input="clearErrors"
                >
              </div>
            </div>

            <div class="form-group">
              <label for="password">Password</label>

              <div class="input-wrapper">
                <span class="input-icon">▣</span>

                <input
                  id="password"
                  v-model="password"
                  type="password"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                  :disabled="isLoading"
                  required
                  @input="clearErrors"
                >
              </div>
            </div>

            <div
              v-if="isError"
              class="error-message"
            >
              <span>!</span>
              Incorrect username or password. Please try again.
            </div>

            <div
              v-if="isLoginFailed"
              class="error-message"
            >
              <span>!</span>
              Something went wrong. Please try again.
            </div>

            <button
              type="submit"
              class="login-button"
              :disabled="isLoginDisabled || isLoading"
            >
              <span v-if="!isLoading">Sign In</span>

              <span
                v-else
                class="loading-content"
              >
                <span class="loader" />
                Signing in...
              </span>

              <span
                v-if="!isLoading"
                class="button-arrow"
              >→</span>
            </button>
          </form>

          <div class="login-security">
            <span class="security-icon">◇</span>
            <span>Secure access to your business workspace</span>
          </div>
        </div>

        <div class="login-bottom">
          <span>© {{ currentYear }} Trimurti Jewellers</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </div>

    <!-- Theme selector -->
    <div
      ref="themeBtnContainer"
      class="theme-selector"
    >
      <span class="theme-selector-label">THEME</span>

      <button
        v-for="(theme, index) in themes"
        :key="index"
        type="button"
        class="theme-btn"
        :class="{ selected: appState.selectedTheme === theme }"
        :style="themeBtnStyles(theme)"
        :aria-label="`Select theme ${index + 1}`"
        @click="setTheme(theme)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue';
import { login } from '../../utils/backend-services';
import type AppState from '../../app-state';
import { THEMES } from '../../constants/bullion-constants';
import { useRouter } from 'vue-router';

const userName = ref('');
const password = ref('');

const isError = ref(false);
const isLoginFailed = ref(false);
const isLoading = ref(false);

const themeBtnContainer = ref<HTMLElement | null>(null);
const themes = THEMES;

const router = useRouter();

const appState = inject('appState') as AppState;

const currentYear = new Date().getFullYear();

const themeContainerStyles = computed(() => {
  return appState.selectedTheme;
});

const isLoginDisabled = computed(() => {
  return !userName.value || !password.value;
});

const setTheme = (theme: any) => {
  appState.selectedTheme = theme;
};

const themeBtnStyles = (theme: any) => {
  return {
    background: theme.background
  };
};

const clearErrors = () => {
  isError.value = false;
  isLoginFailed.value = false;
};

const onLoginClicked = async () => {
  if (isLoginDisabled.value || isLoading.value) {
    return;
  }

  try {
    clearErrors();
    isLoading.value = true;

    const result = await login(
      btoa(userName.value),
      btoa(password.value)
    );

    if (result) {
      sessionStorage.setItem('isUserLoggedIn', 'true');
      await router.push('/home');
    } else {
      isError.value = true;
    }
  } catch (error) {
    isLoginFailed.value = true;
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}

.login-page {
  --navy: #172b4d;
  --navy-light: #213c60;
  --gold: #c9a96e;
  --gold-light: #e6cf9f;
  --text-dark: #26364a;
  --text-muted: #7b8797;

  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 100%;
  min-height: 100dvh;
  padding: 40px;

  overflow: hidden;

  background:
    radial-gradient(
      circle at 15% 20%,
      rgba(61, 94, 135, 0.35),
      transparent 32%
    ),
    radial-gradient(
      circle at 85% 85%,
      rgba(201, 169, 110, 0.12),
      transparent 30%
    ),
    linear-gradient(
      135deg,
      #14243e 0%,
      #1c3454 55%,
      #172b4d 100%
    );

  font-family: Calibri, Helvetica, Arial, sans-serif;
}

/* Background decoration */
.login-background-decoration {
  position: absolute;
  border: 1px solid rgba(201, 169, 110, 0.12);
  border-radius: 50%;
  pointer-events: none;
}

.decoration-one {
  width: 520px;
  height: 520px;
  top: -260px;
  left: -180px;
}

.decoration-two {
  width: 650px;
  height: 650px;
  bottom: -400px;
  right: -250px;
}

/* Main layout */
.login-layout {
  position: relative;
  z-index: 1;

  display: grid;
  grid-template-columns: 1fr 460px;
  align-items: center;

  width: 100%;
  max-width: 1200px;
  min-height: 650px;

  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 22px;
  overflow: hidden;

  background: rgba(255, 255, 255, 0.035);
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(12px);
}

/* Branding section */
.brand-section {
  display: flex;
  align-items: center;
  min-height: 650px;
  padding: 55px 65px;
}

.brand-content {
  width: 100%;
  max-width: 530px;
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 12px 18px;
  margin-bottom: 45px;

  background: #ffffff;
  border-radius: 10px;

  img {
    display: block;
    width: auto;
    height: 48px;
    max-width: 190px;
    object-fit: contain;
  }
}

/* Business identity */
.brand-heading {
  .eyebrow {
    color: var(--gold-light);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2.5px;
  }

  p {
    max-width: 440px;
    margin: 0;
    color: #b9c6d6;
    font-size: 15px;
    line-height: 1.8;
  }
}

.business-name {
  margin-top: 22px;

  h1 {
    margin: 0;

    color: #ffffff;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(38px, 4.5vw, 58px);
    font-weight: 600;
    letter-spacing: 5px;
    line-height: 1.1;
  }
}

.business-subtitle {
  display: block;
  margin-top: 8px;

  color: #e6cf9f;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: 9px;
}

.business-divider {
  display: flex;
  align-items: center;
  gap: 12px;

  width: 210px;
  margin-top: 20px;

  > span:not(.divider-diamond) {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #c9a96e);
  }

  > span:last-child {
    background: linear-gradient(90deg, #c9a96e, transparent);
  }

  .divider-diamond {
    color: #e6cf9f;
    font-size: 11px;
  }
}

.brand-tagline {
  margin: 24px 0 14px;

  color: #ffffff;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 23px;
  font-weight: 500;
  line-height: 1.5;

  span {
    color: #e6cf9f;
  }
}

/* Gold / Silver cards */
.metal-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 38px;
}

.metal-card {
  position: relative;

  display: flex;
  align-items: center;
  gap: 13px;

  min-width: 0;
  padding: 17px 14px;

  overflow: hidden;

  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;

  background: rgba(255, 255, 255, 0.055);

  transition:
    transform 0.2s ease,
    background 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    background: rgba(255, 255, 255, 0.09);
  }

  h3 {
    position: relative;
    z-index: 1;

    margin: 4px 0;

    color: #ffffff;
    font-size: 17px;
  }

  p {
    position: relative;
    z-index: 1;

    margin: 0;

    color: #aebdce;
    font-size: 12px;
  }
}

.gold-card {
  border-color: rgba(201, 169, 110, 0.28);

  .metal-icon {
    color: #f2d69d;
    background: rgba(201, 169, 110, 0.15);
    border-color: rgba(201, 169, 110, 0.3);
  }
}

.silver-card {
  .metal-icon {
    color: #d9e1eb;
    background: rgba(192, 205, 220, 0.12);
    border-color: rgba(192, 205, 220, 0.25);
  }
}

.metal-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 43px;
  height: 43px;

  border: 1px solid;
  border-radius: 10px;

  font-size: 16px;
  font-weight: 700;
}

.metal-label {
  position: relative;
  z-index: 1;

  color: var(--gold-light);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.silver-card .metal-label {
  color: #d4dce7;
}

.metal-decoration {
  position: absolute;

  width: 85px;
  height: 85px;

  right: -38px;
  bottom: -48px;

  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50%;
}

/* Brand footer */
.brand-footer {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-top: 40px;

  color: #8597ad;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2px;
}

.footer-line {
  width: 35px;
  height: 1px;
  background: var(--gold);
}

/* Login section */
.login-section {
  display: flex;
  flex-direction: column;
  justify-content: center;

  min-height: 650px;
  padding: 55px 42px;

  background: #f7f9fc;
}

.login-card {
  width: 100%;
  max-width: 370px;
  margin: auto;
}

.login-card-header {
  margin-bottom: 36px;

  .welcome-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 48px;
    height: 48px;

    margin-bottom: 25px;

    color: #b28d50;
    background: #f4ecdc;
    border: 1px solid #ead9b8;
    border-radius: 12px;

    font-size: 26px;
    font-weight: 600;
  }

  .login-eyebrow {
    color: #b18b4e;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
  }

  h2 {
    margin: 10px 0 8px;

    color: #20344f;
    font-size: 27px;
    font-weight: 700;
    letter-spacing: -0.5px;
  }

  p {
    margin: 0;
    color: #8994a3;
    font-size: 14px;
  }
}

/* Form */
.form-group {
  margin-bottom: 23px;

  label {
    display: block;
    margin-bottom: 9px;

    color: #33445a;
    font-size: 13px;
    font-weight: 600;
  }
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;

  .input-icon {
    position: absolute;
    left: 15px;

    color: #a2adbb;
    font-size: 19px;
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 50px;

    padding: 0 15px 0 45px;

    color: #26364a;
    background: #ffffff;

    border: 1px solid #dce3eb;
    border-radius: 8px;
    outline: none;

    font-family: inherit;
    font-size: 14px;

    transition: all 0.2s ease;

    &::placeholder {
      color: #aab3bf;
    }

    &:hover {
      border-color: #b9c6d6;
    }

    &:focus {
      border-color: #527ba5;
      box-shadow: 0 0 0 3px rgba(49, 91, 136, 0.1);
    }

    &:disabled {
      background: #f0f2f5;
      cursor: not-allowed;
    }
  }
}

/* Error messages */
.error-message {
  display: flex;
  align-items: flex-start;
  gap: 9px;

  margin: 0 0 18px;
  padding: 11px 12px;

  color: #b53c46;
  background: #fff0f0;

  border: 1px solid #f5d0d2;
  border-radius: 7px;

  font-size: 12px;
  line-height: 1.5;

  span {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    width: 17px;
    height: 17px;

    color: #ffffff;
    background: #c94b54;
    border-radius: 50%;

    font-size: 11px;
    font-weight: 700;
  }
}

/* Login button */
.login-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  width: 100%;
  height: 51px;

  margin-top: 30px;

  color: #ffffff;
  background: linear-gradient(110deg, #24476e, #315b88);

  border: none;
  border-radius: 8px;

  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.3px;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: linear-gradient(110deg, #1c3a5e, #294f7b);
    box-shadow: 0 7px 16px rgba(36, 71, 110, 0.22);
    transform: translateY(-2px);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid #c9a96e;
    outline-offset: 3px;
  }

  .button-arrow {
    font-size: 21px;
    font-weight: 400;
  }
}

.loading-content {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.loader {
  width: 16px;
  height: 16px;

  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;

  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Security information */
.login-security {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  margin-top: 30px;
  padding-top: 20px;

  border-top: 1px solid #e8edf2;

  color: #929eac;
  font-size: 11px;

  .security-icon {
    color: #b18b4e;
    font-size: 17px;
  }
}

/* Copyright */
.login-bottom {
  display: flex;
  justify-content: space-between;
  gap: 10px;

  margin-top: 35px;

  color: #a1aab6;
  font-size: 10px;
}

/* Theme selector */
.theme-selector {
  position: fixed;
  z-index: 5;

  left: 22px;
  bottom: 20px;

  display: flex;
  align-items: center;
  gap: 9px;

  padding: 9px 13px;

  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 30px;

  backdrop-filter: blur(10px);
}

.theme-selector-label {
  margin-right: 3px;

  color: #c5d0dd;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.theme-btn {
  width: 19px;
  height: 19px;
  padding: 0;

  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.2);
  }

  &.selected {
    outline: 2px solid #ffffff;
    outline-offset: 3px;
  }
}

/* Tablet */
@media (max-width: 1000px) {
  .login-page {
    padding: 25px;
  }

  .login-layout {
    grid-template-columns: 1fr 400px;
  }

  .brand-section {
    padding: 45px 35px;
  }

  .brand-logo {
    margin-bottom: 40px;
  }

  .login-section {
    padding: 40px 28px;
  }

  .metal-cards {
    grid-template-columns: 1fr;
    max-width: 290px;
    margin-top: 30px;
  }

  .brand-footer {
    margin-top: 30px;
  }
}

/* Mobile */
@media (max-width: 700px) {
  .login-page {
    min-height: 100dvh;
    padding: 18px 14px 75px;

    align-items: flex-start;
    overflow-y: auto;
  }

  .login-layout {
    display: flex;
    flex-direction: column;

    min-height: auto;
    max-width: 460px;

    margin: auto;
  }

  .brand-section {
    min-height: auto;
    padding: 30px 25px 25px;
  }

  .brand-logo {
    margin-bottom: 28px;

    img {
      height: 38px;
    }
  }

  .brand-heading {
    .eyebrow {
      font-size: 10px;
    }

    p {
      font-size: 13px;
    }
  }

  .business-name {
    margin-top: 15px;

    h1 {
      font-size: 39px;
      letter-spacing: 4px;
    }
  }

  .business-subtitle {
    font-size: 16px;
    letter-spacing: 8px;
  }

  .brand-tagline {
    margin: 18px 0 12px;
    font-size: 20px;
  }

  .metal-cards {
    display: none;
  }

  .brand-footer {
    margin-top: 25px;
    font-size: 9px;
  }

  .login-section {
    min-height: auto;
    padding: 35px 25px 25px;
  }

  .login-card {
    max-width: none;
  }

  .login-card-header {
    margin-bottom: 28px;

    .welcome-icon {
      width: 40px;
      height: 40px;
      margin-bottom: 18px;
    }

    h2 {
      font-size: 23px;
    }
  }

  .login-bottom {
    margin-top: 30px;
  }

  .theme-selector {
    position: fixed;

    left: 50%;
    bottom: 12px;

    transform: translateX(-50%);
  }
}

/* Short screens */
@media (max-height: 700px) and (min-width: 701px) {
  .login-page {
    padding: 20px;
  }

  .login-layout {
    min-height: 560px;
  }

  .brand-section,
  .login-section {
    min-height: 560px;
    padding-top: 30px;
    padding-bottom: 30px;
  }

  .brand-logo {
    margin-bottom: 30px;
  }

  .metal-cards {
    margin-top: 25px;
  }

  .brand-footer {
    margin-top: 25px;
  }

  .login-card-header {
    margin-bottom: 25px;
  }

  .login-bottom {
    margin-top: 20px;
  }
}
</style>
```