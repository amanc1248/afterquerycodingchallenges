# LeetCode Challenge: Two Sum

## Overview
This challenge tests your ability to debug and fix a broken JavaScript algorithm solution. The solution is supposed to solve the classic "Two Sum" problem efficiently, but it has several bugs that prevent it from working correctly.

## Problem Statement
Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.

## Examples

### Example 1:
```
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
```

### Example 2:
```
Input: nums = [3,2,4], target = 6
Output: [1,2]
```

### Example 3:
```
Input: nums = [3,3], target = 6
Output: [0,1]
```

## Constraints
- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Only one valid answer exists.

## Files Provided
- `solution.js` - The broken solution you need to fix
- `test.js` - Test suite to validate your solution
- `Dockerfile` - Container setup for consistent environment

## Your Task
1. **Identify the bugs** in `solution.js`
2. **Fix the bugs** to make the solution work correctly
3. **Run the test suite** to verify your solution
4. **Ensure all tests pass**

## Running the Challenge

### Option 1: Using Docker (Recommended)
```bash
# Build the container
docker build -t leetcode-challenge .

# Run the container
docker run -it leetcode-challenge

# Inside the container, run the test
node test.js
```

### Option 2: Local Environment
```bash
# Make scripts executable
chmod +x solution.js test.js

# Run the test
node test.js
```

## Test Suite
The `test.js` script will run 10 comprehensive tests:
- Basic functionality tests
- Edge case handling
- Performance testing
- Data type validation
- Error handling
- Algorithm correctness

## Success Criteria
- All 10 tests must pass
- Solution should handle edge cases gracefully
- Algorithm should be efficient (O(n) time complexity)
- Code should be clean and readable

## Expected Output
When working correctly, the solution should output:
```
Running Two Sum tests...

Example 1:
  Input: nums = [2,7,11,15], target = 9
  Expected: [0,1]
  Got: [0,1]
  Result: PASS

Test Results: 6 passed, 0 failed
```

And the test suite should show:
```
All tests passed! The Two Sum solution is working correctly.
```

## Difficulty Level
**Medium** - Requires understanding of algorithms, data structures, and JavaScript.

## Time Limit
**30 minutes** - This challenge should be completable within 30 minutes for an experienced developer.

## Skills Tested
- JavaScript programming
- Algorithm design and analysis
- Data structures (Hash Map/Set)
- Time complexity optimization
- Edge case handling
- Debugging skills
- Problem-solving approach

## Algorithm Hints
- Consider using a Hash Map for O(1) lookups
- Think about the complement of each number
- Remember that you can't use the same element twice
- Consider the time complexity trade-offs

## Common Bugs to Look For
- Off-by-one errors in loops
- Incorrect map operations
- Missing edge cases
- Wrong return values
- Logic errors in complement calculation
