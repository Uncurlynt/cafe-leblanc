import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from "@/router";
import { useUIStore } from '@/stores/ui';

import './styles/base.css';
import './styles/theme.css';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

const uiStore = useUIStore();
uiStore.preloadSmokeAssets();

app.mount('#app');