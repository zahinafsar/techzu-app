import cors from 'cors';
import express from 'express';

const portValue = process.env.PORT;

if (!portValue) {
  throw new Error('PORT is required.');
}

const port = Number(portValue);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ data: { status: 'ok' } });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
