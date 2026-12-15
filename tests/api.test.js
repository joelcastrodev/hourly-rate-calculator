// tests/api.test.js
const request = require('supertest');
const app = require('../server.js');

describe('Hourly Rate Calculator API', () => {
    
    // Test 1: Health Check
    describe('GET /api/v1/health', () => {
        it('should return 200 and status ok', async () => {
            const response = await request(app).get('/api/v1/health');
            
            expect(response.statusCode).toBe(200);
            expect(response.body.status).toBe('ok');
            expect(response.body.service).toBe('hourly-rate-calculator');
        });
    });

    // Test 2: Successful Calculation
    describe('POST /api/v1/calculate', () => {
        it('should calculate rates correctly and return 201', async () => {
            const payload = {
                target_annual_income: 60000000,
                annual_expenses: 12000000,
                tax_rate_percent: 15,
                billable_hours_per_year: 1200,
                currency: 'COP'
            };

            const response = await request(app)
                .post('/api/v1/calculate')
                .send(payload)
                .set('Content-Type', 'application/json');

            expect(response.statusCode).toBe(201);
            expect(response.body.status).toBe('success');
            expect(response.body.minimum_hourly_rate).toBe(67500);
            expect(response.body.recommended_hourly_rate).toBe(81000);
        });

        // Test 3: Validation Error
        it('should return 400 if required fields are missing', async () => {
            const payload = {
                target_annual_income: -5000 // Invalid: must be positive
            };

            const response = await request(app)
                .post('/api/v1/calculate')
                .send(payload)
                .set('Content-Type', 'application/json');

            expect(response.statusCode).toBe(400);
            expect(response.body.status).toBe('error');
            expect(response.body.message).toBe('Validation failed');
        });
    });
});