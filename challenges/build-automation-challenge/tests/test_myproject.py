"""
Tests for MyProject package
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from myproject import hello_world, add_numbers, multiply_numbers
from myproject.utils import format_name, calculate_average, is_even

def test_hello_world():
    """Test hello_world function"""
    assert hello_world() == "Hello, World!"

def test_add_numbers():
    """Test add_numbers function"""
    assert add_numbers(2, 3) == 5
    assert add_numbers(-1, 1) == 0
    assert add_numbers(0, 0) == 0

def test_multiply_numbers():
    """Test multiply_numbers function"""
    assert multiply_numbers(2, 3) == 6
    assert multiply_numbers(-1, 5) == -5
    assert multiply_numbers(0, 100) == 0

def test_format_name():
    """Test format_name function"""
    assert format_name("John", "Doe") == "John Doe"
    assert format_name("Jane", "Smith") == "Jane Smith"
    assert format_name("", "Last") == "Last"

def test_calculate_average():
    """Test calculate_average function"""
    assert calculate_average([1, 2, 3, 4, 5]) == 3.0
    assert calculate_average([10, 20, 30]) == 20.0
    assert calculate_average([]) == 0

def test_is_even():
    """Test is_even function"""
    assert is_even(2) == True
    assert is_even(3) == False
    assert is_even(0) == True
    assert is_even(-2) == True
