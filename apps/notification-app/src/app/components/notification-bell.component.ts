import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MfeButtonComponent } from 'shared-ui';

interface Notification {
    id: number;
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    type: 'info' | 'success' | 'warning' | 'error';
}

@Component({
    selector: 'mfe-notification-bell',
    standalone: true,
    imports: [CommonModule, MfeButtonComponent],
    templateUrl: './notification-bell.component.html',
    styleUrls: ['./notification-bell.component.css']
})
export class NotificationBellComponent implements OnInit, OnDestroy {
    isOpen = false;
    notifications: Notification[] = [];
    unreadCount = 0;
    private eventListener: any;

    ngOnInit() {
        this.updateUnreadCount();

        this.eventListener = (event: any) => {
            this.addNotification(event.detail);
        };
        window.addEventListener('notification:add', this.eventListener);
    }

    ngOnDestroy() {
        if (this.eventListener) {
            window.removeEventListener('notification:add', this.eventListener);
        }
    }

    toggleDropdown() {
        this.isOpen = !this.isOpen;
    }

    closeDropdown() {
        this.isOpen = false;
    }

    markAsRead(id: number) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
            notification.read = true;
            this.updateUnreadCount();
        }
    }

    markAllAsRead() {
        this.notifications.forEach(n => n.read = true);
        this.updateUnreadCount();
    }

    addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) {
        const newNotification: Notification = {
            ...notification,
            id: Date.now(),
            timestamp: new Date(),
            read: false
        };
        this.notifications.unshift(newNotification);
        this.updateUnreadCount();
    }

    private updateUnreadCount() {
        this.unreadCount = this.notifications.filter(n => !n.read).length;
    }

    formatTimestamp(timestamp: Date): string {
        const now = new Date();
        const diff = now.getTime() - timestamp.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return timestamp.toLocaleDateString();
    }
}