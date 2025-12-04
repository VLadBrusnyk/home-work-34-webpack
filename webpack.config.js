import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: "development",
    context: path.resolve(__dirname, "src"),
    entry: {
        main: "./index.js",
        stat: "./statistics.js",
    },
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "[name].[hash].js",
        // clean: true,
    },
    resolve: {
        extensions: [".js", ".json", ".jsx", ".ts", ".tsx"],
        alias: {
            "@": path.resolve(__dirname, "src"),
            "@model": path.resolve(__dirname, "src/model"),
            "@css": path.resolve(__dirname, "src/css"),
            "@assets": path.resolve(__dirname, "src/assets"),
        },
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./index.html",
        }),
        new CleanWebpackPlugin(),
    ],
    optimization: {
        splitChunks: {
            chunks: "all",
        },
    },
    performance: {
        maxAssetSize: 512000, // 500 KB
        maxEntrypointSize: 512000, // 500 KB
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.(png|jpe?g|gif|svg|webp)$/i,
                type: "asset/resource",
                generator: {
                    filename: "assets/images/[name].[hash][ext]",
                },
            },
            {
                test: /\.(woff|woff2|ttf|eot|otf)$/i,
                type: "asset/resource",
                generator: {
                    filename: "assets/fonts/[name].[hash][ext]",
                },
            },
            {
                test: /\.xml$/,
                use: ["xml-loader"],
            },
            {
                test: /\.csv$/,
                use: ["csv-loader"],
            },
        ],
    },
};