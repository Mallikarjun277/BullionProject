```vue
<template>
  <div
    class="navbar hideprint"
    :style="navBarStyles"
  >
    <div class="navbar-brand">
      <router-link
        to="/home"
        aria-label="Go to home page"
      >
        <img
          src="../../assets/tj-logo-2.svg"
          alt="Logo"
        >
      </router-link>
    </div>

    <nav class="navbar-links">
      <router-link
        :class="{ active: currentRoute === '/bill' }"
        :to="{ path: '/bill', query: { mode: 'create' } }"
      >
        <span class="nav-icon">＋</span>
        New Bill
      </router-link>

      <router-link
        :class="{ active: currentRoute === '/stock' }"
        to="/stock"
      >
        <span class="nav-icon">▤</span>
        Stock Entry
      </router-link>

      <router-link
        :class="{ active: currentRoute === '/audit' }"
        to="/audit"
      >
        <span class="nav-icon">▥</span>
        Audit Report
      </router-link>

      <router-link
        :class="{ active: currentRoute === '/search' }"
        to="/search"
      >
        <span class="nav-icon">⌕</span>
        Search
      </router-link>
    </nav>

    <div class="navbar-actions">
      <button
        class="logout-button"
        @click="onLogoutClicked"
      >
        <span class="logout-icon">↪</span>
        Logout
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue';
import type AppState from '../../app-state';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const appState = inject('appState') as AppState;

const currentRoute = computed(() => route.path);

const navBarStyles = computed(() => appState.selectedTheme);

function onLogoutClicked() {
  appState.selectedDate = '';
  sessionStorage.removeItem('isUserLoggedIn');
  router.push('/login');
}
</script>

<style lang="scss" scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  min-height: 76px;
  padding: 10px 28px;

  background: linear-gradient(110deg, #172b4d 0%, #213c60 100%);
  border-bottom: 3px solid #c9a96e;
  box-shadow: 0 3px 12px rgba(15, 35, 60, 0.14);

  position: relative;
  z-index: 10;
}

/* Brand / Logo */
.navbar-brand {
  display: flex;
  align-items: center;
  flex-shrink: 0;

  a {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    border-radius: 6px;
    transition: opacity 0.2s ease, transform 0.2s ease;

    &:hover {
      opacity: 0.85;
      transform: scale(1.03);
    }

    &:focus-visible {
      outline: 2px solid #e5c58c;
      outline-offset: 4px;
    }
  }

  img {
    display: block;
    height: 48px;
    width: auto;
    max-width: 180px;
    object-fit: contain;
  }
}

/* Navigation */
.navbar-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 1;
  min-width: 0;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    padding: 11px 17px;
    border-radius: 8px;

    color: #cbd5e1;
    text-decoration: none;
    white-space: nowrap;

    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0.2px;

    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-1px);
    }

    &.active {
      color: #ffffff;
      background: #315b88;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
      font-weight: 600;
    }
  }
}

.nav-icon {
  font-size: 19px;
  line-height: 1;
  color: #d6b779;
}

/* Logout */
.navbar-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.logout-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 10px 17px;

  color: #ffffff;
  background: rgba(220, 76, 76, 0.16);
  border: 1px solid rgba(255, 150, 150, 0.38);
  border-radius: 8px;

  font-family: inherit;
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background: #c94b54;
    border-color: #c94b54;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid #e5c58c;
    outline-offset: 3px;
  }
}

.logout-icon {
  font-size: 18px;
  line-height: 1;
}

/* Tablet */
@media (max-width: 900px) {
  .navbar {
    gap: 12px;
    padding: 10px 16px;
  }

  .navbar-brand img {
    height: 42px;
    max-width: 130px;
  }

  .navbar-links {
    gap: 4px;

    a {
      padding: 10px 11px;
      font-size: 14px;
    }
  }
}

/* Mobile */
@media (max-width: 650px) {
  .navbar {
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
    padding: 12px 14px;
  }

  .navbar-brand img {
    height: 40px;
  }

  .navbar-actions {
    margin-left: auto;
  }

  .navbar-links {
    order: 3;
    flex: 0 0 100%;
    justify-content: space-between;
    overflow-x: auto;
    padding-top: 6px;

    a {
      flex: 1;
      padding: 10px 8px;
      font-size: 12px;
      gap: 4px;
    }
  }

  .nav-icon {
    display: none;
  }

  .logout-button {
    padding: 9px 13px;
    font-size: 13px;
  }
}

/* Print */
@media print {
  .hideprint {
    display: none !important;
  }
}
</style>
```