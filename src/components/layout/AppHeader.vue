<template>
  <header class="app-header">
    <nav
        v-for="(item, index) in navItems"
        :key="item.path"
        class="nav-wrapper"
        :class="`nav-item-${index}`"
    >
      <RouterLink :to="item.path" class="nav-link">
        <div class="nav-icon" :style="{ backgroundImage: `url(${item.icon})` }"></div>
      </RouterLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import iconHome from '@/assets/layout/cafe.png';
import iconMenu from '@/assets/layout/menu.png';
import iconAbout from '@/assets/layout/about.png';

const navItems = [
  { path: '/', icon: iconHome },
  { path: '/menu', icon: iconMenu },
  { path: '/about', icon: iconAbout }
];
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: center;
  padding: 40px;
  position: relative;
  z-index: 100;
  min-height: 180px;
  gap: 20px
}

.nav-wrapper {
  transition: transform 0.3s ease;
  width: 140px;
  height: 140px;
}

.nav-icon {
  width: 100%;
  height: 100%;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: drop-shadow(4px 4px 0px rgba(0,0,0,0.5));
}

.nav-link:hover .nav-icon {
  animation: rubberBand 0.9s;
}

.nav-item-0 { transform: translate(-200px, 0px) scale(1.5); }
.nav-item-1 { transform: translate(0px, -30px) scale(1.5); }
.nav-item-2 { transform: translate(200px, -50px) scale(1.5); }

@media (max-width: 600px) {
  .app-header { gap: 10px; padding: 20px; }
  .nav-wrapper { width: 80px; height: 80px; transform: none !important; }
}
</style>