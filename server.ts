import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- PARTNER API (v1) ---
  
  // HMAC Authentication Middleware
  const authenticatePartner = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const signature = req.headers['x-partner-signature'];
    const partnerId = req.headers['x-partner-id'];
    const timestamp = req.headers['x-partner-timestamp'];

    if (!signature || !partnerId || !timestamp) {
      return res.status(401).json({ error: "Missing authentication headers" });
    }

    // In production, fetch secret from DB using partnerId
    const secret = process.env.PARTNER_SECRET || "default_secret";
    
    // Verify timestamp to prevent replay attacks (5 min window)
    const now = Math.floor(Date.now() / 1000);
    if (Math.abs(now - parseInt(timestamp as string)) > 300) {
      return res.status(401).json({ error: "Request expired" });
    }

    const payload = `${partnerId}:${timestamp}:${JSON.stringify(req.body)}`;
    const expectedSignature = crypto.createHmac('sha256', secret).update(payload).digest('hex');

    if (signature !== expectedSignature) {
      return res.status(401).json({ error: "Invalid signature" });
    }

    next();
  };

  // API Routes
  app.get("/api/partner/v1/health", (req, res) => {
    res.json({ status: "system_operational", version: "1.0.0" });
  });

  // Mock Endpoints for development
  app.get("/api/partner/v1/companies", (req, res) => {
    res.json({ message: "Companies endpoint active. Please use HMAC for secure data access." });
  });

  // --- VITE MIDDLEWARE ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nifty 100 System running on http://localhost:${PORT}`);
  });
}

startServer();
