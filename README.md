# 🚀 Micro Frontend Demo with Angular Module Federation

This project demonstrates a complete micro frontend architecture using Angular 19 and Webpack Module Federation. It consists of two applications: a host application that acts as a shell and a micro frontend application that exposes components for remote consumption.

## 🏗️ Architecture Overview

- **Host Application** (Port 4200): Main shell application that loads micro frontends
- **MFE Application** (Port 4201): Micro frontend that exposes components via Module Federation

## 🎯 Features

- ✅ **Module Federation Setup**: Complete webpack configuration for both host and remote applications
- ✅ **Dynamic Loading**: Load micro frontends at runtime without build-time dependencies
- ✅ **Shared Dependencies**: Efficient sharing of Angular and common libraries
- ✅ **Independent Development**: Teams can develop and deploy independently
- ✅ **Modern UI**: Beautiful, responsive interface with gradient designs
- ✅ **Error Handling**: Graceful fallbacks when micro frontends fail to load

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI 19+

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start both applications:**
```bash
# Start both host and MFE applications simultaneously
npm run start:all

# Or start them individually:
npm run start:host    # Host app on http://localhost:4200
npm run start:mfe     # MFE app on http://localhost:4201
```

3. **Open your browser:**
   - Navigate to `http://localhost:4200` to see the host application
   - Click on "Micro Frontend" tab to see the remote component loading

## 📁 Project Structure

```
myWorkspace/
├── projects/
│   ├── host-app/                 # Host application (shell)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── shell/        # Main shell component
│   │   │   │   ├── home/         # Home page component
│   │   │   │   ├── about/        # About page with documentation
│   │   │   │   └── mfe-loader/   # Micro frontend loader component
│   │   │   ├── bootstrap.ts      # Bootstrap file for Module Federation
│   │   │   ├── main.ts           # Entry point with federation init
│   │   │   └── mf.manifest.json  # Micro frontend manifest
│   │   ├── webpack.config.js     # Module Federation configuration
│   │   └── webpack.prod.config.js
│   └── mfe-app/                  # Micro frontend application
│       ├── src/
│       │   ├── app/
│       │   │   └── feature/      # Exposed feature module
│       │   ├── bootstrap.ts      # Bootstrap file
│       │   ├── main.ts           # Entry point with federation init
│       │   └── mf.manifest.json
│       ├── webpack.config.js     # Module Federation configuration
│       └── webpack.prod.config.js
├── angular.json                  # Angular workspace configuration
└── package.json                  # Dependencies and scripts
```

## 🔧 Module Federation Configuration

### Host Application (`host-app/webpack.config.js`)
```javascript
module.exports = withModuleFederationPlugin({
  name: 'hostApp',
  remotes: {
    "mfeApp": "http://localhost:4201/remoteEntry.js"
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' })
  }
});
```

### MFE Application (`mfe-app/webpack.config.js`)
```javascript
module.exports = withModuleFederationPlugin({
  name: 'mfeApp',
  exposes: {
    './Component': './projects/mfe-app/src/app/feature/feature.component.ts',
    './Module': './projects/mfe-app/src/app/feature/feature.module.ts'
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' })
  }
});
```

## 🎮 Available Scripts

```bash
# Development
npm run start:host      # Start host application (port 4200)
npm run start:mfe       # Start MFE application (port 4201)
npm run start:all       # Start both applications concurrently

# Building
npm run build:host      # Build host application
npm run build:mfe       # Build MFE application
npm run build:all       # Build both applications

# Testing
npm test               # Run unit tests
```

## 🌟 Demo Features

### Host Application Features:
- **Navigation Shell**: Clean navigation between different sections
- **Home Page**: Overview of micro frontend architecture with feature cards
- **About Page**: Detailed documentation and technical implementation
- **MFE Loader**: Dynamic loading component with error handling and retry functionality

### MFE Application Features:
- **Feature Component**: Interactive component with multiple action buttons
- **Real-time Updates**: Live timestamp updates
- **Modern UI**: Gradient backgrounds and hover effects
- **Responsive Design**: Mobile-friendly layout

## 🔍 How It Works

1. **Initialization**: Host app initializes Module Federation and loads the manifest
2. **Dynamic Import**: When navigating to MFE section, the remote module is loaded
3. **Component Rendering**: The exposed component from MFE is rendered in the host
4. **Shared Dependencies**: Angular core libraries are shared between applications
5. **Error Handling**: Graceful fallbacks if MFE is unavailable

## 🛠️ Technology Stack

- **Angular 19**: Latest Angular framework with standalone components
- **Webpack 5**: Module Federation support
- **TypeScript**: Type-safe development
- **SCSS**: Advanced styling with gradients and animations
- **@angular-architects/module-federation**: Angular-specific Module Federation tools

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure both applications are running on different ports
2. **Module Not Found**: Check that MFE application is running and accessible
3. **Version Conflicts**: Verify shared dependencies are compatible

### Debug Tips:

1. Open browser DevTools and check Network tab for `remoteEntry.js` loading
2. Check console for Module Federation errors
3. Verify both applications are running on correct ports

## 📚 Learning Resources

- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Angular Architects Module Federation](https://github.com/angular-architects/module-federation-plugin)
- [Micro Frontend Architecture Patterns](https://micro-frontends.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with both applications
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Happy coding with Micro Frontends! 🚀**
