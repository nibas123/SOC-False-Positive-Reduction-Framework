import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { ToastContainerComponent } from '../../shared/components/toast-container/toast-container.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent, ToastContainerComponent],
  template: `
    <div class="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans">
      <!-- Persistent Sidebar -->
      <app-sidebar></app-sidebar>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <!-- Top Sticky Header -->
        <app-header></app-header>

        <!-- Dynamic Page Outlet -->
        <main class="flex-1 overflow-y-auto bg-slate-50 p-6 md:p-8">
          <router-outlet></router-outlet>
        </main>
      </div>

      <!-- Toast Notifications -->
      <app-toast-container></app-toast-container>
    </div>
  `
})
export class MainLayoutComponent {}
