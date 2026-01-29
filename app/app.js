const express = require('express');
const app = express();
const port = 80;

app.get('/', (req, res) => {
    res.send(`
    <div style="text-align: center; padding-top: 50px; font-family: sans-serif;">
      <h1>🚀 Blue-Green Deployment Demo</h1>
      <p>Version: <span style="color: green; font-weight: bold;">v2.0.0 (Green)</span></p>
      <p>Traffic is being shifted gradually...</p>
    </div>
  `);
});

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
