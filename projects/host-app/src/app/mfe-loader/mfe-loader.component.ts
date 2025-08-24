import { Component, ViewContainerRef, OnInit, OnDestroy, ComponentRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';

@Component({
  selector: 'app-mfe-loader',
  standalone: false,
  template: `
    <div class="mfe-loader-container">
      <div class="loader-header" *ngIf="isLoading">
        <h3>🔗 Loading Micro Frontend...</h3>
        <div class="loading-indicator">
          <div class="spinner"></div>
          <span>Connecting to MFE App...</span>
        </div>
      </div>
      <div class="mfe-content" #mfeContainer>
        <!-- MFE content will be loaded here -->
      </div>
      <div class="error-message" *ngIf="errorMessage">
        <h4>❌ Failed to load micro frontend</h4>
        <p>{{ errorMessage }}</p>
        <button (click)="retryLoad()" class="retry-btn">🔄 Retry</button>
      </div>
    </div>
  `,
  styles: [`
    .mfe-loader-container {
      padding: 1rem;
      border: 2px dashed #ccc;
      border-radius: 8px;
      margin: 1rem 0;
      background: #f9f9f9;
    }

    .loader-header {
      text-align: center;
      margin-bottom: 1rem;
    }

    .loader-header h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .loading-indicator {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      color: #666;
    }

    .spinner {
      width: 20px;
      height: 20px;
      border: 2px solid #f3f3f3;
      border-top: 2px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .mfe-content {
      min-height: 200px;
      border-radius: 4px;
      background: white;
    }

    .error-message {
      text-align: center;
      color: #d32f2f;
      padding: 1rem;
      background: #ffebee;
      border-radius: 4px;
      margin-top: 1rem;
    }

    .retry-btn {
      background: #2196f3;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 0.5rem;
    }

    .retry-btn:hover {
      background: #1976d2;
    }
  `]
})
export class MfeLoaderComponent implements OnInit, OnDestroy {
  isLoading = true;
  errorMessage = '';

  constructor(private viewContainer: ViewContainerRef) {}

  async ngOnInit() {
    await this.loadMicroFrontend();
  }

  ngOnDestroy() {
    this.viewContainer.clear();
  }

  async loadMicroFrontend() {
    try {
      this.isLoading = true;
      this.errorMessage = '';

      console.log('Loading micro frontend component...');
      
      // Load the component directly from the exposed module
      const componentModule = await loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './Component'
      });

      console.log('Component module loaded:', componentModule);

      // Clear any existing content
      this.viewContainer.clear();

      // Create component instance directly (now that it's standalone)
      const componentRef = this.viewContainer.createComponent(componentModule.FeatureComponent);
      
      this.isLoading = false;
      console.log('Micro frontend component rendered successfully:', componentRef);

    } catch (error) {
      console.error('Error loading micro frontend:', error);
      this.isLoading = false;
      this.errorMessage = `Failed to load micro frontend: ${error}`;
    }
  }

  async retryLoad() {
    await this.loadMicroFrontend();
  }
}
