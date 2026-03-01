# Wonga Challenge

This is the solution to the Wonga Challenge assessment. It implements a complete full-stack application featuring user registration, authentication, and secure access to user details using a React frontend and a C# .NET 8 Microservices backend.

## Architecture

*   **Frontend**: React + Vite + Tailwind CSS + Framer Motion. Creates a premium, responsive UI.
*   **Backend**: C# .NET 8 Web API (`Wonga.IdentityService`).
*   **API Gateway**: C# .NET 8 YARP Gateway (`Wonga.ApiGateway`) configured to route traffic to underlying microservices.
*   **Database**: PostgreSQL
*   **Containerization**: Docker & Docker Compose orchestrate all 4 services.

## Prerequisites

*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
*   [Git](https://git-scm.com/) (Optional, for cloning).

## How to Run

The easiest way to orchestrate the entire solution is via Docker Compose. A PowerShell helper script is provided.

### Option 1: Using the Build Script (Windows)

1. Open PowerShell and navigate to the project directory.
2. Run the build script:
   ```powershell
   .\build.ps1
   ```
3. This will spin up the database, two backend microservices, and the frontend container.

### Option 2: Using Docker Compose Directly

1. Open a terminal and navigate to the project directory.
2. Run the following command:
   ```bash
   docker-compose up --build
   ```

### Accessing the Application

*   **Frontend Web App**: [http://localhost:3000](http://localhost:3000)
*   **API Gateway**: `http://localhost:5000`
*   **Identity Service**: `http://localhost:5001`
*   **PostgreSQL**: `localhost:5432`

## Running Tests

Unit and integration tests are located in `backend/Wonga.IdentityService.Tests`.

To run the tests locally (requires .NET 8 SDK):
```bash
cd backend/Wonga.IdentityService.Tests
dotnet test
```

## Features Complete

*   [x] Docker Compose setup with PostgreSQL
*   [x] C# .NET 8 Web API for Identity Management (Register, Login, Me)
*   [x] JWT Authentication & BCrypt Password Hashing
*   [x] Microservice Architecture using YARP Gateway
*   [x] React Frontend with Register, Login, and Protected User Details pages
*   [x] Premium UI/UX using Tailwind CSS
*   [x] Unit Tests using xUnit, Moq, and FluentAssertions
