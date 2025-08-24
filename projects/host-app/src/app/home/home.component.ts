import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <div class="home-container">
      <div class="hero-section">
        <h1>🏠 Welcome to the Host Application</h1>
        <p class="hero-subtitle">Demonstrating Micro Frontend Architecture with Angular Module Federation</p>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🚀</div>
          <h3>Micro Frontend Integration</h3>
          <p>Seamlessly load and integrate micro frontends from different applications using Module Federation.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Dynamic Loading</h3>
          <p>Load micro frontends on-demand, reducing initial bundle size and improving performance.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🔧</div>
          <h3>Independent Development</h3>
          <p>Teams can develop, test, and deploy micro frontends independently while maintaining integration.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>Shared Dependencies</h3>
          <p>Efficiently share common libraries and dependencies across different micro frontends.</p>
        </div>
      </div>

      <div class="demo-section">
        <h2>🎮 Try the Demo</h2>
        <p>Navigate to the <strong>Micro Frontend</strong> section to see a live example of a remote component being loaded from another application.</p>
        
        <div class="demo-stats">
          <div class="stat-item">
            <span class="stat-number">2</span>
            <span class="stat-label">Applications</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1</span>
            <span class="stat-label">Host App</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1</span>
            <span class="stat-label">Micro Frontend</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">∞</span>
            <span class="stat-label">Possibilities</span>
          </div>
        </div>
      </div>

      <div class="tech-stack">
        <h3>🛠️ Technology Stack</h3>
        <div class="tech-badges">
          <span class="tech-badge angular">Angular 19</span>
          <span class="tech-badge webpack">Webpack 5</span>
          <span class="tech-badge mf">Module Federation</span>
          <span class="tech-badge ts">TypeScript</span>
          <span class="tech-badge scss">SCSS</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 2rem;
      max-width: 1000px;
      margin: 0 auto;
    }

    .hero-section {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .hero-section h1 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .hero-subtitle {
      font-size: 1.2rem;
      opacity: 0.9;
      margin: 0;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      text-align: center;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      border: 1px solid #f0f0f0;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      color: #333;
      margin-bottom: 1rem;
      font-size: 1.3rem;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    .demo-section {
      background: #f8f9fa;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 3rem;
      border: 2px dashed #dee2e6;
    }

    .demo-section h2 {
      color: #333;
      margin-bottom: 1rem;
    }

    .demo-section p {
      color: #666;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .demo-stats {
      display: flex;
      justify-content: center;
      gap: 2rem;
      flex-wrap: wrap;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      min-width: 100px;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      font-size: 0.9rem;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .tech-stack {
      text-align: center;
    }

    .tech-stack h3 {
      color: #333;
      margin-bottom: 1.5rem;
    }

    .tech-badges {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .tech-badge {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .tech-badge.angular {
      background: #dd0031;
      color: white;
    }

    .tech-badge.webpack {
      background: #8dd6f9;
      color: #2b3a42;
    }

    .tech-badge.mf {
      background: #764ba2;
      color: white;
    }

    .tech-badge.ts {
      background: #3178c6;
      color: white;
    }

    .tech-badge.scss {
      background: #cf649a;
      color: white;
    }

    @media (max-width: 768px) {
      .home-container {
        padding: 1rem;
      }

      .hero-section h1 {
        font-size: 2rem;
      }

      .demo-stats {
        gap: 1rem;
      }

      .tech-badges {
        gap: 0.5rem;
      }
    }
  `]
})
export class HomeComponent {}
