#!/usr/bin/env node

/**
 * Test suite for LeetCode Two Sum challenge
 * This script validates that the solution works correctly
 */

const { twoSum, twoSumBruteForce, arraysEqual } = require('./solution.js');

// Colors for output
const colors = {
    red: '\033[31m',
    green: '\033[32m',
    yellow: '\033[33m',
    reset: '\033[0m'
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

// Test cases
const testCases = [
    {
        name: "Example 1 - Basic case",
        nums: [2, 7, 11, 15],
        target: 9,
        expected: [0, 1]
    },
    {
        name: "Example 2 - Different indices",
        nums: [3, 2, 4],
        target: 6,
        expected: [1, 2]
    },
    {
        name: "Example 3 - Same numbers",
        nums: [3, 3],
        target: 6,
        expected: [0, 1]
    },
    {
        name: "Negative numbers",
        nums: [-1, -2, -3, -4, -5],
        target: -8,
        expected: [2, 4]
    },
    {
        name: "Zero target",
        nums: [0, 4, 3, 0],
        target: 0,
        expected: [0, 3]
    },
    {
        name: "Large numbers",
        nums: [1000000000, 2000000000, 3000000000],
        target: 5000000000,
        expected: [1, 2]
    },
    {
        name: "Single digit array",
        nums: [1, 2],
        target: 3,
        expected: [0, 1]
    },
    {
        name: "Negative target",
        nums: [1, 2, 3, 4, 5],
        target: -3,
        expected: []
    },
    {
        name: "Mixed positive and negative",
        nums: [-1, 0, 1, 2, -1, -4],
        target: 0,
        expected: [1, 2]
    },
    {
        name: "Edge case - minimum array",
        nums: [1, 1],
        target: 2,
        expected: [0, 1]
    }
];

// Test functions
function testTwoSumFunction() {
    for (const testCase of testCases) {
        const result = twoSum(testCase.nums, testCase.target);
        if (!arraysEqual(result, testCase.expected)) {
            return false;
        }
    }
    return true;
}

function testTwoSumBruteForceFunction() {
    for (const testCase of testCases) {
        const result = twoSumBruteForce(testCase.nums, testCase.target);
        if (!arraysEqual(result, testCase.expected)) {
            return false;
        }
    }
    return true;
}

function testArraysEqualFunction() {
    // Test arraysEqual function
    const testCases = [
        { arr1: [1, 2], arr2: [2, 1], expected: true },
        { arr1: [1, 2], arr2: [1, 2], expected: true },
        { arr1: [1, 2], arr2: [1, 3], expected: false },
        { arr1: [1, 2, 3], arr2: [3, 1, 2], expected: true },
        { arr1: [], arr2: [], expected: true },
        { arr1: [1], arr2: [1], expected: true }
    ];
    
    for (const testCase of testCases) {
        if (arraysEqual(testCase.arr1, testCase.arr2) !== testCase.expected) {
            return false;
        }
    }
    return true;
}

function testPerformance() {
    // Test with larger array to ensure O(n) performance
    const largeArray = Array.from({ length: 1000 }, (_, i) => i);
    const target = 1999; // Should find indices 999 and 1000
    
    const start = Date.now();
    const result = twoSum(largeArray, target);
    const end = Date.now();
    
    // Should complete in reasonable time (less than 100ms)
    const timeTaken = end - start;
    return timeTaken < 100 && arraysEqual(result, [999, 1000]);
}

function testEdgeCases() {
    // Test edge cases
    const edgeCases = [
        { nums: [1, 1], target: 2, expected: [0, 1] },
        { nums: [1, 2, 3], target: 5, expected: [1, 2] },
        { nums: [0, 0], target: 0, expected: [0, 1] }
    ];
    
    for (const edgeCase of edgeCases) {
        const result = twoSum(edgeCase.nums, edgeCase.target);
        if (!arraysEqual(result, edgeCase.expected)) {
            return false;
        }
    }
    return true;
}

function testReturnType() {
    // Test that function returns array
    const result = twoSum([1, 2, 3], 5);
    return Array.isArray(result);
}

function testEmptyArray() {
    // Test with empty array (should return empty array)
    const result = twoSum([], 5);
    return arraysEqual(result, []);
}

function testNoSolution() {
    // Test with no valid solution (should return empty array)
    const result = twoSum([1, 2, 3], 10);
    return arraysEqual(result, []);
}

function testDuplicateValues() {
    // Test with duplicate values
    const result = twoSum([3, 3, 3], 6);
    return arraysEqual(result, [0, 1]) || arraysEqual(result, [0, 2]) || arraysEqual(result, [1, 2]);
}

function testNegativeTarget() {
    // Test with negative target
    const result = twoSum([-1, -2, -3], -5);
    return arraysEqual(result, [1, 2]);
}

console.log('Starting LeetCode Two Sum tests...');
console.log('==================================');

// Run all tests
runTest('Two Sum function works correctly', testTwoSumFunction);
runTest('Two Sum brute force function works correctly', testTwoSumBruteForceFunction);
runTest('Arrays equal function works correctly', testArraysEqualFunction);
runTest('Performance test (large array)', testPerformance);
runTest('Edge cases handled correctly', testEdgeCases);
runTest('Returns correct data type (array)', testReturnType);
runTest('Handles empty array', testEmptyArray);
runTest('Handles no solution case', testNoSolution);
runTest('Handles duplicate values', testDuplicateValues);
runTest('Handles negative target', testNegativeTarget);

console.log('==================================');
console.log('Test Results:');
console.log(`Tests Passed: ${testsPassed}`);
console.log(`Tests Failed: ${testsFailed}`);

if (testsFailed === 0) {
    console.log(`${colors.green}All tests passed! The Two Sum solution is working correctly.${colors.reset}`);
    process.exit(0);
} else {
    console.log(`${colors.red}Some tests failed. Please fix the issues in the solution.${colors.reset}`);
    process.exit(1);
}
