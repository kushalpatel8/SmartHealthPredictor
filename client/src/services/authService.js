const API_URL = 'https://smart-health-predictor-jz6k.vercel.app/api/auth';

export const authService = {
    login: async (email, password) => {
        // Placeholder for real fetch
        return { token: 'fake-jwt-token', user: { id: 1, email } };
    },
    
    register: async (userData) => {
        // Placeholder
        return { success: true };
    },

    logout: () => {
        localStorage.removeItem('token');
    }
};
