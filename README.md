Energy Management System
A distributed microservices application for managing smart energy devices with role-based access control.
Architecture

Traefik Reverse Proxy - Routes requests to microservices (Port 80)
Authorization Service - JWT authentication and token management (Port 8081)
User Management Service - User profile CRUD operations (Port 8082)
Device Management Service - Energy device management (Port 8083)
Frontend - React SPA for admin and client interfaces
3 PostgreSQL Databases - Separate databases for credentials, users, and devices

Technologies
Backend:

Java 17 & Spring Boot 3.2
PostgreSQL 15
JWT (jjwt 0.12.3)
Maven

Frontend:

React 18
React Router DOM
Axios

Infrastructure:

Docker & Docker Compose
Traefik 2.10
Nginx

Features

JWT-based stateless authentication
Role-based access control (Admin/Client)
RESTful API design
Microservices architecture with service isolation
Distributed security (each service validates tokens)
Containerized deployment
Swagger/OpenAPI documentation

Quick Start
Prerequisites

Docker Desktop installed and running
Git

-----

Run the Application

bash:
# Clone repository
git clone <your-repo-url>
cd energy-management-system

# Start all services
docker-compose up --build

# Wait 2-3 minutes for services to start

# Register admin user
curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"mypassword","role":"ADMIN"}'

# Access application
open http://localhost
Login with: `admin` / `mypassword`

## Services & Ports

- **Frontend:** http://localhost (via Traefik)
- **Traefik Dashboard:** http://localhost:8080/dashboard/
- **Auth Service:** http://localhost:8081
- **User Service:** http://localhost:8082
- **Device Service:** http://localhost:8083
- **Credential DB:** localhost:5432
- **User DB:** localhost:5433
- **Device DB:** localhost:5434

## API Documentation

Swagger UI available at:
- Auth Service: http://localhost:8081/swagger-ui.html
- User Service: http://localhost:8082/swagger-ui.html
- Device Service: http://localhost:8083/swagger-ui.html

## Usage

### Admin Role
- Create/edit/delete users
- Create/edit/delete devices
- Assign devices to users
- View all system data

### Client Role
- View assigned devices
- See device consumption data
- Read-only access

## Project Structure
```
energy-management-system/
├── docker-compose.yml
├── README.md
├── auth-service/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── user-service/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── device-service/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
└── frontend/
    ├── src/
    ├── package.json
    ├── Dockerfile
    └── nginx.conf
    
```

## Docker commands:

bash:
# Stop all services
docker-compose down

# Stop and remove volumes (reset databases)
docker-compose down -v

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f authorization-service

# Restart specific service
docker-compose restart user-management-service

# Rebuild specific service
docker-compose build authorization-service
docker-compose up -d authorization-service

## Database Access
User DBeaver or psql to connect:
bash:
# Credential Database
Host: localhost
Port: 5432
Database: credential_db
User: postgres
Password: postgres

# User Database
Host: localhost
Port: 5433
Database: user_db
User: postgres
Password: postgres

# Device Database
Host: localhost
Port: 5434
Database: device_db
User: postgres
Password: postgres

## Security

Passwords encrypted with BCrypt
JWT tokens with HMAC SHA256 signature
Token expiration: 24 hours
Each microservice validates tokens independently
Role-based access control enforced at service level
CORS configured for browser security

## Development
Local Development (without Docker)
Each service can run independently. 