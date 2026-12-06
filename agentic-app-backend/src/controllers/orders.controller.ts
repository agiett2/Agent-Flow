
import type { Request, Response } from "express";
import { OrderService } from "../services/order.service.ts";
export class OrdersController {
    static async getAllOrders(req: Request, res: Response) {
        try {
            const limit = req.query ? Number(req.query) : undefined;
            const orders = await OrderService.getLatestOrders(limit);
            res.json(orders);
        } catch (error) {
            console.error('Error fetching orders:', error);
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

        } catch (error) {
            console.error('Error fetching order:', error);
            res.status(500).json({ error: 'Unable to fetch order' });
        }
    }
}