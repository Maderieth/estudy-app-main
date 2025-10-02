module.exports = {
  sqlite: (config) => {
    config.dependency.platforms.android.moduleName = 'expo.modules.sqlite';
    return config;
  },
};