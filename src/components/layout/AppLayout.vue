<template>
  <div :class="['app-layout', uiStore.currentBodyClass]">
    <AppHeader />
    <SmokeTransition />

    <main class="main-container">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter v-if="uiStore.showFooter" />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import SmokeTransition from '@/components/ui/SmokeTransition.vue';
import { useUIStore } from '@/stores/ui';

const uiStore = useUIStore();
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>