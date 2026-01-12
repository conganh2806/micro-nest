import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ViewContainerRef, createComponent, EnvironmentInjector, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { loadRemoteModule } from '@nx/react/mf';
import { setRemoteDefinition } from '@nx/react/mf';

setRemoteDefinition('cart', 'http://localhost:4204/remoteEntry.js')

@Component({
    selector: 'mfe-storefront-dashboard-header',
    imports: [CommonModule],
    standalone: true,
    templateUrl: './header.component.html',
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HeaderComponent implements AfterViewInit {
    @ViewChild('notificationContainer', { read: ViewContainerRef }) notificationContainer!: ViewContainerRef;
    private environmentInjector = inject(EnvironmentInjector);

    async ngAfterViewInit(): Promise<void> {
        // Load cart button
        await loadRemoteModule('cart', './CartButton');

        // Load notification bell
        await this.loadNotificationBell();
    }

    private async loadNotificationBell(): Promise<void> {
        try {
            const module = await import('notificationApp/NotificationBell');
            const componentRef = createComponent(module.NotificationBellComponent, {
                environmentInjector: this.environmentInjector
            });
            this.notificationContainer.insert(componentRef.hostView);
        } catch (error) {
            console.error('Failed to load NotificationBell:', error);
        }
    }
}
