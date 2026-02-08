
import { apiClient } from './apiClient';

interface SubscriptionData {
    name: string;
    email: string;
    phone: string;
    location: string;
    preference: string;
}

export const subscriptionService = {
    subscribe: async (data: SubscriptionData) => {
        const response = await apiClient.post<{ success: boolean; data: any; message: string }>('/subscription/subscribe', data);
        return response.data;
    },
};
