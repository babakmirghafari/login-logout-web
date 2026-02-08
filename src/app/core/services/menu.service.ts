import { Injectable } from '@angular/core';

export interface MenuItem {
  id: string;
  label: string;
  translationKey: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  getMenuItems(): MenuItem[] {
    return [
      { id: 'home', label: 'Home', translationKey: 'menu.home', icon: 'fa-home', route: '/app/home' },
      { id: 'profile', label: 'User Profile', translationKey: 'menu.user_profile', icon: 'fa-user-circle', route: '/app/profile' },
      {
        id: 'base-info', label: 'Base Info', translationKey: 'menu.base_info', icon: 'fa-clipboard-list',
        children: [
          { id: 'measurement', label: 'Measurement', translationKey: 'menu.measurement', icon: 'fa-ruler', route: '/app/measurement' },
          { id: 'category', label: 'Category', translationKey: 'menu.category', icon: 'fa-tags', route: '/app/home' },
          { id: 'level', label: 'Level', translationKey: 'menu.level', icon: 'fa-layer-group', route: '/app/home' },
          { id: 'group', label: 'Group', translationKey: 'menu.group', icon: 'fa-users', route: '/app/home' },
          { id: 'emplacement-location', label: 'Emplacement Location', translationKey: 'menu.emplacement_location', icon: 'fa-map-marker-alt', route: '/app/home' },
          { id: 'cost-center', label: 'Cost Center', translationKey: 'menu.cost_center', icon: 'fa-dollar-sign', route: '/app/home' },
          { id: 'failure-detection-method', label: 'Failure Detection Method', translationKey: 'menu.failure_detection_method', icon: 'fa-search', route: '/app/home' }
        ]
      },
      {
        id: 'asset', label: 'Asset', translationKey: 'menu.asset', icon: 'fa-box',
        children: [
          { id: 'asset-item', label: 'Asset', translationKey: 'menu.asset_item', icon: 'fa-box', route: '/app/home' },
          { id: 'failure-mode-management', label: 'Failure Mode Management', translationKey: 'menu.failure_mode_management', icon: 'fa-exclamation-triangle', route: '/app/home' }
        ]
      },
      {
        id: 'inventory-parts', label: 'Inventory Parts', translationKey: 'menu.inventory_parts', icon: 'fa-boxes',
        children: [
          { id: 'inventory-parts-item', label: 'Inventory Parts', translationKey: 'menu.inventory_parts_item', icon: 'fa-cog', route: '/app/home' },
          { id: 'warehouse', label: 'Warehouse', translationKey: 'menu.warehouse', icon: 'fa-warehouse', route: '/app/home' }
        ]
      },
      { id: 'monitoring', label: 'Monitoring', translationKey: 'menu.monitoring', icon: 'fa-tv', route: '/app/home' },
      { id: 'purchase', label: 'Purchase', translationKey: 'menu.purchase', icon: 'fa-shopping-cart', route: '/app/home' },
      {
        id: 'maintenance', label: 'Maintenance', translationKey: 'menu.maintenance', icon: 'fa-wrench',
        children: [
          { id: 'work-request', label: 'Work Request', translationKey: 'menu.work_request', icon: 'fa-clipboard', route: '/app/home' },
          { id: 'work-orders-list', label: 'Work Orders List', translationKey: 'menu.work_orders_list', icon: 'fa-list', route: '/app/home' },
          { id: 'work-orders-kanban', label: 'Work Orders Kanban', translationKey: 'menu.work_orders_kanban', icon: 'fa-columns', route: '/app/home' },
          { id: 'work-orders-calendar', label: 'Work Orders Calendar', translationKey: 'menu.work_orders_calendar', icon: 'fa-calendar-alt', route: '/app/home' },
          { id: 'checklist', label: 'Checklist', translationKey: 'menu.checklist', icon: 'fa-tasks', route: '/app/home' },
          { id: 'repair-planning', label: 'Repair Planning', translationKey: 'menu.repair_planning', icon: 'fa-tools', route: '/app/home' }
        ]
      },
      { id: 'reports', label: 'Reports', translationKey: 'menu.reports', icon: 'fa-chart-bar', route: '/app/home' },
      {
        id: 'admin', label: 'Admin', translationKey: 'menu.admin', icon: 'fa-shield-alt',
        children: [
          { id: 'user-management', label: 'User Management', translationKey: 'menu.user_management', icon: 'fa-users-cog', route: '/app/home' },
          { id: 'password-management', label: 'Password Management', translationKey: 'menu.password_management', icon: 'fa-key', route: '/app/password-management' },
          { id: 'email-server', label: 'Email Server', translationKey: 'menu.email_server', icon: 'fa-envelope', route: '/app/email-config' }
        ]
      },
      {
        id: 'settings', label: 'Settings', translationKey: 'menu.settings', icon: 'fa-cog',
        children: [
          { id: 'company', label: 'Company', translationKey: 'menu.company', icon: 'fa-building', route: '/app/home' },
          { id: 'coding-pattern', label: 'Coding Pattern', translationKey: 'menu.coding_pattern', icon: 'fa-code', route: '/app/coding-pattern' },
          { id: 'start-number', label: 'Start Number', translationKey: 'menu.start_number', icon: 'fa-hashtag', route: '/app/home' },
          { id: 'data-management', label: 'Data Management', translationKey: 'menu.data_management', icon: 'fa-database', route: '/app/home' },
          { id: 'notification', label: 'Notification', translationKey: 'menu.notification', icon: 'fa-bell', route: '/app/home' }
        ]
      },
      {
        id: 'events', label: 'Events', translationKey: 'menu.events', icon: 'fa-exclamation-circle',
        children: [
          { id: 'error-log', label: 'Error Log', translationKey: 'menu.error_log', icon: 'fa-exclamation-circle', route: '/app/home' },
          { id: 'trigger-log', label: 'Trigger Log', translationKey: 'menu.trigger_log', icon: 'fa-bolt', route: '/app/home' }
        ]
      },
      { id: 'ai-chat', label: 'AI', translationKey: 'menu.ai', icon: 'fa-robot', route: '/app/chat-ai' }
    ];
  }
}
