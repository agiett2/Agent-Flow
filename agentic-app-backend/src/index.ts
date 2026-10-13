import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat.routes.ts';
import customerRoutes from './routes/customer.route.ts';
import orderRoutes from './routes/order.routes.ts';
import weatherRoutes from './routes/weather.route.ts';
// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());


// Simple Routes

app.get('/', (req, res) => {
    res.send('Hello, Agentic App Backend');
})


app.use('/api/chat', chatRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/weather', weatherRoutes);


const PORT: number = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})