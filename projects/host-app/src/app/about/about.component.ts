import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  template: `
    <div class="about-container">
      <div class="about-header">
        <h1>ℹ️ About This Demo</h1>
        <p class="subtitle">Understanding Micro Frontend Architecture</p>
      </div>

      <div class="content-sections">
        <section class="info-card">
          <h2>🎯 What is Module Federation?</h2>
          <p>
            Module Federation is a JavaScript architecture pattern that allows multiple separate builds to form a single application. 
            These separate builds act like microservices on the frontend, enabling teams to work independently while sharing code and dependencies.
          </p>
          <ul>
            <li><strong>Independent Deployment:</strong> Each micro frontend can be deployed separately</li>
            <li><strong>Technology Agnostic:</strong> Different frameworks can coexist</li>
            <li><strong>Shared Dependencies:</strong> Avoid duplication of common libraries</li>
            <li><strong>Runtime Integration:</strong> Components are loaded at runtime, not build time</li>
          </ul>
        </section>

        <section class="info-card">
          <h2>🏗️ Architecture Overview</h2>
          <div class="architecture-diagram">
            <div class="app-box host-app">
              <h4>🏠 Host Application</h4>
              <p>Shell application that loads micro frontends</p>
              <div class="port">Port: 4200</div>
            </div>
            <div class="connection-arrow">⬌</div>
            <div class="app-box mfe-app">
              <h4>🚀 MFE Application</h4>
              <p>Micro frontend with exposed components</p>
              <div class="port">Port: 4201</div>
            </div>
          </div>
        </section>

        <section class="info-card">
          <h2>🔧 Technical Implementation</h2>
          <div class="tech-details">
            <div class="tech-item">
              <h4>Host App Configuration</h4>
              <pre><code>// webpack.config.js
module.exports = withModuleFederationPlugin(&#123;
  name: 'hostApp',
  remotes: &#123;
    "mfeApp": "http://localhost:4201/remoteEntry.js"
  &#125;
&#125;);</code></pre>
            </div>
            <div class="tech-item">
              <h4>MFE App Configuration</h4>
              <pre><code>// webpack.config.js
module.exports = withModuleFederationPlugin(&#123;
  name: 'mfeApp',
  exposes: &#123;
    './Component': './src/app/feature/feature.component.ts',
    './Module': './src/app/feature/feature.module.ts'
  &#125;
&#125;);</code></pre>
            </div>
          </div>
        </section>

        <section class="info-card">
          <h2>✨ Benefits</h2>
          <div class="benefits-grid">
            <div class="benefit-item">
              <div class="benefit-icon">🚀</div>
              <h4>Faster Development</h4>
              <p>Teams can work independently on different parts of the application</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">📦</div>
              <h4>Smaller Bundles</h4>
              <p>Load only what you need, when you need it</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">🔄</div>
              <h4>Independent Updates</h4>
              <p>Deploy updates to individual micro frontends without affecting others</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">🛠️</div>
              <h4>Technology Freedom</h4>
              <p>Use different frameworks and versions across micro frontends</p>
            </div>
          </div>
        </section>

        <section class="info-card">
          <h2>🎮 How to Test This Demo</h2>
          <div class="test-steps">
            <div class="step">
              <span class="step-number">1</span>
              <div class="step-content">
                <h4>Start Both Applications</h4>
                <p>Run <code>npm run start</code> for both host-app (port 4200) and mfe-app (port 4201)</p>
              </div>
            </div>
            <div class="step">
              <span class="step-number">2</span>
              <div class="step-content">
                <h4>Navigate to Micro Frontend</h4>
                <p>Click on the "Micro Frontend" tab to see the remote component loading</p>
              </div>
            </div>
            <div class="step">
              <span class="step-number">3</span>
              <div class="step-content">
                <h4>Interact with MFE</h4>
                <p>Test the buttons and features in the loaded micro frontend component</p>
              </div>
            </div>
            <div class="step">
              <span class="step-number">4</span>
              <div class="step-content">
                <h4>Check Network Tab</h4>
                <p>Open browser DevTools to see the dynamic loading of remoteEntry.js</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      padding: 2rem;
      max-width: 1000px;
      margin: 0 auto;
    }

    .about-header {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
    }

    .about-header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .subtitle {
      font-size: 1.2rem;
      opacity: 0.9;
      margin: 0;
    }

    .content-sections {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .info-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      border: 1px solid #f0f0f0;
    }

    .info-card h2 {
      color: #333;
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
    }

    .info-card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .info-card ul {
      color: #666;
      line-height: 1.8;
    }

    .info-card li {
      margin-bottom: 0.5rem;
    }

    .architecture-diagram {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      margin: 2rem 0;
      flex-wrap: wrap;
    }

    .app-box {
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
      min-width: 200px;
      position: relative;
    }

    .host-app {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .mfe-app {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }

    .app-box h4 {
      margin-bottom: 0.5rem;
      font-size: 1.2rem;
    }

    .app-box p {
      margin-bottom: 1rem;
      font-size: 0.9rem;
      opacity: 0.9;
    }

    .port {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .connection-arrow {
      font-size: 2rem;
      color: #667eea;
      font-weight: bold;
    }

    .tech-details {
      display: grid;
      gap: 1.5rem;
    }

    .tech-item h4 {
      color: #333;
      margin-bottom: 1rem;
    }

    .tech-item pre {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 6px;
      border-left: 4px solid #667eea;
      overflow-x: auto;
    }

    .tech-item code {
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
      color: #333;
    }

    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-top: 1rem;
    }

    .benefit-item {
      text-align: center;
      padding: 1.5rem;
      background: #f8f9fa;
      border-radius: 8px;
      border: 2px solid #e9ecef;
      transition: transform 0.3s ease;
    }

    .benefit-item:hover {
      transform: translateY(-3px);
      border-color: #667eea;
    }

    .benefit-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .benefit-item h4 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .benefit-item p {
      color: #666;
      font-size: 0.9rem;
      margin: 0;
    }

    .test-steps {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .step {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .step-number {
      background: #667eea;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      flex-shrink: 0;
    }

    .step-content h4 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .step-content p {
      margin: 0;
      color: #666;
    }

    .step-content code {
      background: #f8f9fa;
      padding: 0.2rem 0.4rem;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
      color: #d63384;
    }

    @media (max-width: 768px) {
      .about-container {
        padding: 1rem;
      }

      .about-header h1 {
        font-size: 2rem;
      }

      .architecture-diagram {
        flex-direction: column;
        gap: 1rem;
      }

      .connection-arrow {
        transform: rotate(90deg);
      }

      .benefits-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent {}
