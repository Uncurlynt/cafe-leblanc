import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUIStore = defineStore('ui', () => {
    const isAnimating = ref(false);
    const currentBodyClass = ref('home-bg');
    const showFooter = ref(true);

    // Управление анимацией
    function triggerTransition() {
        isAnimating.value = true;
    }

    function endTransition() {
        isAnimating.value = false;
    }

    // Управление мета-данными страницы
    function updateRouteState(bodyClass: string, footerVisible: boolean) {
        currentBodyClass.value = bodyClass;
        showFooter.value = footerVisible;
    }

    // Предзагрузка
    function preloadSmokeAssets() {
        const smokeImages = Array.from({ length: 10 }, (_, i) =>
            `smoke${String(i + 1).padStart(2, '0')}.png`
        );

        smokeImages.forEach((imgName) => {
            const img = new Image();
            img.src = new URL(`../assets/smokeAnimation/${imgName}`, import.meta.url).href;
        });
    }

    return {
        isAnimating,
        currentBodyClass,
        showFooter,
        triggerTransition,
        endTransition,
        updateRouteState,
        preloadSmokeAssets
    };
});