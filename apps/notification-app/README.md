# Notification MFE

A standalone Micro Frontend for managing notifications across the application.

## Features

- **Notification Bell Component**: Displays in the header with unread count badge
- **Notification Dropdown**: Quick view of recent notifications
- **Full Notification Center**: Dedicated page for managing all notifications
- **Cross-MFE Communication**: Listens to `notification:add` events from other MFEs
- **Real-time Updates**: Badge count updates automatically
- **Filtering**: View all notifications or just unread ones
- **Actions**: Mark as read, mark all as read, delete notifications

## Components

### NotificationBellComponent
- **Selector**: `mfe-notification-bell`
- **Exposed as**: `notificationApp/NotificationBell`
- **Usage**: Embedded in the storefront header
- **Features**:
  - Bell icon with unread badge
  - Dropdown panel with recent notifications
  - Click-away backdrop to close
  - Link to full notification center

### NotificationListComponent
- **Selector**: `mfe-notification-list`
- **Route**: `/notificationApp`
- **Features**:
  - Full-page notification center
  - Filter by All/Unread
  - Mark as read/unread
  - Delete notifications
  - Responsive design

## Development

### Run Standalone
```bash
npx nx serve notificationApp
```
Access at: http://localhost:4206

### Run with Storefront (Host)
```bash
# Terminal 1: Run notification MFE
npx nx serve notificationApp

# Terminal 2: Run storefront
npx nx serve storefront
```
Access at: http://localhost:4200

## Integration

### 1. Embedded in Header
The NotificationBell component is dynamically loaded in the storefront header.

### 2. Full Page Route
Navigate to `/notificationApp` to view the full notification center.

### 3. Cross-MFE Events
Other MFEs can trigger notifications by dispatching custom events:

```typescript
window.dispatchEvent(
    new CustomEvent('notification:add', {
        detail: {
            title: 'Product Added',
            message: 'Item has been added to your cart',
            type: 'success' // 'info' | 'success' | 'warning' | 'error'
        }
    })
);
```

## Testing the Integration

### Test Notification from Product MFE
1. Navigate to the products page
2. Click "Add to Cart" on any product
3. Observe the notification bell badge increment
4. Click the bell to see the notification

### Test Full Notification Center
1. Click "View all notifications" in the dropdown
2. Or navigate to `/notificationApp` directly
3. Test filtering (All/Unread)
4. Test mark as read/delete actions

## Notification Types

- **info** (blue): General information
- **success** (green): Successful actions
- **warning** (yellow): Warnings or alerts
- **error** (red): Error messages

## Shared Dependencies

- **shared-ui**: Uses `MfeButtonComponent`
- **TailwindCSS**: For styling (loaded via CDN)
- **Angular Standalone Components**: All components are standalone

## Module Federation Config

```typescript
{
    name: 'notificationApp',
    exposes: {
        './Routes': 'apps/notification-app/src/app/remote-entry/entry.routes.ts',
        './NotificationBell': 'apps/notification-app/src/app/components/notification-bell.component.ts',
    }
}
```

## Future Enhancements

- [ ] Persist notifications to localStorage
- [ ] Backend API integration
- [ ] Push notifications
- [ ] Notification preferences/settings
- [ ] Group notifications by type or date
- [ ] Sound/visual alerts for new notifications
- [ ] Notification service in shared library
