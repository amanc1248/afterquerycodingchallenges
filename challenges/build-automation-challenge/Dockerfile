# Use Python as base image
FROM python:3.9-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /challenge

# Copy challenge files
COPY . /challenge/

# Make scripts executable
RUN chmod +x build.py test.py

# Install Python dependencies
RUN pip install pytest setuptools wheel

# Set default command
CMD ["python", "build.py"]
