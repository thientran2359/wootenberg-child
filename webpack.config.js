const path = require('path');
const glob = require('glob');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const RemovePlugin = require('remove-files-webpack-plugin');
const GutenbergMiddlewarePlugin = require('./src/packages/gutenberg-middleware').default;
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

const isProd = process.env.NODE_ENV === 'production';

// Helper function to generate entry points for JS files
function generateJsEntries() {
    const files = glob.sync('src/js/*.js'); // Remove ./ from glob pattern
    const entries = {};

    files.forEach((file) => {
        const basename = path.basename(file, '.js');
        entries[basename] = './' + file; // Add ./ prefix here
    });

    return entries;
}

// Helper function to generate entry points for SCSS files (exclude partials)
function generateScssEntries() {
    const files = glob.sync('src/scss/*.scss'); // Remove ./ from glob pattern
    const entries = {};

    files.forEach((file) => {
        const basename = path.basename(file);
        // Skip partial files (starting with _)
        if (!basename.startsWith('_')) {
            const name = path.basename(file, '.scss');
            entries[name] = './' + file; // Add ./ prefix here
        }
    });

    return entries;
}

// Debug - remove these lines after testing
const jsEntries = generateJsEntries();
const scssEntries = generateScssEntries();
console.log('JS Entries:', jsEntries);
console.log('SCSS Entries:', scssEntries);

// Configuration 1: Build JS and SCSS for theme assets
const assetsConfig = {
    name: 'assets',
    mode: isProd ? 'production' : 'development',
    entry: {
        ...jsEntries,
        ...scssEntries,
    },
    output: {
        path: path.resolve(__dirname, 'assets'),
        filename: (pathData) => {
            const name = pathData.chunk.name;

            // Check if this is a JS entry
            if (jsEntries[name]) {
                return isProd ? `js/${name}.min.js` : `js/${name}.js`;
            }
            // For SCSS entries, output temporary JS files
            return 'temp/[name].js';
        },
        clean: {
            keep: /^(?!temp)/,
        },
    },
    module: {
        rules: [
            // JavaScript/JSX rule
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            // SCSS rule
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            sourceMap: !isProd,
                            importLoaders: 2,
                        },
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            sourceMap: !isProd,
                            postcssOptions: {
                                plugins: [
                                    ['autoprefixer'],
                                ],
                            },
                        },
                    },
                    {
                        loader: 'sass-loader',
                        options: {
                            sourceMap: !isProd,
                            sassOptions: {
                                outputStyle: isProd ? 'compressed' : 'expanded',
                                includePaths: [path.resolve(__dirname, 'src/scss')],
                            },
                        },
                    },
                ],
            },
            // Assets in CSS
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name][ext]',
                },
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'fonts/[name][ext]',
                },
            },
        ],
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: isProd ? 'css/[name].min.css' : 'css/[name].css',
        }),
        new RemovePlugin({
            after: {
                root: path.resolve(__dirname, 'assets'),
                include: ['temp'],
                logWarning: false,
            },
        }),
    ],
    optimization: {
        minimize: isProd,
        minimizer: [
            new TerserPlugin({
                extractComments: false,
                terserOptions: {
                    compress: {
                        drop_console: isProd,
                    },
                    format: {
                        comments: false,
                    },
                },
            }),
            new CssMinimizerPlugin({
                minimizerOptions: {
                    preset: [
                        'default',
                        {
                            discardComments: { removeAll: true },
                        },
                    ],
                },
            }),
        ],
    },
    devtool: isProd ? false : 'source-map',
    resolve: {
        extensions: ['.js', '.jsx'],
    },
};

// Configuration 2: Build Gutenberg blocks
const blocksConfig = {
    ...defaultConfig,
    name: 'blocks',
    entry: defaultConfig.entry,
    output: {
        ...defaultConfig.output,
        path: path.resolve(__dirname, 'blocks', 'build'),
    },
    plugins: [
        ...defaultConfig.plugins,
        new RemovePlugin({
            before: {
                include: [path.resolve(__dirname, 'blocks/src/block.json')],
                logWarning: false,
            },
        }),
        new GutenbergMiddlewarePlugin({
            inputDirectory: path.resolve(__dirname, 'src/html-blocks'),
            outputDirectory: path.resolve(__dirname, 'blocks/src'),
            removeDeletedBlocks: false,
            defaultCategory: 'design',
            defaultNamespace: 'wootenberg-blocks',
        }),
    ],
};

// Export both configurations
module.exports = [assetsConfig, blocksConfig];