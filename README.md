# NestJS Facility API

A comprehensive backend API built with **NestJS**, designed to manage events, attendees, and educational resources (Teachers, Subjects, Courses). This project demonstrates modern architectural patterns, including a dual **REST** and **GraphQL** interface, secure **JWT Authentication**, and a robust **E2E testing** suite.

## 🚀 Features

- **Dual API Interface**: Full support for both RESTful endpoints and GraphQL queries/mutations.
- **Authentication & Authorization**: Secure identity management using Passport.js with Local and JWT strategies, compatible with both REST and GraphQL.
- **Generic Pagination**: A reusable factory-based pagination system for GraphQL, ensuring consistent data fetching across different modules.
- **Resource Management**:
  - **Events**: CRUD operations with attendee tracking and organized-by-user filtering.
  - **School**: Management of Teachers, Subjects, and Courses with lazy-loaded relationships.
- **Validation**: Strict input validation using `class-validator` with custom constraints (e.g., unique user checks, password confirmation).
- **Database**: TypeORM integration with MySQL for reliable data persistence and schema management.
- **Testing**:
  - **Unit Tests**: Targeted testing for services and controllers.
  - **E2E Tests**: Comprehensive system tests with automated database cleanup and fixture loading to ensure isolation.

## 🛠 Tech Stack

- **Framework**: [NestJS](https://nestjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [MySQL](https://www.mysql.com/) / [TypeORM](https://typeorm.io/)
- **API**: [GraphQL (Apollo)](https://www.apollographql.com/) & REST
- **Auth**: [Passport.js](http://www.passportjs.org/) (JWT & Local)
- **Validation**: [class-validator](https://github.com/typestack/class-validator)
- **Testing**: [Jest](https://jestjs.io/) & [Supertest](https://github.com/visionmedia/supertest)

## 🏁 Getting Started

### Prerequisites

- Node.js (v16+)
- MySQL Database

### Installation

```bash
npm install
```

### Configuration

Create a `.env.dev` and `.env.e2e` file in the root directory and configure your database settings:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=nest_facility
AUTH_SECRET=your_secret_key
```

### Running the App

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e
```

## 📂 Project Structure

- `src/auth`: User management, authentication strategies, and guards.
- `src/events`: Event management and attendee tracking logic.
- `src/school`: Teachers, Subjects, and Courses management.
- `src/pagination`: Generic pagination utilities and GraphQL factories.
- `test/`: E2E test suites and testing utilities.
