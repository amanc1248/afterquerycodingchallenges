#!/usr/bin/env node

// Data Processing Script - Fix the bugs!
// This script should process CSV data and generate a summary report
// with proper error handling and data validation

const fs = require('fs');
const path = require('path');

// Configuration
const INPUT_FILE = './test_data/sales_data.csv';
const OUTPUT_FILE = './processed_data/summary.json';
const LOG_FILE = './process.log';

// Log function
function logMessage(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp}: ${message}\n`;
    fs.appendFileSync(LOG_FILE, logEntry);
}

// Main processing function
function processData() {
    logMessage('Starting data processing');
    
    // Check if input file exists
    if (!fs.existsSync(INPUT_FILE)) {
        console.error(`Error: Input file ${INPUT_FILE} does not exist`);
        process.exit(1);
    }
    
    try {
        // Read CSV data
        const csvData = fs.readFileSync(INPUT_FILE, 'utf8');
        const lines = csvData.trim().split('\n');
        
        // Parse CSV data
        const headers = lines[0].split(',');
        const data = lines.slice(1).map(line => {
            const values = line.split(',');
            const record = {};
            headers.forEach((header, index) => {
                record[header.trim()] = values[index].trim();
            });
            return record;
        });
        
        logMessage(`Processed ${data.length} records`);
        
        // Calculate summary statistics
        const summary = {
            totalRecords: data.length,
            totalSales: 0,
            averageSales: 0,
            topProduct: null,
            productCounts: {}
        };
        
        // Process each record
        data.forEach(record => {
            const sales = parseFloat(record.sales);
            if (!isNaN(sales)) {
                summary.totalSales += sales;
                
                // Count products
                const product = record.product;
                summary.productCounts[product] = (summary.productCounts[product] || 0) + 1;
            }
        });
        
        // Calculate average
        summary.averageSales = summary.totalSales / data.length;
        
        // Find top product
        let maxCount = 0;
        for (const [product, count] of Object.entries(summary.productCounts)) {
            if (count > maxCount) {
                maxCount = count;
                summary.topProduct = product;
            }
        }
        
        // Create output directory if it doesn't exist
        const outputDir = path.dirname(OUTPUT_FILE);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        
        // Write summary to file
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(summary, null, 2));
        
        logMessage('Data processing completed successfully');
        console.log('Data processing completed! Summary saved to', OUTPUT_FILE);
        
    } catch (error) {
        logMessage(`Error: ${error.message}`);
        console.error('Error processing data:', error.message);
        process.exit(1);
    }
}

// Run processing
processData();