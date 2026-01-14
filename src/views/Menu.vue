<template>
  <div class="menu-container">
    <div class="menu-grid">
      <div
          v-for="item in MENU_ITEMS"
          :key="item.id"
          class="menu-item"
      >
        <div class="image-wrapper tada">
          <img
              :src="item.src"
              :alt="item.name"
              class="menu-img"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MENU_ITEMS } from '@/data/menu';
</script>

<style scoped>
.menu-container {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
}

.menu-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4rem;
  max-width: 1400px;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease;
  position: relative;
}

.menu-img {
  max-width: 260px;
  width: 100%;
  height: auto;
  object-fit: contain;
  cursor: pointer;
  filter: drop-shadow(5px 5px 0px rgba(0,0,0,0.8));
}

.menu-item:nth-child(1) {
  transform: translate(20px, 0px) scale(1.2) rotate(3deg);
}

.menu-item:nth-child(2) {
  transform: translate(50px, 140px) scale(1.2) rotate(-3deg);
}

.menu-item:nth-child(3) {
  transform: translate(150px, 140px) scale(1.2) rotate(-3deg);
}

.menu-item:nth-child(4) {
  transform: translate(-30px, 0px) scale(1.2) rotate(-3deg);
}

.menu-item:nth-child(5) {
  transform: translate(-300px, 80px) scale(1.2) rotate(-3deg);
}

.menu-item:nth-child(6) {
  transform: translate(300px, 90px) scale(1.2) rotate(-3deg);
}

@media (max-width: 768px) {
  .menu-grid {
    gap: 2rem;
  }

  .menu-item:nth-child(n) {
    margin-top: 0;
    transform: none;
  }

  .menu-img {
    max-width: 180px;
  }
}
</style>