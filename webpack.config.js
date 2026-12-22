import path from 'path';
import CopyPlugin from 'copy-webpack-plugin';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: 'production',
    entry: ['./slide-style.css', './slide.js'],
    output: {
        filename: 'touchSlideCN.[contenthash:8].js',
        path: path.resolve(__dirname, 'release'),
        clean: true,
        library: {
            type: 'module',
        }
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    plugins: [
        new CopyPlugin({
            patterns: [
                { from: 'note.md', to: 'note.md' },
                { from: 'index.js', to: 'index.js' },
                {from: 'index.html', to: 'index.html' },
            ],
        }),
    ]
};