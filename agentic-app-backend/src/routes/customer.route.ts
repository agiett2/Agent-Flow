import express from 'express';
import { CustomerController } from '../controllers/customerc.controller.ts';

const router = express.Router();

router.get("/", CustomerController.getCustomers);
router.get("/:id", CustomerController.getCustomerById);

export default router;