const express = require('express');
const Joi = require('joi');
const { calculate } = require('./src/calculator.js');
const db = require('./src/database.js'); // Import database

const app = express();
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Swagger Configuration
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Hourly Rate Calculator API',
            version: '1.0.0',
            description: 'A professional REST API to help freelancers calculate their real hourly rate based on expenses, taxes, and billable hours.',
            contact: {
                name: 'Joel Castro',
                url: 'https://github.com/joelcastrodev'
            }
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: 'Development server'
            }
        ]
    },
    apis: ['./server.js'] // Path to the API docs
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Validation schema
const calculationSchema = Joi.object({
    target_annual_income: Joi.number().positive().required(),
    annual_expenses: Joi.number().min(0).required(),
    tax_rate_percent: Joi.number().min(0).max(100).required(),
    billable_hours_per_year: Joi.number().positive().required(),
    currency: Joi.string().length(3).default('USD')
});

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'hourly-rate-calculator',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

/**
 * @swagger
 * /api/v1/calculate:
 *   post:
 *     summary: Calculate hourly rates based on financial inputs
 *     tags: [Calculator]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - target_annual_income
 *               - annual_expenses
 *               - tax_rate_percent
 *               - billable_hours_per_year
 *             properties:
 *               target_annual_income:
 *                 type: number
 *                 example: 60000000
 *               annual_expenses:
 *                 type: number
 *                 example: 12000000
 *               tax_rate_percent:
 *                 type: number
 *                 example: 15
 *               billable_hours_per_year:
 *                 type: number
 *                 example: 1200
 *               currency:
 *                 type: string
 *                 example: "COP"
 *     responses:
 *       201:
 *         description: Calculation successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 minimum_hourly_rate:
 *                   type: number
 *                   example: 67500
 *                 recommended_hourly_rate:
 *                   type: number
 *                   example: 81000
 *       400:
 *         description: Validation error
 */

// Main calculation endpoint (Now saves to DB)
app.post('/api/v1/calculate', (req, res) => {
    try {
        const { error, value } = calculationSchema.validate(req.body);
        
        if (error) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                details: error.details.map(d => d.message)
            });
        }

        const result = calculate(value);
        
        // Save to database
        db.run(
            `INSERT INTO calculations (target_annual_income, annual_expenses, tax_rate_percent, billable_hours_per_year, minimum_hourly_rate, recommended_hourly_rate, currency) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [value.target_annual_income, value.annual_expenses, value.tax_rate_percent, value.billable_hours_per_year, result.minimum_hourly_rate, result.recommended_hourly_rate, result.currency],
            function(err) {
                if (err) {
                    console.error('Database error:', err.message);
                }
            }
        );
        
        res.status(201).json(result); // 201 Created
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// NEW: History endpoint
app.get('/api/v1/history', (req, res) => {
    db.all(`SELECT id, target_annual_income, annual_expenses, tax_rate_percent, billable_hours_per_year, minimum_hourly_rate, recommended_hourly_rate, currency, created_at FROM calculations ORDER BY created_at DESC LIMIT 10`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ status: 'error', message: err.message });
        }
        res.json({ status: 'success', count: rows.length, data: rows });
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Hourly Rate Calculator API',
        endpoints: {
            health: 'GET /api/v1/health',
            calculate: 'POST /api/v1/calculate',
            history: 'GET /api/v1/history'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/v1/health`);
    console.log(`🧮 Calculate: POST http://localhost:${PORT}/api/v1/calculate`);
    console.log(`📜 History: GET http://localhost:${PORT}/api/v1/history`);
});

module.exports = app;