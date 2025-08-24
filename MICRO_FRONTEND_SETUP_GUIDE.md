# Complete Guide: Creating Micro Frontend with Angular & Module Federation

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Webpack Configuration](#webpack-configuration)
4. [Angular Configuration](#angular-configuration)
5. [Creating the Micro Frontend App](#creating-the-micro-frontend-app)
6. [Creating the Host App](#creating-the-host-app)
7. [Dynamic Component Loading](#dynamic-component-loading)
8. [Testing & Deployment](#testing--deployment)
9. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Dependencies
```json
{
  "@angular/core": "^19.2.0",
  "@angular-architects/module-federation": "^19.0.3",
  "ngx-build-plus": "^19.0.0",
  "webpack": "^5.0.0"
}
```

### Development Dependencies
```json
{
  "concurrently": "^8.0.0"
}
```

## Project Setup

### Step 1: Create Angular Workspace
```bash
ng new micro-frontend-workspace --routing --style=css
cd micro-frontend-workspace
```

### Step 2: Generate Applications
```bash
# Generate host application
ng generate application host-app --routing --style=css

# Generate micro frontend application
ng generate application mfe-app --routing --style=css
```

### Step 3: Install Module Federation
```bash
npm install @angular-architects/module-federation ngx-build-plus --save
npm install concurrently --save-dev
```

## Webpack Configuration

### Step 4: Create Webpack Config for MFE App
**File: `projects/mfe-app/webpack.config.js`**
```javascript
const ModuleFederationPlugin = require("@module-federation/enhanced/webpack");

module.exports = {
  mode: "development",
  plugins: [
    new ModuleFederationPlugin({
      name: "mfeApp",
      filename: "remoteEntry.js",
      exposes: {
        "./Module": "./projects/mfe-app/src/app/feature/feature.module.ts",
        "./Component": "./projects/mfe-app/src/app/feature/feature.component.ts",
      },
      shared: {
        "@angular/core": { singleton: true, strictVersion: true },
        "@angular/common": { singleton: true, strictVersion: true },
        "@angular/router": { singleton: true, strictVersion: true },
      },
    }),
  ],
};
```

### Step 5: Create Webpack Config for Host App
**File: `projects/host-app/webpack.config.js`**
```javascript
const ModuleFederationPlugin = require("@module-federation/enhanced/webpack");

module.exports = {
  mode: "development",
  plugins: [
    new ModuleFederationPlugin({
      name: "hostApp",
      remotes: {
        mfeApp: "mfeApp@http://localhost:4201/remoteEntry.js",
      },
      shared: {
        "@angular/core": { singleton: true, strictVersion: true },
        "@angular/common": { singleton: true, strictVersion: true },
        "@angular/router": { singleton: true, strictVersion: true },
      },
    }),
  ],
};
```

### Step 6: Create Production Webpack Configs
**File: `projects/host-app/webpack.prod.config.js`**
```javascript
module.exports = require('./webpack.config');
```

**File: `projects/mfe-app/webpack.prod.config.js`**
```javascript
module.exports = require('./webpack.config');
```

## Angular Configuration

### Step 7: Update angular.json
```json
{
  "projects": {
    "host-app": {
      "architect": {
        "build": {
          "builder": "ngx-build-plus:build",
          "options": {
            "extraWebpackConfig": "projects/host-app/webpack.config.js"
          },
          "configurations": {
            "production": {
              "extraWebpackConfig": "projects/host-app/webpack.prod.config.js"
            }
          }
        },
        "serve": {
          "builder": "ngx-build-plus:dev-server",
          "options": {
            "port": 4200,
            "extraWebpackConfig": "projects/host-app/webpack.config.js"
          }
        }
      }
    },
    "mfe-app": {
      "architect": {
        "build": {
          "builder": "ngx-build-plus:build",
          "options": {
            "extraWebpackConfig": "projects/mfe-app/webpack.config.js"
          },
          "configurations": {
            "production": {
              "extraWebpackConfig": "projects/mfe-app/webpack.prod.config.js"
            }
          }
        },
        "serve": {
          "builder": "ngx-build-plus:dev-server",
          "options": {
            "port": 4201,
            "extraWebpackConfig": "projects/mfe-app/webpack.config.js"
          }
        }
      }
    }
  }
}
```

### Step 8: Update Package.json Scripts
```json
{
  "scripts": {
    "start:host": "ng serve host-app",
    "start:mfe": "ng serve mfe-app",
    "start:all": "concurrently \"npm run start:host\" \"npm run start:mfe\"",
    "build:host": "ng build host-app",
    "build:mfe": "ng build mfe-app",
    "build:all": "npm run build:host && npm run build:mfe"
  }
}
```

## Creating the Micro Frontend App

### Step 9: Create Bootstrap Files
**File: `projects/mfe-app/src/main.ts`**
```typescript
import { initFederation } from '@angular-architects/module-federation';

initFederation('/assets/mf.manifest.json')
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));
```

**File: `projects/mfe-app/src/bootstrap.ts`**
```typescript
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
```

### Step 10: Create Feature Component (Standalone)
**File: `projects/mfe-app/src/app/feature/feature.component.ts`**
```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="feature-container">
      <h2>🚀 Micro Frontend Feature</h2>
      <div class="feature-content">
        <p>This is a component from the <strong>MFE App</strong> micro frontend!</p>
        <div class="feature-cards">
          <div class="card">
            <h3>📊 Analytics</h3>
            <p>Real-time data visualization and reporting capabilities.</p>
            <button class="btn-primary" (click)="onAnalyticsClick()">View Analytics</button>
          </div>
          <div class="card">
            <h3>🛠️ Tools</h3>
            <p>Advanced tools and utilities for enhanced productivity.</p>
            <button class="btn-secondary" (click)="onToolsClick()">Open Tools</button>
          </div>
          <div class="card">
            <h3>⚙️ Settings</h3>
            <p>Configure and customize your experience.</p>
            <button class="btn-tertiary" (click)="onSettingsClick()">Manage Settings</button>
          </div>
        </div>
        <div class="status-section">
          <p><strong>Status:</strong> <span class="status-indicator">✅ Active</span></p>
          <p><strong>Last Updated:</strong> <span class="timestamp">{{ currentTime | date:'medium' }}</span></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feature-container {
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      color: white;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    }

    .feature-content {
      margin-top: 1rem;
    }

    .feature-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 1.5rem;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.2);
    }

    .btn-primary, .btn-secondary, .btn-tertiary {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 1rem;
    }

    .btn-primary {
      background: #ff6b6b;
      color: white;
    }

    .btn-secondary {
      background: #4ecdc4;
      color: white;
    }

    .btn-tertiary {
      background: #45b7d1;
      color: white;
    }

    .btn-primary:hover, .btn-secondary:hover, .btn-tertiary:hover {
      transform: scale(1.05);
      opacity: 0.9;
    }

    .status-section {
      margin-top: 2rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 6px;
    }

    .status-indicator {
      font-weight: 600;
    }

    .timestamp {
      opacity: 0.8;
    }
  `]
})
export class FeatureComponent {
  currentTime = new Date();

  constructor() {
    // Update time every minute
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }

  onAnalyticsClick() {
    alert('🚀 Analytics feature clicked from MFE!');
    console.log('Analytics feature accessed from micro frontend');
  }

  onToolsClick() {
    alert('🛠️ Tools feature clicked from MFE!');
    console.log('Tools feature accessed from micro frontend');
  }

  onSettingsClick() {
    alert('⚙️ Settings feature clicked from MFE!');
    console.log('Settings feature accessed from micro frontend');
  }
}
```

### Step 11: Create Feature Module
**File: `projects/mfe-app/src/app/feature/feature.module.ts`**
```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./feature.component').then(m => m.FeatureComponent)
  }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class FeatureModule { }
```

### Step 12: Update MFE App Module
**File: `projects/mfe-app/src/app/app.module.ts`**
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot([
      {
        path: 'feature',
        loadChildren: () => import('./feature/feature.module').then(m => m.FeatureModule)
      },
      { path: '', redirectTo: '/feature', pathMatch: 'full' }
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

## Creating the Host App

### Step 13: Create Host Bootstrap Files
**File: `projects/host-app/src/main.ts`**
```typescript
import { initFederation } from '@angular-architects/module-federation';

initFederation('/assets/mf.manifest.json')
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));
```

**File: `projects/host-app/src/bootstrap.ts`**
```typescript
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
```

### Step 14: Create MFE Loader Component
**File: `projects/host-app/src/app/mfe-loader/mfe-loader.component.ts`**
```typescript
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
      padding: 2rem;
      min-height: 400px;
    }

    .loader-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .loading-indicator {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 1rem;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid #f3f3f3;
      border-top: 3px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-message {
      background: #ffe6e6;
      border: 1px solid #ff9999;
      border-radius: 8px;
      padding: 1.5rem;
      text-align: center;
      color: #d32f2f;
    }

    .retry-btn {
      background: #3498db;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 1rem;
    }

    .retry-btn:hover {
      background: #2980b9;
    }

    .mfe-content {
      min-height: 200px;
    }
  `]
})
export class MfeLoaderComponent implements OnInit, OnDestroy {
  isLoading = false;
  errorMessage = '';
  private componentRef?: ComponentRef<any>;

  constructor(private viewContainer: ViewContainerRef) {}

  ngOnInit() {
    this.loadMicroFrontend();
  }

  ngOnDestroy() {
    if (this.componentRef) {
      this.componentRef.destroy();
    }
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
```

### Step 15: Create Host App Module
**File: `projects/host-app/src/app/app.module.ts`**
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { ShellComponent } from './shell/shell.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { MfeLoaderComponent } from './mfe-loader/mfe-loader.component';

@NgModule({
  declarations: [
    AppComponent,
    ShellComponent,
    HomeComponent,
    AboutComponent,
    MfeLoaderComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    RouterModule.forRoot([
      { path: '', redirectTo: '/home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'mfe', component: MfeLoaderComponent },
      { path: 'about', component: AboutComponent },
      { path: '**', redirectTo: '/home' }
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

## Dynamic Component Loading

### Step 16: Key Concepts for Dynamic Loading

#### A. Module Federation Exposes
```javascript
// In MFE webpack.config.js
exposes: {
  "./Module": "./projects/mfe-app/src/app/feature/feature.module.ts",
  "./Component": "./projects/mfe-app/src/app/feature/feature.component.ts",
}
```

#### B. Remote Module Loading
```typescript
// In Host App
const componentModule = await loadRemoteModule({
  type: 'module',
  remoteEntry: 'http://localhost:4201/remoteEntry.js',
  exposedModule: './Component'
});
```

#### C. Dynamic Component Creation
```typescript
// Create component instance
const componentRef = this.viewContainer.createComponent(componentModule.FeatureComponent);
```

### Step 17: Important Notes

#### Standalone Components
- MFE components must be standalone (`standalone: true`)
- Import required modules in the `imports` array
- No need to declare in NgModule

#### Shared Dependencies
- Configure shared dependencies in webpack config
- Use `singleton: true` for Angular core packages
- Ensure version compatibility

## Testing & Deployment

### Step 18: Development Testing
```bash
# Start both applications
npm run start:all

# Test URLs
# Host App: http://localhost:4200
# MFE App: http://localhost:4201
```

### Step 19: Production Build
```bash
# Build both applications
npm run build:all

# Deploy separately
# Host app build: dist/host-app/
# MFE app build: dist/mfe-app/
```

### Step 20: Deployment Considerations

#### Environment Configuration
- Update remote URLs for production
- Configure CORS properly
- Use environment variables for remote URLs

#### CDN Deployment
- Deploy MFE apps to CDN
- Update remoteEntry URLs
- Ensure proper caching strategies

## Troubleshooting

### Common Issues

#### 1. Component Not Rendering
**Problem**: Loading indicator stuck, component not visible
**Solution**: Ensure component is standalone and properly exported

#### 2. Module Federation Errors
**Problem**: Cannot load remote module
**Solution**: Check webpack configuration and exposed modules

#### 3. Shared Dependencies Conflicts
**Problem**: Version mismatch errors
**Solution**: Configure shared dependencies properly in webpack

#### 4. CORS Issues
**Problem**: Cross-origin requests blocked
**Solution**: Configure CORS headers on MFE server

#### 5. Build Errors
**Problem**: Webpack build failures
**Solution**: Ensure all dependencies are installed and webpack configs are correct

### Debug Tips

#### Enable Verbose Logging
```typescript
console.log('Loading micro frontend...');
console.log('Component module loaded:', componentModule);
console.log('Component rendered:', componentRef);
```

#### Check Network Tab
- Verify remoteEntry.js loads
- Check for 404 errors on exposed modules
- Validate CORS headers

#### Inspect Module Federation
```javascript
// Check available remotes
console.log(window.__webpack_require__.cache);
```

## Best Practices

### 1. Component Design
- Keep components standalone
- Minimize external dependencies
- Use clear interfaces

### 2. State Management
- Avoid shared state between MFEs
- Use events for communication
- Consider micro-state management

### 3. Styling
- Use scoped styles
- Avoid global CSS conflicts
- Consider CSS-in-JS solutions

### 4. Testing
- Test MFEs independently
- Integration testing for host app
- E2E testing for complete flows

### 5. Performance
- Lazy load MFEs
- Optimize bundle sizes
- Use proper caching strategies

## Conclusion

This guide provides a complete setup for Angular micro frontends using Module Federation. The key success factors are:

1. **Proper webpack configuration** with correct exposes and remotes
2. **Standalone components** for dynamic loading
3. **Shared dependency management** to avoid conflicts
4. **Error handling** for robust user experience
5. **Testing strategy** for reliable deployments

Follow these steps systematically, and you'll have a working micro frontend architecture that's scalable and maintainable.
