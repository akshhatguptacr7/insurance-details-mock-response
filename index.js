const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3001;

app.use(express.json());

app.post('/journey', (req, res) => {
  console.log('headers:', req.headers);
  console.log('body:', req);
  const { requestString } = req.body;

  if (
    !requestString ||
    requestString.journeyName !== 'SACC' ||
    requestString.channel_name !== 'Adobe'
  ) {
    return res.status(400).json({ error: 'Invalid or missing requestString payload' });
  }

  const responsePath = path.join(__dirname, 'responses', 'insurance.json');

  if (!fs.existsSync(responsePath)) {
    return res.status(404).json({ error: `No response file found for journeyId: ${requestString.journeyId}` });
  }

  const response = JSON.parse(fs.readFileSync(responsePath, 'utf8'));

  res.status(200).json(response);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`POST http://localhost:${PORT}/journey`);
});
