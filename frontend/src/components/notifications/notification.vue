<template>
  <div
    class="notification-bar hideprint"
    :style="notificationBarStyles"
  >
    <span
      class="notification-message"
      :class="{'error-message': !notification?.isSuccess}"
    >
      <template v-if="notification?.message">
        <i
          v-if="notification?.isSuccess"
          class="fa fa-check-circle-o"
          aria-hidden="true"
        />
        <i
          v-else
          class="fa fa-exclamation-triangle"
          aria-hidden="true"
        />
        {{ notification?.message }}
      </template>
    </span>
    <p class="copyright-text">
      &copy; 2027, Trimurti Bullion & Jewellers
    </p>
  </div>
</template>

<script setup lang="ts">
import {computed, inject, type PropType} from 'vue';
import type AppState from '../../app-state';
import { useRouter } from 'vue-router';
import type { INotification } from '../../types/bullion-types';

const router = useRouter();
const appState = inject('appState') as AppState;

const props = defineProps({
  notification: {
    type: Object as PropType<INotification | null>
  },
});

const notificationBarStyles = computed(() => {
  return appState.selectedTheme;
});

function onLogoutClicked() {
  sessionStorage.removeItem('isUserLoggedIn');
  router.push('/login');
}
</script>

<style lang="scss" scoped>
.notification-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  bottom: 0;
  width: 100vw;
  padding: 12px 0;
}

.notification-message {
  margin-left: 5px;
}

p {
  margin: 0;
}

.copyright-text {
  margin-right: 5px;
}

.error-message {
  color: #F32C52;
}

/* Print Styling */
@media print {
  .hideprint {
    display: none;
  }
}
</style>
