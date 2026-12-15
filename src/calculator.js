const fs = require('fs');
const path = require('path');

// 1. Read the file we just created
const inputPath = path.resolve(process.argv[2] || 'data/sample-input.json');
const fileContent = fs.readFileSync(inputPath, 'utf8');
const data = JSON.parse(fileContent);

// 2. Do the math (Gross target = income + taxes)
const grossTarget = data.target_annual_income * (1 + (data.tax_rate_percent / 100));

// 3. Total cost = gross target + expenses
const totalCost = grossTarget + data.annual_expenses;

// 4. Hourly rate = total cost / hours worked
const minimumRate = Math.ceil(totalCost / data.billable_hours_per_year);
const recommendedRate = Math.ceil(minimumRate * 1.2); // 20% profit margin

// 5. Print the result in clean JSON
const result = {
  target_annual_income: data.target_annual_income,
  annual_expenses: data.annual_expenses,
  tax_rate_percent: data.tax_rate_percent,
  billable_hours_per_year: data.billable_hours_per_year,
  minimum_hourly_rate: minimumRate,
  recommended_hourly_rate: recommendedRate,
  currency: data.currency || 'USD',
  status: 'success'
};

console.log(JSON.stringify(result, null, 2));
