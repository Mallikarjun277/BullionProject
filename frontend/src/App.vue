
<template>
  <div :class="$style.appcontainer">
    <NavBar
      v-if="showNavBar"
      ref="navBarRef"
    />

    <main :class="$style.mainContent">
      <RouterView
        @show-notification="onShowNotification"
        @hide-notification="onHideNotification"
      />
    </main>

    <Notification
      v-if="showNavBar"
      ref="notiticationBarRef"
      :notification="notification"
    />
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  provide,
  watch,
  nextTick
} from 'vue';

import { useRoute } from 'vue-router';
import NavBar from './components/nav-bar/nav-bar.vue';
import AppState from './app-state';
import type { INotification } from './types/bullion-types';
import Notification from './components/notifications/notification.vue';

const route = useRoute();

const notification = ref<INotification | null>(null);

const navBarRef = ref<HTMLElement | null>(null);
const notiticationBarRef = ref<HTMLElement | null>(null);

const showNavBar = computed(() => route.path !== '/login');

const appState = ref(new AppState());
provide('appState', appState.value);

let resizeObserver: ResizeObserver | null = null;

onMounted(async () => {
  await nextTick();

  setAppHeight();

  resizeObserver = new ResizeObserver(setAppHeight);

  if (navBarRef.value?.$el) {
    resizeObserver.observe(navBarRef.value.$el);
  }

  if (notiticationBarRef.value?.$el) {
    resizeObserver.observe(notiticationBarRef.value.$el);
  }

  window.addEventListener('resize', setAppHeight);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', setAppHeight);
  resizeObserver?.disconnect();
});

function onShowNotification(data: INotification) {
  notification.value = data;

  if (data.isSuccess) {
    setTimeout(() => {
      notification.value = null;
    }, 5000);
  }
}

function onHideNotification() {
  notification.value = null;
}

async function setAppHeight() {
  await nextTick();

  const navBarHeight = navBarRef.value?.$el?.offsetHeight ?? 0;
  const notificationHeight = notiticationBarRef.value?.$el?.offsetHeight ?? 0;

  appState.value.height =
    window.innerHeight - navBarHeight - notificationHeight;
}

watch(
  () => showNavBar.value,
  async () => {
    await nextTick();
    setAppHeight();
  },
  { immediate: true }
);
</script>

<style lang="scss" module>
:global(*) {
  box-sizing: border-box;
}

:global(html),
:global(body),
:global(#app) {
  width: 100%;
  height: 100%;
  min-height: 0;
  margin: 0;
  overflow: hidden;
}

.appcontainer {
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100vh;
  height: 100dvh;
  min-height: 0;

  font-family: Calibri, Helvetica, Arial, sans-serif;

  overflow: hidden;
}

.mainContent {
  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  width: 100%;

  overflow: hidden;
}
</style>
