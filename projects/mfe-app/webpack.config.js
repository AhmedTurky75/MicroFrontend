const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mfeApp',
  
  exposes: {
    './Component': './projects/mfe-app/src/app/feature/feature.component.ts',
    './Module': './projects/mfe-app/src/app/feature/feature.module.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
