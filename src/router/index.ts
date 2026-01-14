import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useUIStore } from '@/stores/ui';
import Home from '@/views/Home.vue';
import Menu from '@/views/Menu.vue';
import About from '@/views/About.vue';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: { bodyClass: 'home-bg', hideFooter: false }
    },
    {
        path: '/menu',
        name: 'Menu',
        component: Menu,
        meta: { bodyClass: 'menu-bg', hideFooter: true }
    },
    {
        path: '/about',
        name: 'About',
        component: About,
        meta: { bodyClass: 'about-bg', hideFooter: true }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const uiStore = useUIStore();

    if (to.path !== from.path) {
        uiStore.triggerTransition();
    }

    uiStore.updateRouteState(
        to.meta.bodyClass || 'home-bg',
        !to.meta.hideFooter
    );

    next();
});

export default router;