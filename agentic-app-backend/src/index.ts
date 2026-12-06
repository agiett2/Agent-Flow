import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import chatRoutes from './routes/chat.routes.ts';
import customerRoutes from './routes/customer.route.ts';
import orderRoutes from './routes/order.routes.ts';
import weatherRoutes from './routes/weather.route.ts';
// Create Express app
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

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
});

const paidApiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.PAID_API_RATE_LIMIT ?? 30),
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' },
});

// Middleware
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
app.use(apiLimiter);


// Simple Routes

app.get('/', (_req, res) => {
    res.json({ status: 'ok' });
});


app.use('/api/chat', paidApiLimiter, chatRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/weather', paidApiLimiter, weatherRoutes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err.message === 'Origin is not allowed by CORS') {
        res.status(403).json({ error: 'Origin is not allowed' });
        return;
    }

    console.error('Unhandled server error');
    res.status(500).json({ error: 'Internal server error' });
});


const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});