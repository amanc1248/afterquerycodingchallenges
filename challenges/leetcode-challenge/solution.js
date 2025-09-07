#!/usr/bin/env node

/**
 * LeetCode Challenge: Two Sum - Fix the bugs!
 * 
 * Problem Statement:
 * Given an array of integers nums and an integer target, return indices of the two numbers
 * such that they add up to target. You may assume that each input would have exactly one
 * solution, and you may not use the same element twice. You can return the answer in any order.
 * 
 * Example 1:
 * Input: nums = [2,7,11,15], target = 9
 * Output: [0,1]
 * Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
 * 
 * Example 2:
 * Input: nums = [3,2,4], target = 6
 * Output: [1,2]
 * 
 * Example 3:
 * Input: nums = [3,3], target = 6
 * Output: [0,1]
 * 
 * Constraints:
 * - 2 <= nums.length <= 10^4
 * - -10^9 <= nums[i] <= 10^9
 * - -10^9 <= target <= 10^9
 * - Only one valid answer exists.
 */

/**
 * Two Sum Solution - Fix the bugs!
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // BUG 1: Using array instead of Map (slower lookups)
    const numMap = [];
    
    // Iterate through the array
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        const complement = target - num;
        
        // BUG 2: Wrong lookup method for array
        if (numMap.indexOf(complement) !== -1) {
            return [numMap.indexOf(complement), i];
        }
        
        // BUG 3: Storing value instead of {value, index} object
        numMap.push(num);
    }
    
    // No solution found (should not happen according to problem constraints)
    return [];
}

/**
 * Alternative solution using nested loops (less efficient)
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSumBruteForce(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}

/**
 * Test the solution
 */
function runTests() {
    const testCases = [
        {
            name: "Example 1",
            nums: [2, 7, 11, 15],
            target: 9,
            expected: [0, 1]
        },
        {
            name: "Example 2", 
            nums: [3, 2, 4],
            target: 6,
            expected: [1, 2]
        },
        {
            name: "Example 3",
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
        }
    ];
    
    console.log("Running Two Sum tests...\n");
    
    let passed = 0;
    let failed = 0;
    
    for (const testCase of testCases) {
        const result = twoSum(testCase.nums, testCase.target);
        const isCorrect = arraysEqual(result, testCase.expected);
        
        console.log(`${testCase.name}:`);
        console.log(`  Input: nums = [${testCase.nums}], target = ${testCase.target}`);
        console.log(`  Expected: [${testCase.expected}]`);
        console.log(`  Got: [${result}]`);
        console.log(`  Result: ${isCorrect ? 'PASS' : 'FAIL'}\n`);
        
        if (isCorrect) {
            passed++;
        } else {
            failed++;
        }
    }
    
    console.log(`Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

/**
 * Helper function to compare arrays
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {boolean}
 */
function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    
    // Sort both arrays to handle different order
    const sorted1 = [...arr1].sort((a, b) => a - b);
    const sorted2 = [...arr2].sort((a, b) => a - b);
    
    for (let i = 0; i < sorted1.length; i++) {
        if (sorted1[i] !== sorted2[i]) return false;
    }
    
    return true;
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        twoSum,
        twoSumBruteForce,
        runTests,
        arraysEqual
    };
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}