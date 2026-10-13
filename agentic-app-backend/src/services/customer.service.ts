import { MOCK_CUSTOMERS } from "../data/customers.data.ts";

export class CustomerService {
    static async getLatestCustomers(limit?: number): Promise<typeof MOCK_CUSTOMERS[number][]> {
        const sortedCustomers = MOCK_CUSTOMERS.sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime());
        if(limit && limit > 0 ) {
            return sortedCustomers.slice(0, limit);
        }
        else {
            return sortedCustomers;
        }
        
    }

    static async getCustomerById(id: string): Promise<typeof MOCK_CUSTOMERS[number] | null> {
        const sortedCustomers = MOCK_CUSTOMERS.sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime());
        return sortedCustomers.find((customer) => customer._id === id) || null;
    }
}