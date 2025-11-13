# API Documentation

## Base URL

```
http://localhost:3000/v1
```

## Endpoints

### Health Check

Check if the API is running.

**Endpoint:** `GET /v1/health`

**Response:**
```json
{
  "success": true,
  "message": "API is healthy",
  "timestamp": "2025-11-13T00:00:00.000Z"
}
```

---

### Authentication

#### Register

Register a new user account.

**Endpoint:** `POST /v1/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Validation:**
- Email must be a valid email address
- Password must be at least 8 characters long

**Response:**
```json
{
  "user": {
    "id": "clxxx...",
    "email": "user@example.com",
    "createdAt": "2025-11-13T00:00:00.000Z",
    "updatedAt": "2025-11-13T00:00:00.000Z"
  },
  "message": "User registered successfully"
}
```

**Error Responses:**
- `400 Bad Request` - Validation error or email already exists
- `500 Internal Server Error` - Server error

---

#### Login

Login with existing credentials.

**Endpoint:** `POST /v1/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": "clxxx...",
    "email": "user@example.com",
    "createdAt": "2025-11-13T00:00:00.000Z",
    "updatedAt": "2025-11-13T00:00:00.000Z"
  },
  "message": "Login successful"
}
```

**Error Responses:**
- `401 Unauthorized` - Invalid credentials
- `400 Bad Request` - Validation error
- `500 Internal Server Error` - Server error

---

## Error Format

All errors follow this format:

```json
{
  "code": 400,
  "message": "Error message here",
  "stack": "Stack trace (only in development)"
}
```

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Notes

⚠️ **Security Notice**: This boilerplate currently uses plain text password comparison for demonstration purposes. In production, you must implement proper password hashing (e.g., using bcrypt).
