<template>
  <Teleport to="body">
    <div
        v-if="uiStore.isAnimating"
        class="smoke-overlay"
        :style="smokeStyle"
    ></div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue';
import { useUIStore } from '@/stores/ui';

const uiStore = useUIStore();
const currentFrame = ref(1);
const totalFrames = 10;
let animationInterval: number | null = null;
let safetyTimeout: number | null = null;

const smokeStyle = computed(() => {
  const imgName = `smoke${String(currentFrame.value).padStart(2, '0')}.png`;
  const imgUrl = new URL(`../../assets/smokeAnimation/${imgName}`, import.meta.url).href;
  return {
    backgroundImage: `url(${imgUrl})`
  };
});

const startAnimation = () => {
  currentFrame.value = 1;

  animationInterval = window.setInterval(() => {
    if (currentFrame.value < totalFrames) {
      currentFrame.value++;
    } else {
      stopAnimation();
    }
  }, 80);

  safetyTimeout = window.setTimeout(() => {
    stopAnimation();
  }, 1000);
};

const stopAnimation = () => {
  if (animationInterval) clearInterval(animationInterval);
  if (safetyTimeout) clearTimeout(safetyTimeout);
  uiStore.endTransition();
};

watch(() => uiStore.isAnimating, (isAnimating) => {
  if (isAnimating) startAnimation();
});

onUnmounted(() => stopAnimation());
</script>

<style scoped>
.smoke-overlay {
  position: fixed;
  inset: 0;
  z-index: 999999;
  pointer-events: none;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  will-change: background-image;
}
</style>