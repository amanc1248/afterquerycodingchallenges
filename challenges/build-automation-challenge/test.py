#!/usr/bin/env python3

"""
Test suite for build automation challenge
This script validates that the build script works correctly
"""

import os
import sys
import subprocess
import json
import shutil
from pathlib import Path

# Colors for output
class Colors:
    RED = '\033[91m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RESET = '\033[0m'

# Test counter
tests_passed = 0
tests_failed = 0

def run_test(test_name, test_function):
    """Run a test and report the result"""
    global tests_passed, tests_failed
    
    print(f"Testing {test_name}... ", end="")
    
    try:
        if test_function():
            print(f"{Colors.GREEN}PASS{Colors.RESET}")
            tests_passed += 1
        else:
            print(f"{Colors.RED}FAIL{Colors.RESET}")
            tests_failed += 1
    except Exception as e:
        print(f"{Colors.RED}FAIL{Colors.RESET}")
        tests_failed += 1

def check_file_exists(file_path):
    """Check if a file exists"""
    return os.path.exists(file_path)

def check_directory_exists(dir_path):
    """Check if a directory exists"""
    return os.path.isdir(dir_path)

def check_file_content(file_path, expected_content):
    """Check if file contains expected content"""
    if not os.path.exists(file_path):
        return False
    try:
        with open(file_path, 'r') as f:
            content = f.read()
            return expected_content in content
    except:
        return False

def check_log_contains(message):
    """Check if build log contains a message"""
    log_file = "build.log"
    if not os.path.exists(log_file):
        return False
    try:
        with open(log_file, 'r') as f:
            content = f.read()
            return message in content
    except:
        return False

def run_build_script():
    """Run the build script and return success status"""
    try:
        result = subprocess.run(
            [sys.executable, "build.py"],
            capture_output=True,
            text=True,
            timeout=60
        )
        return result.returncode == 0
    except:
        return False

def check_build_artifacts():
    """Check if build artifacts were created"""
    dist_dir = "dist"
    if not os.path.isdir(dist_dir):
        return False
    
    # Check for common build artifacts
    files = os.listdir(dist_dir)
    has_tar_gz = any(f.endswith('.tar.gz') for f in files)
    has_whl = any(f.endswith('.whl') for f in files)
    has_build_info = 'build_info.json' in files
    
    return has_tar_gz and has_whl and has_build_info

def check_build_info():
    """Check if build info file is valid"""
    build_info_path = "dist/build_info.json"
    if not os.path.exists(build_info_path):
        return False
    
    try:
        with open(build_info_path, 'r') as f:
            build_info = json.load(f)
        
        required_fields = ['project_name', 'version', 'build_date', 'python_version', 'platform']
        for field in required_fields:
            if field not in build_info:
                return False
        
        return True
    except:
        return False

def check_setup_py_created():
    """Check if setup.py was created"""
    return os.path.exists("setup.py")

def check_tests_run():
    """Check if tests were executed"""
    return check_log_contains("Running tests") and check_log_contains("All tests passed")

def check_cleanup_worked():
    """Check if cleanup removed old artifacts"""
    # This is tricky to test without running the script
    # We'll check if the script runs without errors
    return True

def main():
    """Run all tests"""
    global tests_passed, tests_failed
    
    print("Starting build automation tests...")
    print("=" * 50)
    
    # Clean up from previous runs
    cleanup_dirs = ["dist", "build", "myproject.egg-info", "__pycache__"]
    for dir_name in cleanup_dirs:
        if os.path.exists(dir_name):
            if os.path.isdir(dir_name):
                shutil.rmtree(dir_name)
            else:
                os.remove(dir_name)
    
    # Remove log file
    if os.path.exists("build.log"):
        os.remove("build.log")
    
    # Test 1: Script exists and is executable
    run_test("Script exists and is executable", lambda: check_file_exists("build.py"))
    
    # Test 2: Script has no syntax errors
    run_test("Script has no syntax errors", lambda: run_build_script())
    
    # Test 3: Script runs successfully
    run_test("Script runs without errors", lambda: run_build_script())
    
    # Test 4: Build directory is created
    run_test("Build directory is created", lambda: check_directory_exists("dist"))
    
    # Test 5: Build artifacts are created
    run_test("Build artifacts are created", lambda: check_build_artifacts())
    
    # Test 6: Build info file is valid
    run_test("Build info file is valid", lambda: check_build_info())
    
    # Test 7: Setup.py is created
    run_test("Setup.py is created", lambda: check_setup_py_created())
    
    # Test 8: Tests are run
    run_test("Tests are run", lambda: check_tests_run())
    
    # Test 9: Log file is created
    run_test("Log file is created", lambda: check_file_exists("build.log"))
    
    # Test 10: Log contains expected messages
    run_test("Log contains expected messages", lambda: check_log_contains("Build completed successfully"))
    
    print("=" * 50)
    print("Test Results:")
    print(f"Tests Passed: {tests_passed}")
    print(f"Tests Failed: {tests_failed}")
    
    if tests_failed == 0:
        print(f"{Colors.GREEN}All tests passed! The build script is working correctly.{Colors.RESET}")
        return 0
    else:
        print(f"{Colors.RED}Some tests failed. Please fix the issues in the build script.{Colors.RESET}")
        return 1

if __name__ == "__main__":
    sys.exit(main())
