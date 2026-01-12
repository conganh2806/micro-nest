import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
    name: 'notificationApp',
    exposes: {
        './Routes':
            'apps/notification-app/src/app/remote-entry/entry.routes.ts',
        './NotificationBell':
            'apps/notification-app/src/app/components/notification-bell.component.ts',
    },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
