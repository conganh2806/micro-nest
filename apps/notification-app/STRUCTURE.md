# Notification MFE - Project Structure

```
apps/notification-app/
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── notification-bell.component.ts      # Bell icon with dropdown
│   │   │   ├── notification-bell.component.html    # Bell UI template
│   │   │   ├── notification-bell.component.css     # Bell styles
│   │   │   ├── notification-list.component.ts      # Full page notification center
│   │   │   ├── notification-list.component.html    # List UI template
│   │   │   └── notification-list.component.css     # List styles
│   │   │
│   │   ├── remote-entry/
│   │   │   ├── entry.component.ts                  # MFE entry point
│   │   │   └── entry.routes.ts                     # Routing configuration
│   │   │
│   │   ├── app.config.ts                           # Application providers
│   │   └── app.routes.ts                           # Local routing
│   │
│   ├── bootstrap.ts                                # Bootstrap application
│   ├── main.ts                                     # Entry point (imports bootstrap)
│   ├── index.html                                  # HTML shell
│   ├── styles.css                                  # Global styles
│   └── test-setup.ts                               # Test configuration
│
├── public/                                         # Static assets
│
├── module-federation.config.ts                     # Module Federation setup
├── webpack.config.ts                               # Webpack configuration
├── webpack.prod.config.ts                          # Production Webpack config
├── project.json                                    # NX project configuration
├── tsconfig.json                                   # TypeScript config
├── tsconfig.app.json                               # App TypeScript config
├── tsconfig.spec.json                              # Test TypeScript config
├── jest.config.ts                                  # Jest configuration
├── README.md                                       # Documentation
└── QUICKSTART.md                                   # Quick start guide
```

## Key Files Explained

### Module Federation Configuration
**`module-federation.config.ts`**
```typescript
{
    name: 'notificationApp',
    exposes: {
        './Routes': 'apps/notification-app/src/app/remote-entry/entry.routes.ts',
        './NotificationBell': 'apps/notification-app/src/app/components/notification-bell.component.ts',
    }
}
```
- Exposes the routes for full-page loading
- Exposes NotificationBell for embedding in other apps

### Entry Point
**`entry.component.ts`**
- Acts as a shell component
- Contains `<router-outlet>` for child routes
- Bootstrapped in `bootstrap.ts`

### Routing
**`entry.routes.ts`**
```typescript
[
    { 
        path: '', 
        component: RemoteEntryComponent,
        children: [
            { path: '', component: NotificationListComponent }
        ]
    }
]
```

### Components

#### NotificationBellComponent
- **Purpose**: Header widget with dropdown
- **Features**:
  - Bell icon with SVG
  - Unread count badge
  - Dropdown notification list
  - Event listener for `notification:add`
- **Standalone**: Yes
- **Imports**: CommonModule, MfeButtonComponent

#### NotificationListComponent
- **Purpose**: Full-page notification center
- **Features**:
  - Filter tabs (All/Unread)
  - Mark as read functionality
  - Delete notifications
  - Responsive layout
- **Standalone**: Yes
- **Imports**: CommonModule, MfeButtonComponent

### Notification Interface
```typescript
interface Notification {
    id: number;
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    type: 'info' | 'success' | 'warning' | 'error';
}
```

### Event Communication
```typescript
// Listening (in NotificationBellComponent)
window.addEventListener('notification:add', (event: any) => {
    this.addNotification(event.detail);
});

// Dispatching (from other MFEs)
window.dispatchEvent(new CustomEvent('notification:add', {
    detail: {
        title: 'Product Added',
        message: 'Item added to cart',
        type: 'success'
    }
}));
```

## Integration Points

### 1. Storefront Integration
**`apps/storefront/src/app/components/store-header/header.component.ts`**
- Dynamically loads NotificationBell component
- Uses `ViewContainerRef` to inject the component
- Placed in header next to cart button

### 2. Path Aliases
**`tsconfig.base.json`**
```json
{
    "notificationApp/Routes": [...],
    "notificationApp/NotificationBell": [...]
}
```

### 3. Module Federation Remote
**`apps/storefront/module-federation.config.ts`**
```typescript
remotes: [
    ['notificationApp', 'http://localhost:4206/remoteEntry.mjs']
]
```

## Build & Serve

### Development
```bash
npx nx serve notificationApp
# Runs on http://localhost:4206
```

### Production Build
```bash
npx nx build notificationApp --configuration=production
# Output: dist/apps/notification-app
```

### Testing
```bash
npx nx test notificationApp
```

### Linting
```bash
npx nx lint notificationApp
```

## Dependencies

### Shared Libraries Used
- **shared-ui**: MfeButtonComponent
- **TailwindCSS**: Styling via CDN

### Angular Dependencies
- @angular/core
- @angular/common
- @angular/router
- @angular/platform-browser

### Build Tools
- @nx/angular
- @nx/module-federation
- webpack

## Port Configuration
- **Development**: 4206
- **Host (Storefront)**: 4200
- **Other MFEs**: 4202 (auth), 4203 (product), 4204 (cart), 4205 (shared)
