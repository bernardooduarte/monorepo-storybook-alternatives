const path = require('node:path');
const { VanillaExtractPlugin } = require('@vanilla-extract/webpack-plugin');

module.exports = {
  components: "./catalog.ts",
  outputPath: "dist",
  webpackConfig: async () => ({
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.css'],
    },
    module: {
      rules: [
        {
          test: /\.css$/i,
          exclude: [
            /node_modules\/@vanilla-extract/,
            /\.vanilla\.css$/i,
          ],
          use: [
            require.resolve('style-loader'),
            require.resolve('css-loader'),
          ],
        },

        {
          test: /\.vanilla\.css$/i,
          use: [
            require.resolve('style-loader'),
            require.resolve('css-loader'),
          ],
        }
      ],
    },
    plugins: [new VanillaExtractPlugin()],
  }),
};

