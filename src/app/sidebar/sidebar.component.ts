import { Component, Input, Output, EventEmitter } from '@angular/core';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() isOpen = true;
  @Output() toggleSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    {
      label: 'Home',
      route: '/',
      icon: '🏠'
    },
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: '📊'
    },
    {
      label: 'Projects',
      route: '/projects',
      icon: '📁'
    },
    {
      label: 'Reports',
      route: '/reports',
      icon: '📋'
    },
    {
      label: 'Settings',
      route: '/settings',
      icon: '⚙️'
    },
    {
      label: 'Profile',
      route: '/profile',
      icon: '👤'
    }
  ];

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  closeSidebarOnMobile() {
    if (window.innerWidth <= 768) {
      this.toggleSidebar.emit();
    }
  }
}
