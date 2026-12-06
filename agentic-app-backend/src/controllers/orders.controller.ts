
import type { Request, Response } from "express";
import { OrderService } from "../services/order.service.ts";
export class OrdersController {
    static async getAllOrders(req: Request, res: Response) {
        try {
            const limit = req.query.limit ? Number(req.query.limit) : undefined;
            if (limit !== undefined && (!Number.isInteger(limit) || limit < 1 || limit > 100)) {
                return res.status(400).json({ error: 'Limit must be an integer from 1 to 100' });
            }

            const orders = await OrderService.getLatestOrders(limit);
            res.json(orders);
        } catch {
            console.error('Unable to fetch orders');
            res.status(500).json({ error: 'Unable to fetch orders' });
        }
    }

    static async getOrderById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const order = await OrderService.getOrderById(String(id));
            if (!order) {
                return res.status(404).json({ error: 'Order not found' });
            }
            res.json(order);

        } catch {
            console.error('Unable to fetch order');
            res.status(500).json({ error: 'Unable to fetch order' });
        }
    }
}