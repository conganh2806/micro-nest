import { Component, OnInit } from '@angular/core';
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
    selector: 'mfe-notification-list',
    standalone: true,
    imports: [CommonModule, MfeButtonComponent],
    templateUrl: './notification-list.component.html',
    styleUrls: ['./notification-list.component.css']
})
export class NotificationListComponent implements OnInit {
    notifications: Notification[] = [];
    filteredNotifications: Notification[] = [];
    filter: 'all' | 'unread' = 'all';
    unreadCount = 0;

    ngOnInit() {
        this.updateUnreadCount();
        this.filterNotifications('all');
    }

    filterNotifications(filter: 'all' | 'unread') {
        this.filter = filter;
        if (filter === 'unread') {
            this.filteredNotifications = this.notifications.filter(n => !n.read);
        } else {
            this.filteredNotifications = [...this.notifications];
        }
    }

    markAsRead(id: number) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
            notification.read = true;
            this.updateUnreadCount();
            this.filterNotifications(this.filter);
        }
    }

    markAllAsRead() {
        this.notifications.forEach(n => n.read = true);
        this.updateUnreadCount();
        this.filterNotifications(this.filter);
    }

    deleteNotification(event: Event, id: number) {
        event.stopPropagation();
        this.notifications = this.notifications.filter(n => n.id !== id);
        this.updateUnreadCount();
        this.filterNotifications(this.filter);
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
        if (minutes < 60) return `${minutes} minutes ago`;
        if (hours < 24) return `${hours} hours ago`;
        if (days < 7) return `${days} days ago`;
        return timestamp.toLocaleDateString();
    }
}
