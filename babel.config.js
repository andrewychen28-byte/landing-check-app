module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Required by VisionCamera frame processors. babel-preset-expo adds the Reanimated one itself.
    plugins: [['react-native-worklets-core/plugin']],
  };
};
