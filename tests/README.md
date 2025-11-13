# Testing Guide

## Overview

This boilerplate is set up to support testing with Jest and Supertest. The test files are currently placeholders to help you get started.

## Setup

### 1. Install Testing Dependencies

```bash
npm install --save-dev jest @jest/globals @types/jest ts-jest supertest @types/supertest
```

### 2. Create Jest Configuration

Create `jest.config.js` in the root directory:

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/index.ts',
  ],
  coverageDirectory: 'coverage',
  verbose: true,
};
```

### 3. Add Test Scripts

Update `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

### 4. Set Up Test Database

Create a `.env.test` file:

```env
NODE_ENV=test
PORT=3001
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/boilerplate_test?schema=public"
LOG_LEVEL=error
```

## Test Structure

```
tests/
├── unit/              # Unit tests for services, utils
│   └── auth.service.test.ts
├── integration/       # Integration tests for routes
│   └── auth.test.ts
└── setup.ts          # Test setup and teardown
```

## Writing Tests

### Unit Tests

Test individual functions and services in isolation:

```typescript
import { describe, it, expect } from "@jest/globals";
import authService from "../../src/services/auth.service";

describe("Auth Service", () => {
  describe("createUser", () => {
    it("should create a new user", async () => {
      const user = await authService.createUser(
        "test@example.com",
        "password123"
      );
      expect(user).toHaveProperty("id");
      expect(user.email).toBe("test@example.com");
    });
  });
});
```

### Integration Tests

Test entire API endpoints:

```typescript
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals";
import request from "supertest";
import app from "../../src/app";
import prisma from "../../src/prisma_client";

describe("Auth Routes", () => {
  beforeAll(async () => {
    // Setup: Create test database, seed data, etc.
  });

  afterAll(async () => {
    // Cleanup: Clear database, close connections
    await prisma.$disconnect();
  });

  it("should register a new user", async () => {
    const response = await request(app)
      .post("/v1/auth/register")
      .send({
        email: "test@example.com",
        password: "password123",
      })
      .expect(201);

    expect(response.body).toHaveProperty("user");
    expect(response.body.user.email).toBe("test@example.com");
  });
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Best Practices

1. **Isolate tests**: Each test should be independent
2. **Clean up**: Always clean up test data after tests
3. **Use test database**: Never run tests on production database
4. **Mock external services**: Use Jest mocks for third-party APIs
5. **Test edge cases**: Test both success and error scenarios
6. **Keep tests fast**: Avoid unnecessary delays

## Mocking

Example of mocking Prisma:

```typescript
import { jest } from "@jest/globals";

jest.mock("../../src/prisma_client", () => ({
  user: {
    create: jest.fn(),
    findUnique: jest.fn(),
    findMany: jest.fn(),
  },
}));
```

## Coverage

Aim for at least 80% code coverage. Check coverage report:

```bash
npm run test:coverage
```

Coverage report will be in `coverage/lcov-report/index.html`

## Continuous Integration

Add to your CI/CD pipeline:

```yaml
# Example GitHub Actions
- name: Run tests
  run: npm test

- name: Upload coverage
  uses: codecov/codecov-action@v2
```
