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
            <button class="btn-accent" (click)="onSettingsClick()">Manage Settings</button>
          </div>
        </div>
        <div class="status-bar">
          <span class="status-indicator">🟢 MFE Status: Active</span>
          <span class="timestamp">Last updated: {{ currentTime | date:'medium' }}</span>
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
      margin: 1rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .feature-container h2 {
      text-align: center;
      margin-bottom: 2rem;
      font-size: 2.5rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .feature-content {
      background: rgba(255, 255, 255, 0.1);
      padding: 1.5rem;
      border-radius: 8px;
      backdrop-filter: blur(10px);
    }

    .feature-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .card {
      background: rgba(255, 255, 255, 0.15);
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
    }

    .card h3 {
      margin-bottom: 1rem;
      font-size: 1.3rem;
    }

    .card p {
      margin-bottom: 1.5rem;
      opacity: 0.9;
    }

    button {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      width: 100%;
    }

    .btn-primary {
      background: #4CAF50;
      color: white;
    }

    .btn-primary:hover {
      background: #45a049;
      transform: scale(1.05);
    }

    .btn-secondary {
      background: #2196F3;
      color: white;
    }

    .btn-secondary:hover {
      background: #1976D2;
      transform: scale(1.05);
    }

    .btn-accent {
      background: #FF9800;
      color: white;
    }

    .btn-accent:hover {
      background: #F57C00;
      transform: scale(1.05);
    }

    .status-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.9rem;
    }

    .status-indicator {
      font-weight: 600;
    }

    .timestamp {
      opacity: 0.8;
    }

    @media (max-width: 768px) {
      .feature-container {
        margin: 0.5rem;
        padding: 1rem;
      }
      
      .feature-cards {
        grid-template-columns: 1fr;
      }
      
      .status-bar {
        flex-direction: column;
        gap: 0.5rem;
      }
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
