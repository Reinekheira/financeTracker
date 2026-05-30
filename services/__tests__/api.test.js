import api from '../api';

describe('API Service', () => {
    it('should have the correct base URL', () => {
        expect(api.defaults.baseURL).toBe('https://67ac71475853dfff53dab929.mockapi.io/api/v1');
    });
});
