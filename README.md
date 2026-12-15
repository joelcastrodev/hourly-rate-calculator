```markdown
# 💰 Hourly Rate Calculator API

A professional REST API that helps freelancers calculate their real hourly rate based on expenses, taxes, and billable hours. Built with Node.js, Express, SQLite, and fully documented with Swagger/OpenAPI.

## 🎯 Problem Solved

Most freelancers undercharge because they forget:
- Taxes and social security
- Business expenses (software, equipment)
- Non-billable hours (admin, marketing, sick days)
- Profit margin for growth

This API calculates the **minimum** and **recommended** hourly rates to stay profitable.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/joelcastrodev/hourly-rate-calculator.git
cd hourly-rate-calculator

# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests
npm test

# Run API integration tests
npm run test:api
```

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information and available endpoints |
| GET | `/api/v1/health` | Health check endpoint |
| POST | `/api/v1/calculate` | Calculate hourly rates |
| GET | `/api/v1/history` | Get calculation history |
| GET | `/api-docs` | Interactive Swagger documentation |

## 🧪 Example Request

```bash
curl -X POST http://localhost:3000/api/v1/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "target_annual_income": 60000000,
    "annual_expenses": 12000000,
    "tax_rate_percent": 15,
    "billable_hours_per_year": 1200,
    "currency": "COP"
  }'
```

## 📈 Example Response

```json
{
  "target_annual_income": 60000000,
  "annual_expenses": 12000000,
  "tax_rate_percent": 15,
  "billable_hours_per_year": 1200,
  "minimum_hourly_rate": 67500,
  "recommended_hourly_rate": 81000,
  "currency": "COP",
  "status": "success"
}
```

## 🛠️ Technologies

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Database:** SQLite (via sqlite3)
- **Validation:** Joi
- **Testing:** Jest, Supertest
- **Documentation:** Swagger/OpenAPI 3.0
- **Development:** Nodemon (hot reload)

## 🏗️ Architecture

```
hourly-rate-calculator/
├── src/
│   ├── calculator.js      # Core calculation logic (pure functions)
│   └── database.js        # SQLite database initialization
├── tests/
│   ├── test.js            # Unit tests for calculator
│   └── api.test.js        # Integration tests for API endpoints
├── data/
│   └── sample-input.json  # Sample input data
├── server.js              # Express server and API routes
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🧪 Testing

### Unit Tests
Tests the core calculation logic with pure functions:
```bash
npm test
```

### Integration Tests
Tests the API endpoints with HTTP requests:
```bash
npm run test:api
```

## 📄 License

MIT

## 👨‍💻 Author

**Joel Castro**  
Software Developer & Automation Enthusiast  
[GitHub](https://github.com/joelcastrodev)


