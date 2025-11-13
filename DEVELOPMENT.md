# Development Guide

## Project Structure

```
backend/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/                # Configuration files
│   │   ├── config.ts          # Main config
│   │   ├── constants.ts       # Constants
│   │   └── env.validation.ts  # Environment validation
│   ├── controllers/           # Route controllers
│   │   └── auth.controller.ts
│   ├── middlewares/           # Custom middlewares
│   │   ├── error.ts           # Error handling
│   │   ├── notFound.ts        # 404 handler
│   │   ├── validate.ts        # Request validation
│   │   └── xss.ts             # XSS protection
│   ├── routes/                # API routes
│   │   ├── index.ts           # Route aggregator
│   │   └── v1/                # V1 routes
│   │       ├── auth.route.ts
│   │       └── health.route.ts
│   ├── services/              # Business logic
│   │   └── auth.service.ts
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   ├── ApiError.ts        # Custom error class
│   │   ├── catchAsync.ts      # Async error wrapper
│   │   ├── logger.ts          # Logger utility
│   │   ├── pick.ts            # Object picker
│   │   └── response.ts        # Response helper
│   ├── validations/           # Validation schemas
│   │   ├── auth.validation.ts
│   │   └── custom.validation.ts
│   ├── app.ts                 # Express app setup
│   ├── index.ts               # Entry point
│   └── prisma_client.ts       # Prisma client
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript config
├── API.md                     # API documentation
└── README.md                  # Project readme
```

## Architecture Patterns

### Controller-Service Pattern

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and database operations
- **Validators**: Validate incoming request data
- **Middlewares**: Process requests before they reach controllers

### Error Handling

1. Use `catchAsync` wrapper for async route handlers
2. Throw `ApiError` for operational errors
3. Errors are caught by error middleware
4. Non-operational errors show generic message in production

### Example Flow

```
Request → Middleware (validation, xss, etc.)
       → Controller (handle request)
       → Service (business logic)
       → Prisma (database)
       → Service (return data)
       → Controller (send response)
```

## Adding New Features

### 1. Add a new model

Edit `prisma/schema.prisma`:

```prisma
model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}
```

Run migration:
```bash
npm run prisma:migrate
```

### 2. Create a service

Create `src/services/post.service.ts`:

```typescript
import prisma from "../prisma_client";
import ApiError from "../utils/ApiError";
import httpStatus from "http-status";

export const createPost = async (data: any) => {
  return prisma.post.create({ data });
};

export const getPostById = async (id: string) => {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) {
    throw new ApiError(httpStatus.NOT_FOUND, "Post not found");
  }
  return post;
};

export default {
  createPost,
  getPostById,
};
```

### 3. Create validation schema

Create `src/validations/post.validation.ts`:

```typescript
import Joi from "joi";

const createPost = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    content: Joi.string(),
    published: Joi.boolean(),
  }),
};

export default {
  createPost,
};
```

### 4. Create controller

Create `src/controllers/post.controller.ts`:

```typescript
import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import httpStatus from "http-status";
import postService from "../services/post.service";

export const createPost = catchAsync(async (req: Request, res: Response) => {
  const post = await postService.createPost(req.body);
  res.status(httpStatus.CREATED).send(post);
});

export default {
  createPost,
};
```

### 5. Create route

Create `src/routes/v1/post.route.ts`:

```typescript
import express from "express";
import validate from "../../middlewares/validate";
import postValidation from "../../validations/post.validation";
import postController from "../../controllers/post.controller";

const router = express.Router();

router.post("/", validate(postValidation.createPost), postController.createPost);

export default router;
```

### 6. Register route

Update `src/routes/index.ts`:

```typescript
import postRoute from "./v1/post.route";

const defaultRoutes = [
  // ... existing routes
  {
    path: "/posts",
    route: postRoute,
  },
];
```

## Best Practices

1. **Always validate input**: Use Joi schemas for all inputs
2. **Use TypeScript types**: Define interfaces for your data
3. **Handle errors properly**: Use ApiError for operational errors
4. **Keep services pure**: Business logic should be in services
5. **Use async/await**: Wrap with catchAsync
6. **Log appropriately**: Use the logger utility
7. **Secure your API**: Use helmet, cors, xss protection
8. **Environment variables**: Never commit .env files

## Testing

(To be implemented)

- Unit tests for services
- Integration tests for routes
- E2E tests for critical flows

## Deployment

1. Build the project: `npm run build`
2. Set environment variables in production
3. Run migrations: `npm run prisma:migrate`
4. Start the server: `npm start`
