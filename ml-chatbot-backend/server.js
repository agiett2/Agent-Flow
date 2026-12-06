import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import chatRouter from './src/chatRouter.js';

const app = express();

const allowedOrigins = (
    process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173,http://localhost:4200'
)
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

if (allowedOrigins.includes('*')) {
    throw new Error('ALLOWED_ORIGINS must list explicit origins; "*" is not allowed');
}

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }
        callback(new Error('Origin is not allowed by CORS'));
    },
}));

app.use(express.json({ limit: '16kb' }));

app.get('/', (_req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.PAID_API_RATE_LIMIT ?? 30),
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' },
}), chatRouter);

app.use((err, _req, res, _next) => {
    if (err.message === 'Origin is not allowed by CORS') {
        return res.status(403).json({ error: 'Origin is not allowed' });
    }

    console.error('Unhandled server error');
    return res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});