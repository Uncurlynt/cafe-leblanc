<template>
  <footer class="app-footer">
    <div class="footer-item footer-left tada"></div>

    <div class="footer-center">
      <img :src="wycImg" alt="wyc" />
    </div>

    <div class="footer-item footer-right tada"></div>
  </footer>
</template>

<script setup>
import wycImg from '@/assets/layout/wyc.png';
</script>

<style scoped>
.app-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 20px 10vw;
  width: 100%;
  box-sizing: border-box;
  margin-top: auto;
  position: relative;
  z-index: 10;

}

.footer-item {
  width: 300px;
  height: 200px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center bottom;
  transition: transform 0.3s ease;
}

.footer-left {
  background-image: url('@/assets/layout/take-your-heart.png');
  transform: rotate(-2deg);
}

.footer-right {
  background-image: url('@/assets/layout/futaba.png');
  transform: rotate(2deg);
}

.footer-center {
  flex: 1;
  display: flex;
  justify-content: center;
  padding-bottom: 20px;
}

.footer-center img {
  max-width: 400px;
  width: 100%;
  height: auto;
  transform: translate(250px, -300px)
}

@media (max-width: 900px) {
  .app-footer {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  .footer-item {
    width: 200px;
    height: 150px;
    transform: rotate(0);
  }

  .footer-center {
    order: -1;
  }

  .footer-center img {
    max-width: 250px;
  }
}
</style>