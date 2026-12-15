// tests/test.js
// Native test runner for the Hourly Rate Calculator (Zero Dependencies)

const { calculate, validateInput } = require('../src/calculator.js');

let passed = 0;
let failed = 0;

function runTest(testName, fn) {
    try {
        fn();
        console.log(`✅ PASS: ${testName}`);
        passed++;
    } catch (error) {
        console.error(`❌ FAIL: ${testName}`);
        console.error(`   Error: ${error.message}`);
        failed++;
    }
}

function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error(`${message} | Expected: ${expected}, Got: ${actual}`);
    }
}

console.log('🚀 Running Hourly Rate Calculator Tests...\n');

// Test 1: Valid input calculation (Matches Gherkin Scenario 1)
runTest('Calculates correct rates for valid input', () => {
    const input = {
        target_annual_income: 60000000,
        annual_expenses: 12000000,
        tax_rate_percent: 15,
        billable_hours_per_year: 1200,
        currency: 'COP'
    };
    const result = calculate(input);
    assertEqual(result.minimum_hourly_rate, 67500, 'Minimum rate mismatch');
    assertEqual(result.recommended_hourly_rate, 81000, 'Recommended rate mismatch');
    assertEqual(result.status, 'success', 'Status should be success');
});

// Test 2: Missing required fields (Matches Gherkin Scenario 2)
runTest('Throws error when required fields are missing', () => {
    const input = { target_annual_income: 60000000 };
    let errorThrown = false;
    try {
        validateInput(input);
    } catch (error) {
        if (error.message.includes('Missing required fields')) {
            errorThrown = true;
        }
    }
    if (!errorThrown) throw new Error('Expected validation error was not thrown');
});

// Test 3: Zero billable hours protection (Matches Gherkin Scenario 3)
runTest('Throws error when billable hours are zero or less', () => {
    const input = {
        target_annual_income: 60000000,
        annual_expenses: 12000000,
        tax_rate_percent: 15,
        billable_hours_per_year: 0
    };
    let errorThrown = false;
    try {
        validateInput(input);
    } catch (error) {
        if (error.message.includes('greater than zero')) {
            errorThrown = true;
        }
    }
    if (!errorThrown) throw new Error('Expected zero-hours validation error was not thrown');
});

// Test Summary
console.log('\n📊 Test Summary:');
console.log(`Total: ${passed + failed} | Passed: ${passed} | Failed: ${failed}`);

if (failed > 0) {
    process.exit(1); // Exit with error code if any test fails
} else {
    console.log('🎉 All tests passed successfully!');
    process.exit(0);
}