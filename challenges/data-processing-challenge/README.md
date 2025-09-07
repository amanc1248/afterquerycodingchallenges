# Data Processing Challenge

## Overview
This challenge tests your ability to debug and fix a broken JavaScript data processing script. The script is supposed to process CSV data and generate a summary report, but it has several bugs that prevent it from working correctly.

## Challenge Description
You are given a data processing script (`process_data.js`) that should:
1. Read CSV data from `test_data/sales_data.csv`
2. Parse and validate the data
3. Calculate summary statistics (total sales, average, top product, etc.)
4. Generate a JSON summary report
5. Handle errors gracefully
6. Log the processing steps

## Files Provided
- `process_data.js` - The broken script you need to fix
- `test_data/sales_data.csv` - Sample sales data to process
- `test.js` - Test suite to validate your solution
- `Dockerfile` - Container setup for consistent environment

## Your Task
1. **Identify the bugs** in `process_data.js`
2. **Fix the bugs** to make the script work correctly
3. **Run the test suite** to verify your solution
4. **Ensure all tests pass**

## Running the Challenge

### Option 1: Using Docker (Recommended)
```bash
# Build the container
docker build -t data-processing-challenge .

# Run the container
docker run -it data-processing-challenge

# Inside the container, run the test
node test.js
```

### Option 2: Local Environment
```bash
# Make scripts executable
chmod +x process_data.js test.js

# Run the test
node test.js
```

## Test Suite
The `test.js` script will run 10 tests to validate your solution:
- Script syntax and execution
- File processing functionality
- Data validation and calculation
- Output file creation
- Error handling
- Log file creation

## Success Criteria
- All 10 tests must pass
- The script should handle edge cases gracefully
- Data should be processed and summarized correctly
- Log file should contain appropriate messages

## Expected Output
When working correctly, the script should output:
```
Data processing completed! Summary saved to ./processed_data/summary.json
```

And the test suite should show:
```
All tests passed! The data processing script is working correctly.
```

## Difficulty Level
**Intermediate** - Requires understanding of JavaScript, file I/O, data processing, and error handling.

## Time Limit
**45 minutes** - This challenge should be completable within 45 minutes for an experienced developer.

## Skills Tested
- JavaScript programming
- File system operations
- Data processing and validation
- Error handling
- Debugging skills
- Understanding of CSV parsing
- Problem-solving approach
