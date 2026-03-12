/**
 * Minimal y-websocket compatible server for Lcrk collaboration.
 * Uses Hocuspocus which provides a robust and scalable connection for y-websocket providers.
 *
 * Usage: node server.js
 * Default port: 1234 (override with YWS_PORT env var)
 */
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { Hocuspocus } from '@hocuspocus/server';
import { Database } from '@hocuspocus/extension-database';
import mongoose from 'mongoose';

const PORT = parseInt(process.env.YWS_PORT || '12345', 10);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/lcrk';

// Connect to MongoDB
mongoose.connect(MONGO_URI).then(() => {
  console.log('[yws] Connected to MongoDB');
}).catch(err => {
  console.error('[yws] MongoDB connection error:', err);
});

// Define minimal schema. Using type String for explicit Base64 storage
const docSchema = new mongoose.Schema({
  yjsState: mongoose.Schema.Types.Mixed,
}, { strict: false });

// Model corresponding to the NestJS Doc schema (collection: 'docs')
const DocModel = mongoose.model('Doc', docSchema);

const hocuspocus = new Hocuspocus({
  extensions: [
    new Database({
      fetch: async ({ documentName }) => {
        console.log(`[yws/fetch] Fetching document: ${documentName}`);
        try {
          if (!mongoose.Types.ObjectId.isValid(documentName)) return null;
          
          const doc = await DocModel.findById(documentName);
          if (doc && doc.yjsState) {
            let buffer;
            if (typeof doc.yjsState === 'string') {
              if (doc.yjsState.trim() === '') {
                 return null;
              }
              // It was explicitly saved as Base64 string
              buffer = Buffer.from(doc.yjsState, 'base64');
            } else if (Buffer.isBuffer(doc.yjsState)) {
              buffer = doc.yjsState;
            } else if (doc.yjsState.buffer) {
              // BSON Binary type
              buffer = Buffer.from(doc.yjsState.buffer);
            } else {
              buffer = Buffer.from(doc.yjsState);
            }
            
            console.log(`[yws/fetch] Found state for ${documentName}, valid buffer length: ${buffer.length}`);
            // Hocuspocus/Yjs expects a Uint8Array, not a Node Buffer
            return new Uint8Array(buffer);
          }
          return null;
        } catch (error) {
          console.error(`[yws/fetch] Failed to load doc from DB:`, error);
          return null;
        }
      },
      store: async ({ documentName, state }) => {
        try {
          if (!mongoose.Types.ObjectId.isValid(documentName)) return;
          
          // Explicitly save as a Base64 string to avoid MongoDB driver Binary type quirks
          const base64State = Buffer.from(state).toString('base64');
          await DocModel.findByIdAndUpdate(documentName, { 
            yjsState: base64State
          });
          console.log(`[yws/store] Saved ${documentName} (${base64State.length} base64 chars)`);
        } catch (error) {
          console.error(`[yws/store] Failed to save doc to DB:`, error);
        }
      },
    }),
  ],
});

const server = http.createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/plain' });
  response.end('y-websocket server running (Hocuspocus)');
});

const wss = new WebSocketServer({ server });

wss.on('connection', (ws, req) => {
  // Pass WebSocket connections to Hocuspocus for Yjs sync protocol handling
  hocuspocus.handleConnection(ws, req);
});

server.listen(PORT, () => {
  console.log(`[hocuspocus] server running on ws://localhost:${PORT}`);
});
