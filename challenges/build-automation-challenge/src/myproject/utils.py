"""
Utility functions for MyProject
"""

def format_name(first_name, last_name):
    """Format a full name from first and last name"""
    return f"{first_name} {last_name}".strip()

def calculate_average(numbers):
    """Calculate the average of a list of numbers"""
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

def is_even(number):
    """Check if a number is even"""
    return number % 2 == 0
