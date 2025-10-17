## Requirement

- Node.js version >= 20.18.1 (LTS)
- Package Manager:
  - node >= 20.18.1 (Recommended)

## How To Run This Project

1. Make sure you have loaded environment variables to `.env.development` or `.env.staging` or `.env.production` or `.env.local`
2. Run `npm install`
3. Run `npx prisma db pull --schema=./src/prisma/schemas/your_schema` for every schema you have inside `src/prisma/schemas` folder
4. Run `npx prisma generate --schema=./src/prisma/schemas/your_schema` for every schema you have inside `src/prisma/schemas` folder
5. Run `npm run dev` to start development

## Before Commit

1. Make sure you have run `npm run build` to minimize error build when deploy to server

## Structure

- **[root]**  
  Contains the base configuration files for the project, including the `.env; .env.local; .env.development; .env.staging; .env.production` file, Firebase/Google SDK configurations, and other essential setup files.

- **[src]**  
  Contains the source code for the project. The main entry point of the application is the `app.ts` file. The structure is organized as follows:

  1. **`configs/`**: Contains configuration files for the project, such as environment variable management, Kafka setup, Redis configuration, OSS configuration, etc.
  2. **`constants/`**: Contains predefined constants that are used across the entire project.
  3. **`controllers/`**: Contains API controllers for each service. These controllers handle HTTP requests and responses. **Business logic should not be placed in the controllers**; they should be used for orchestrating the request-response cycle only.
  4. **`enums/`**: Contains enumeration types used across the project for more structured and readable code.
  5. **`interfaces/`**: Contains TypeScript interfaces used for type definitions, as the project is built using TypeScript.
  6. **`middlewares/`**: Contains custom middleware used in the project. Middleware functions can be used to handle requests before they reach the controller logic (e.g., authentication, logging).
  7. **`prisma/`**: Contains files related to Prisma, which is used for database management and ORM (Object Relational Mapping).
  8. **`routes/`**: Contains the routing logic for the project. This folder defines the HTTP endpoints and the middleware functions that are applied before the main controller logic is executed.
  9. **`jobs/`**: Contains tasks scheduled to run at specific intervals, such as cron jobs.
  10. **`services/`**: Contains business logic that interacts with the database and other services. These services are called within the controllers to handle the core functionality of the application.
  11. **`utils/`**: Contains utility functions that can be reused across the project, such as JWT token handling, string manipulation, etc.
  12. **`validators/`**: Contains validation logic for inputs and requests, ensuring that data conforms to the expected structure before processing.
  13. **`types/`**: Contains global types declaration of your project.

- **[public]**  
  Used for serving static files, such as images or documents. If the project uses Object Storage Services (OSS), this folder can be used to temporarily store data, but permanent data should not be stored here.

- **[bin]**  
  Contains binary files, such as executables or other non-source code files.

## Notes

1. To synchronize your schema with databases table, before developing a feature / fix bugs please do `npx prisma db pull --schema=path_to_your_schema` the schema is located inside `src/prisma` or `src/prisma/schemas` and look for a file ended with `*.prisma.schema`
2. Generate Prisma client by doing `npx prisma generate --schema=path_to_your_schema`
3. To push your update into database you could use `npx prisma db push --schema=path_to_your_schema`
