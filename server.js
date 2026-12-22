import http from "http";
import fs from "fs";
import path from "path";
import { WebSocketServer } from "ws";
import chokidar from "chokidar";

const PORT = 4001;
const ROOT = process.cwd();

// MIME types cơ bản
const mimeTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml"
};

// inject script reload vào HTML
function injectReload(html) {
    return html.replace(
        "</body>",
        `
<script>
const ws = new WebSocket("ws://localhost:${PORT}");
ws.onmessage = () => location.reload();
</script>
</body>`
    );
}

// HTTP server
const server = http.createServer((req, res) => {
    let filePath = path.join(ROOT, req.url === "/" ? "index.html" : req.url);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end("Not found");
            return;
        }

        const ext = path.extname(filePath);
        let content = data;

        if (ext === ".html") {
            content = injectReload(data.toString());
        }

        res.writeHead(200, {
            "Content-Type": mimeTypes[ext] || "text/plain"
        });

        res.end(content);
    });
});

// WebSocket
const wss = new WebSocketServer({ server });

function broadcastReload() {
    wss.clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send("reload");
        }
    });
}

// Watch file changes
chokidar.watch(ROOT).on("change", (file) => {
    console.log("File changed:", file);
    broadcastReload();
});

server.listen(PORT, () => {
    console.log(`🚀 Live server running at http://localhost:${PORT}`);
});
