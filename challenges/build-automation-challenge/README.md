# Build Automation Challenge

## Overview
This challenge tests your ability to debug and fix a broken Python build automation script. The script is supposed to build a Python package, run tests, and create distribution artifacts, but it has several bugs that prevent it from working correctly.

## Challenge Description
You are given a build automation script (`build.py`) that should:
1. Check and install required dependencies
2. Clean previous build artifacts
3. Run the test suite
4. Build a Python package (source distribution and wheel)
5. Create build information
6. Handle errors gracefully
7. Log all build steps

## Files Provided
- `build.py` - The broken build script you need to fix
- `src/myproject/` - Sample Python package source code
- `tests/` - Test files for the package
- `test.py` - Test suite to validate your solution
- `Dockerfile` - Container setup for consistent environment

## Your Task
1. **Identify the bugs** in `build.py`
2. **Fix the bugs** to make the script work correctly
3. **Run the test suite** to verify your solution
4. **Ensure all tests pass**

## Running the Challenge

### Option 1: Using Docker (Recommended)
```bash
# Build the container
docker build -t build-automation-challenge .

# Run the container
docker run -it build-automation-challenge

# Inside the container, run the test
python test.py
```

### Option 2: Local Environment
```bash
# Make scripts executable
chmod +x build.py test.py

# Run the test
python test.py
```

## Test Suite
The `test.py` script will run 10 tests to validate your solution:
- Script syntax and execution
- Build directory creation
- Build artifact generation
- Build info file validation
- Test execution
- Log file creation
- Error handling

## Success Criteria
- All 10 tests must pass
- The script should handle edge cases gracefully
- Build artifacts should be created correctly
- Log file should contain appropriate messages

## Expected Output
When working correctly, the script should output:
```
Build completed successfully!
Build artifacts created in dist/
```

And the test suite should show:
```
All tests passed! The build script is working correctly.
```

## Difficulty Level
**Advanced** - Requires understanding of Python, build systems, testing, and automation.

## Time Limit
**60 minutes** - This challenge should be completable within 60 minutes for an experienced developer.

## Skills Tested
- Python programming
- Build automation
- Package management
- Testing frameworks
- Error handling
- Debugging skills
- Understanding of Python packaging
- Problem-solving approach

## Build Artifacts
The script should create:
- `dist/myproject-1.0.0.tar.gz` - Source distribution
- `dist/myproject-1.0.0-py3-none-any.whl` - Wheel distribution
- `dist/build_info.json` - Build information
- `build.log` - Build log file
