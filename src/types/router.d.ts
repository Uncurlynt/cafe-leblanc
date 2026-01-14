import 'vue-router';

declare module 'vue-router' {
    interface RouteMeta {
        bodyClass?: string;
        hideFooter?: boolean;
    }
}
