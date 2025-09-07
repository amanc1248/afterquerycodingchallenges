#!/usr/bin/env python3

"""
Build Automation Script - Fix the bugs!
This script should build a Python project, run tests, and create a distribution package
with proper error handling and logging
"""

import os
import sys
import subprocess
import shutil
import json
import logging
from pathlib import Path

# Configuration
PROJECT_NAME = "myproject"
SOURCE_DIR = "src"
TEST_DIR = "tests"
DIST_DIR = "dist"
BUILD_LOG = "build.log"

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler(BUILD_LOG),
        logging.StreamHandler()
    ]
)

def log_message(message):
    """Log a message to both file and console"""
    logging.info(message)

def run_command(command, cwd=None):
    """Run a shell command and return the result"""
    try:
        result = subprocess.run(
            command,
            shell=True,
            cwd=cwd,
            capture_output=True,
            text=True,
            check=True
        )
        return result.returncode == 0, result.stdout, result.stderr
    except subprocess.CalledProcessError as e:
        return False, e.stdout, e.stderr

def check_dependencies():
    """Check if required dependencies are installed"""
    log_message("Checking dependencies...")
    
    required_packages = ['pytest', 'setuptools', 'wheel']
    missing_packages = []
    
    for package in required_packages:
        success, _, _ = run_command(f"python3 -c 'import {package}'")
        if not success:
            missing_packages.append(package)
    
    if missing_packages:
        log_message(f"Missing packages: {missing_packages}")
        log_message("Installing missing packages...")
        install_cmd = f"pip3 install {' '.join(missing_packages)}"
        success, stdout, stderr = run_command(install_cmd)
        if not success:
            log_message(f"Failed to install packages: {stderr}")
            return False
    
    log_message("All dependencies satisfied")
    return True

def clean_build():
    """Clean previous build artifacts"""
    log_message("Cleaning previous build...")
    
    dirs_to_clean = [DIST_DIR, "build", f"{PROJECT_NAME}.egg-info"]
    files_to_clean = ["*.pyc", "__pycache__"]
    
    for dir_name in dirs_to_clean:
        if os.path.exists(dir_name):
            shutil.rmtree(dir_name)
            log_message(f"Removed {dir_name}")
    
    # Clean Python cache files
    for root, dirs, files in os.walk("."):
        for dir_name in dirs:
            if dir_name == "__pycache__":
                shutil.rmtree(os.path.join(root, dir_name))
    
    log_message("Build cleaned successfully")
    return True

def run_tests():
    """Run the test suite"""
    log_message("Running tests...")
    
    if not os.path.exists(TEST_DIR):
        log_message("No tests directory found, skipping tests")
        return True
    
    # Find all test files
    test_files = []
    for root, dirs, files in os.walk(TEST_DIR):
        for file in files:
            if file.startswith("test_") and file.endswith(".py"):
                test_files.append(os.path.join(root, file))
    
    if not test_files:
        log_message("No test files found, skipping tests")
        return True
    
    # Run pytest
    test_cmd = f"python3 -m pytest {TEST_DIR} -v --tb=short"
    success, stdout, stderr = run_command(test_cmd)
    
    if success:
        log_message("All tests passed!")
        return True
    else:
        log_message(f"Tests failed: {stderr}")
        return False

def build_package():
    """Build the Python package"""
    log_message("Building package...")
    
    # Create setup.py if it doesn't exist
    setup_py_content = f'''
from setuptools import setup, find_packages

setup(
    name="{PROJECT_NAME}",
    version="1.0.0",
    packages=find_packages(where="{SOURCE_DIR}"),
    package_dir={{"": "{SOURCE_DIR}"}},
    python_requires=">=3.6",
    install_requires=[],
)
'''
    
    with open("setup.py", "w") as f:
        f.write(setup_py_content)
    
    # Build the package
    build_cmd = "python3 setup.py sdist bdist_wheel"
    success, stdout, stderr = run_command(build_cmd)
    
    if success:
        log_message("Package built successfully!")
        return True
    else:
        log_message(f"Package build failed: {stderr}")
        return False

def create_build_info():
    """Create build information file"""
    log_message("Creating build info...")
    
    build_info = {
        "project_name": PROJECT_NAME,
        "version": "1.0.0",
        "build_date": str(Path().cwd()),
        "python_version": sys.version,
        "platform": sys.platform
    }
    
    with open(f"{DIST_DIR}/build_info.json", "w") as f:
        json.dump(build_info, f, indent=2)
    
    log_message("Build info created")
    return True

def main():
    """Main build process"""
    log_message("Starting build process...")
    
    # Change to script directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    # Build steps
    steps = [
        ("Check dependencies", check_dependencies),
        ("Clean build", clean_build),
        ("Run tests", run_tests),
        ("Build package", build_package),
        ("Create build info", create_build_info)
    ]
    
    for step_name, step_func in steps:
        log_message(f"Step: {step_name}")
        if not step_func():
            log_message(f"Build failed at step: {step_name}")
            sys.exit(1)
    
    log_message("Build completed successfully!")
    print(f"Build artifacts created in {DIST_DIR}/")
    
    # List created files
    if os.path.exists(DIST_DIR):
        files = os.listdir(DIST_DIR)
        log_message(f"Created files: {files}")

if __name__ == "__main__":
    main()