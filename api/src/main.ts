/**
 * Minimal Express + WebSocket server
 */
import express from 'express';
import * as path from 'path';
import { WebSocketServer, WebSocket } from 'ws'; // ✅ Import both
import { createServer } from 'http';

const app = express();

// Serve static files
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Example REST API route
app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to api!' });
});

const port = process.env.PORT || 3333;
const server = createServer(app);

// Attach WebSocket server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('✅ Client Connected');

  ws.on('message', (message) => {
    console.log(`📩 Received: ${message}`);

    // Broadcast to all connected clients
    wss.clients.forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => {
    console.log('❌ Client Disconnected');
  });
});

// ✅ Start the server
server.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
  console.log(`🔗 WebSocket running at ws://localhost:${port}`);
});
