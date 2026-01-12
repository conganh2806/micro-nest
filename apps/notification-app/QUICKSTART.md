# Quick Start - Notification MFE

## 🚀 Start the Applications

### Option 1: Run All MFEs (Recommended for Full Testing)

```powershell
# Terminal 1: Notification MFE
npx nx serve notificationApp

# Terminal 2: Product MFE (for testing cross-MFE events)
npx nx serve product-app

# Terminal 3: Cart MFE
npx nx serve cart

# Terminal 4: Storefront (Host)
npx nx serve storefront
```

### Option 2: Run Minimal Setup (Notification + Host Only)

```powershell
# Terminal 1: Notification MFE
npx nx serve notificationApp

# Terminal 2: Storefront
npx nx serve storefront
```

## 🔍 What to Test

### 1. Notification Bell in Header
1. Open http://localhost:4200
2. Look for the bell icon in the header (next to wishlist)
3. The bell should show with no badge initially (0 notifications)

### 2. View Empty State
1. Click the bell icon
2. See "No notifications" message

### 3. Test Cross-MFE Communication
**With product-app running:**
1. Navigate to Products page
2. Click "Add to Cart" on any product
3. Watch the bell icon - badge should appear with count "1"
4. Click bell to see the notification: "Product Added to Cart"

### 4. Full Notification Center
1. Click "View all notifications" in the dropdown
2. Or navigate to http://localhost:4200/notificationApp
3. Test features:
   - Filter: All / Unread
   - Click notification to mark as read
   - "Mark all as read" button
   - Delete individual notifications (X button)

### 5. Manual Test (Without product-app)
Open browser console and run:
```javascript
// Add a success notification
window.dispatchEvent(new CustomEvent('notification:add', {
    detail: {
        title: 'Test Notification',
        message: 'This is a test message',
        type: 'success'
    }
}));

// Add an error notification
window.dispatchEvent(new CustomEvent('notification:add', {
    detail: {
        title: 'Error Occurred',
        message: 'Something went wrong!',
        type: 'error'
    }
}));

// Add an info notification
window.dispatchEvent(new CustomEvent('notification:add', {
    detail: {
        title: 'Information',
        message: 'Here is some useful information',
        type: 'info'
    }
}));

// Add a warning notification
window.dispatchEvent(new CustomEvent('notification:add', {
    detail: {
        title: 'Warning',
        message: 'Please be aware of this',
        type: 'warning'
    }
}));
```

## ✅ Expected Results

- ✅ Bell icon appears in storefront header
- ✅ Badge shows unread count
- ✅ Dropdown opens/closes on click
- ✅ Backdrop closes dropdown
- ✅ Notifications display with correct icons based on type
- ✅ Clicking notification marks it as read
- ✅ Full page at `/notificationApp` works
- ✅ Filtering works correctly
- ✅ Delete functionality works
- ✅ Product-app integration triggers notifications

## 🐛 Troubleshooting

### Bell Icon Not Showing
- Check that notificationApp is running on port 4206
- Check browser console for Module Federation errors
- Verify storefront can load the remote module

### Notifications Not Appearing
- Open browser DevTools → Console
- Check if `notification:add` events are being dispatched
- Verify NotificationBellComponent's event listener is attached

### Styling Issues
- Ensure TailwindCSS CDN is loaded
- Check browser console for CSS errors
- Verify component CSS files exist

### Port Already in Use
```powershell
# Find process using port 4206
netstat -ano | findstr :4206

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                   Storefront (Host)                  │
│                   localhost:4200                     │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │           Header Component                  │    │
│  │  ┌──────────────────────────────────┐     │    │
│  │  │  NotificationBell (Remote)       │     │    │
│  │  │  from notificationApp/NotificationBell │     │
│  │  └──────────────────────────────────┘     │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  Route: /notificationApp                            │
│  └──> Loads notificationApp/Routes                  │
│       └──> NotificationListComponent                │
└─────────────────────────────────────────────────────┘
                         ▲
                         │ Module Federation
                         │
┌────────────────────────┴─────────────────────────────┐
│            Notification MFE                           │
│            localhost:4206                             │
│                                                       │
│  Exposes:                                            │
│  • ./Routes → entry.routes.ts                        │
│  • ./NotificationBell → notification-bell.component  │
│                                                       │
│  Listens to:                                         │
│  • window event: 'notification:add'                  │
└──────────────────────────────────────────────────────┘
                         ▲
                         │ Custom Events
                         │
┌────────────────────────┴─────────────────────────────┐
│             Product MFE                               │
│             localhost:4203                            │
│                                                       │
│  Dispatches:                                         │
│  • 'cart:add' event (existing)                       │
│  • 'notification:add' event (new)                    │
└──────────────────────────────────────────────────────┘
```

## 🎯 Next Steps

After testing, consider:
1. Add persistence (localStorage or API)
2. Create a shared NotificationService in `libs/shared/hub`
3. Add notification preferences/settings
4. Implement push notifications
5. Add sound/visual alerts
6. Group notifications by date/type
