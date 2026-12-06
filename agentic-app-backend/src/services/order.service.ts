import { MOCK_CUSTOMERS } from "../data/customers.data.ts";
import { MOCK_ORDERS } from "../data/orders.data.ts";
import { CustomerService } from "./customer.service.ts";

export class OrderService {
    static async getOrderById(id: string): Promise<typeof MOCK_ORDERS[number] | null> {
        return MOCK_ORDERS.find((order) => order._id === id) || null;
    }

    static async getLatestOrders(limit?: number): Promise<typeof MOCK_ORDERS[number][]> {

        const sortedOrders = MOCK_ORDERS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        if(limit && limit > 0 ) {
            return sortedOrders.slice(0, limit);
        }
        return sortedOrders;
    }
    
    static async getLatestOrdersWithCustomerDetails(limit?: number) {
        const sortedCustomers = MOCK_CUSTOMERS.sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime());
        const sortedOrders = MOCK_ORDERS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return sortedOrders.map((order) => {
            const customer = sortedCustomers.find((customer) => customer._id === order.customer);
            return {
                ...order,
                customer: customer?.name || 'Unknown'
            };
        });
    }
}