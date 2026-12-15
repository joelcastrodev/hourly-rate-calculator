#!/usr/bin/env node

/**
 * Hourly Rate Calculator
 * Helps freelancers calculate their real hourly rate based on expenses and goals.
 */

const fs = require('fs');
const path = require('path');

// Pure function: Validates input data
function validateInput(data) {
    const requiredFields = [
        'target_annual_income',
        'annual_expenses',
        'tax_rate_percent',
        'billable_hours_per_year'
    ];
    
    const missingFields = requiredFields.filter(field => !(field in data));
    
    if (missingFields.length > 0) {
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }
    
    if (data.billable_hours_per_year <= 0) {
        throw new Error('billable_hours_per_year must be greater than zero');
    }
    
    return true;
}

// Pure function: Calculates gross target (before taxes)
function calculateGrossTarget(netTarget, taxRatePercent) {
    const taxMultiplier = 1 + (taxRatePercent / 100);
    return netTarget * taxMultiplier;
}

// Pure function: Calculates total annual cost
function calculateTotalCost(grossTarget, expenses) {
    return grossTarget + expenses;
}

// Pure function: Calculates hourly rate
function calculateHourlyRate(totalCost, billableHours) {
    return Math.ceil(totalCost / billableHours);
}

// Main calculation function
function calculate(inputData) {
    validateInput(inputData);
    
    const grossTarget = calculateGrossTarget(
        inputData.target_annual_income,
        inputData.tax_rate_percent
    );
    
    const totalCost = calculateTotalCost(grossTarget, inputData.annual_expenses);
    
    const minimumRate = calculateHourlyRate(totalCost, inputData.billable_hours_per_year);
    
    // Recommended rate includes 20% profit margin for business growth
    const recommendedRate = Math.ceil(minimumRate * 1.2);
    
    return {
        target_annual_income: inputData.target_annual_income,
        annual_expenses: inputData.annual_expenses,
        tax_rate_percent: inputData.tax_rate_percent,
        billable_hours_per_year: inputData.billable_hours_per_year,
        minimum_hourly_rate: minimumRate,
        recommended_hourly_rate: recommendedRate,
        currency: inputData.currency || 'USD',
        status: 'success'
    };
}

// Export functions for testing
module.exports = { calculate, validateInput };

// CLI execution - ONLY runs when executed directly (not when imported)
if (require.main === module) {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.error(JSON.stringify({
            status: 'error',
            message: 'Usage: node calculator.js <input-file.json>'
        }, null, 2));
        process.exit(1);
    }
    
    const inputPath = path.resolve(args[0]);
    
    if (!fs.existsSync(inputPath)) {
        console.error(JSON.stringify({
            status: 'error',
            message: `File not found: ${inputPath}`
        }, null, 2));
        process.exit(1);
    }
    
    try {
        const fileContent = fs.readFileSync(inputPath, 'utf8');
        const inputData = JSON.parse(fileContent);
        const result = calculate(inputData);
        
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error(JSON.stringify({
            status: 'error',
            message: error.message
        }, null, 2));
        process.exit(1);
    }
}