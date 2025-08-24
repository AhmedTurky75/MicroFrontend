import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shell',
  standalone: false,
  template: `
    <div class="shell-container">
      <header class="shell-header">
        <div class="header-content">
          <h1>🏠 Host Application</h1>
          <nav class="navigation">
            <button 
              class="nav-btn" 
              [class.active]="currentRoute === 'home'"
              (click)="navigateTo('home')">
              🏠 Home
            </button>
            <button 
              class="nav-btn" 
              [class.active]="currentRoute === 'mfe'"
              (click)="navigateTo('mfe')">
              🚀 Micro Frontend
            </button>
            <button 
              class="nav-btn" 
              [class.active]="currentRoute === 'about'"
              (click)="navigateTo('about')">
              ℹ️ About
            </button>
          </nav>
        </div>
      </header>

      <main class="shell-main">
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>

      <footer class="shell-footer">
        <p>© 2024 Micro Frontend Demo - Host Application</p>
        <div class="footer-info">
          <span>🔗 Module Federation</span>
          <span>⚡ Angular 19</span>
          <span>🎯 Current Route: {{ currentRoute }}</span>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .shell-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    }

    .shell-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem 0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .shell-header h1 {
      margin: 0;
      font-size: 1.8rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .navigation {
      display: flex;
      gap: 1rem;
    }

    .nav-btn {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
      padding: 0.75rem 1.5rem;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
      backdrop-filter: blur(10px);
    }

    .nav-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .nav-btn.active {
      background: rgba(255, 255, 255, 0.9);
      color: #667eea;
      font-weight: 600;
    }

    .shell-main {
      flex: 1;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      padding: 2rem;
    }

    .content-area {
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      min-height: 500px;
      overflow: hidden;
    }

    .shell-footer {
      background: #2c3e50;
      color: white;
      padding: 1.5rem 0;
      text-align: center;
    }

    .shell-footer p {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
    }

    .footer-info {
      display: flex;
      justify-content: center;
      gap: 2rem;
      font-size: 0.8rem;
      opacity: 0.8;
    }

    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .navigation {
        flex-wrap: wrap;
        justify-content: center;
      }

      .shell-main {
        padding: 1rem;
      }

      .footer-info {
        flex-direction: column;
        gap: 0.5rem;
      }
    }
  `]
})
export class ShellComponent {
  currentRoute = 'home';

  constructor(private router: Router) {
    // Track current route
    this.router.events.subscribe(() => {
      const url = this.router.url;
      if (url.includes('/mfe')) {
        this.currentRoute = 'mfe';
      } else if (url.includes('/about')) {
        this.currentRoute = 'about';
      } else {
        this.currentRoute = 'home';
      }
    });
  }

  navigateTo(route: string) {
    this.currentRoute = route;
    switch (route) {
      case 'home':
        this.router.navigate(['/']);
        break;
      case 'mfe':
        this.router.navigate(['/mfe']);
        break;
      case 'about':
        this.router.navigate(['/about']);
        break;
    }
  }
}
