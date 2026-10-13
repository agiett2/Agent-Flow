import express from 'express';
import { OrdersController } from '../controllers/orders.controller.ts';

const router = express.Router();

router.get("/", OrdersController.getAllOrders);
router.get("/:id", OrdersController.getOrderById);

export default router;