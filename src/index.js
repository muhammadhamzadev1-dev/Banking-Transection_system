import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();



app.get('/', (req, res) => {
  res.send('Welcome to the Banking System App!');
});

export default app;