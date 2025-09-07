#!/usr/bin/env node

// Test suite for data processing challenge
// This script validates that the data processing script works correctly

const fs = require('fs');
const path = require('path');

// Colors for output
const colors = {
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    reset: '\x1b[0m'
};

// Test counter
let testsPassed = 0;
let testsFailed = 0;

// Function to run a test
function runTest(testName, testFunction) {
    process.stdout.write(`Testing ${testName}... `);
    
    try {
        if (testFunction()) {
            console.log(`${colors.green}PASS${colors.reset}`);
            testsPassed++;
        } else {
            console.log(`${colors.red}FAIL${colors.reset}`);
            testsFailed++;
        }
    } catch (error) {
        console.log(`${colors.red}FAIL${colors.reset}`);
        testsFailed++;
    }
}

// Test functions
function checkFileExists(filePath) {
    return fs.existsSync(filePath);
}

function checkFileContent(filePath, expectedContent) {
    if (!fs.existsSync(filePath)) return false;
    const content = fs.readFileSync(filePath, 'utf8');
    return content.includes(expectedContent);
}

function checkJSONFile(filePath) {
    if (!fs.existsSync(filePath)) return false;
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        JSON.parse(content);
        return true;
    } catch (error) {
        return false;
    }
}

function checkSummaryData() {
    const summaryPath = './processed_data/summary.json';
    if (!fs.existsSync(summaryPath)) return false;
    
    const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
    
    // Check required fields
    const requiredFields = ['totalRecords', 'totalSales', 'averageSales', 'topProduct', 'productCounts'];
    for (const field of requiredFields) {
        if (!(field in summary)) return false;
    }
    
    // Check data types and values
    if (typeof summary.totalRecords !== 'number') return false;
    if (typeof summary.totalSales !== 'number') return false;
    if (typeof summary.averageSales !== 'number') return false;
    if (typeof summary.topProduct !== 'string') return false;
    if (typeof summary.productCounts !== 'object') return false;
    
    // Check reasonable values
    if (summary.totalRecords <= 0) return false;
    if (summary.totalSales <= 0) return false;
    if (summary.averageSales <= 0) return false;
    if (summary.topProduct === '') return false;
    
    return true;
}

function checkLogFile() {
    const logPath = './process.log';
    if (!fs.existsSync(logPath)) return false;
    
    const logContent = fs.readFileSync(logPath, 'utf8');
    const requiredMessages = [
        'Starting data processing',
        'Processed',
        'Data processing completed successfully'
    ];
    
    for (const message of requiredMessages) {
        if (!logContent.includes(message)) return false;
    }
    
    return true;
}

console.log('Starting data processing tests...');
console.log('==================================');

// Clean up from previous runs
if (fs.existsSync('./processed_data')) {
    fs.rmSync('./processed_data', { recursive: true });
}
if (fs.existsSync('./process.log')) {
    fs.unlinkSync('./process.log');
}

// Test 1: Script exists and is executable
runTest('Script exists and is executable', () => checkFileExists('./process_data.js'));

// Test 2: Script runs without syntax errors
runTest('Script has no syntax errors', () => {
    try {
        require('./process_data.js');
        return true;
    } catch (error) {
        return false;
    }
});

// Test 3: Script runs successfully
runTest('Script runs without errors', () => {
    try {
        require('./process_data.js');
        return true;
    } catch (error) {
        return false;
    }
});

// Test 4: Output directory is created
runTest('Output directory is created', () => checkFileExists('./processed_data'));

// Test 5: Summary file is created
runTest('Summary file is created', () => checkFileExists('./processed_data/summary.json'));

// Test 6: Summary file is valid JSON
runTest('Summary file is valid JSON', () => checkJSONFile('./processed_data/summary.json'));

// Test 7: Summary data is correct
runTest('Summary data is correct', () => checkSummaryData());

// Test 8: Log file is created
runTest('Log file is created', () => checkFileExists('./process.log'));

// Test 9: Log contains expected messages
runTest('Log contains expected messages', () => checkLogFile());

// Test 10: Script handles missing input file
runTest('Script handles missing input file', () => {
    // Rename input file temporarily
    if (fs.existsSync('./test_data/sales_data.csv')) {
        fs.renameSync('./test_data/sales_data.csv', './test_data/sales_data.csv.bak');
    }
    
    try {
        require('./process_data.js');
        return false; // Should have failed
    } catch (error) {
        return true; // Expected to fail
    } finally {
        // Restore input file
        if (fs.existsSync('./test_data/sales_data.csv.bak')) {
            fs.renameSync('./test_data/sales_data.csv.bak', './test_data/sales_data.csv');
        }
    }
});

console.log('==================================');
console.log('Test Results:');
console.log(`Tests Passed: ${testsPassed}`);
console.log(`Tests Failed: ${testsFailed}`);

if (testsFailed === 0) {
    console.log(`${colors.green}All tests passed! The data processing script is working correctly.${colors.reset}`);
    process.exit(0);
} else {
    console.log(`${colors.red}Some tests failed. Please fix the issues in the data processing script.${colors.reset}`);
    process.exit(1);
}
