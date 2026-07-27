import express from 'express';
import cors from 'cors';
import chatRouter from './src/chatRouter.js';

// Created Express app
const app = express();

// Enable CORS for all origins
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());


// Sample Route
app.get('/', (req, res) => {
    res.send('Chat app Backend is running');
});

app.use('/api', chatRouter);

// Start server

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})