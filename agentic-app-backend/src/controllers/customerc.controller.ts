import { MOCK_CUSTOMERS } from "../data/customers.data.ts";
import type { Request, Response } from "express";
import { CustomerService } from "../services/customer.service.ts";

export class CustomerController {
    static async getCustomers(req: Request, res: Response) {
        try {
            const limit = req.query.limit ? Number(req.query.limit) : undefined;
            const customers = await CustomerService.getLatestCustomers(limit);
            res.json(customers);
        } catch (error) {
            console.error('Error fetching customers:', error);
            res.status(500).json({ error: 'Unable to fetch customers' });
        }
    }

    static async getCustomerById(req: Request, res: Response) {
        const { id } = req.params;
        const customer = await CustomerService.getCustomerById(String(id));
        if (!customer) {
            return res.status(404).json({ error: "Customer not found" });
        }
        res.json(customer);
    }
}