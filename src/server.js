require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.CAMERA_PORT || 3003;


app.use(cors());

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

let cameraUrl = null;

app.post('/camera-url', (req, res) => {
  cameraUrl = req.body.url;
  res.sendStatus(200);
});

app.get('/camera-url', (req, res) => {
  res.json({ url: cameraUrl });
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`Camera proxy server running on port ${PORT}`);
  console.log(`Stream URL: http://localhost:${PORT}/camera/stream`);
  console.log(`Snapshot URL: http://localhost:${PORT}/camera/snapshot`);
});