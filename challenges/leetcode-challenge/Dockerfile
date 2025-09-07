# Use Node.js as base image
FROM node:18-alpine

# Set working directory
WORKDIR /challenge

# Copy challenge files
COPY . /challenge/

# Make scripts executable
RUN chmod +x solution.js test.js

# Set default command
CMD ["node", "solution.js"]
