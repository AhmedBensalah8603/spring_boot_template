# 🎓 Mini JEE Full-Stack Template

> A ready-to-clone development template: **Spring Boot + Angular + MySQL**, fully Dockerized with hot reload.

```
docker compose -f docker-compose.dev.yml up
```

That's it. Start coding.

---

## 📦 Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Backend    | Spring Boot 3.2, Java 17, Maven    |
| Frontend   | Angular 18, SCSS, Standalone Comps  |
| Database   | MySQL 8.0                           |
| DevOps     | Docker Compose (dev mode only)      |

## 🏗️ Project Structure

```
mini-jee-template/
├── backend/
│   ├── src/main/java/com/example/minijee/
│   │   ├── controller/       # REST controllers
│   │   ├── dto/               # Data Transfer Objects
│   │   ├── entity/            # JPA entities
│   │   ├── exception/         # Global error handling
│   │   ├── mapper/            # DTO ↔ Entity mappers
│   │   ├── repository/        # Spring Data repositories
│   │   ├── service/           # Business logic
│   │   └── MiniJeeApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── src/app/
│   │   ├── components/        # student-list, student-form
│   │   ├── models/            # TypeScript interfaces
│   │   ├── services/          # HTTP services
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.component.*
│   ├── proxy.conf.json
│   └── package.json
├── db/
│   └── init.sql               # Optional seed data
├── docker-compose.dev.yml
├── .env
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Docker** (v20+) and **Docker Compose** (v2+)
- No Java, Node, or MySQL installation required — everything runs in containers.

### 1. Clone & Start

```bash
git clone <repo-url> mini-jee-template
cd mini-jee-template
docker compose -f docker-compose.dev.yml up
```

### 2. Wait for Services

First run downloads Docker images and Maven/npm dependencies. This can take **3–5 minutes**.

Watch for:
- `mini-jee-db` → `ready for connections`
- `mini-jee-backend` → `Started MiniJeeApplication`
- `mini-jee-frontend` → `Compiled successfully`

### 3. Open in Browser

| Service   | URL                          |
|-----------|------------------------------|
| Frontend  | http://localhost:4200         |
| Backend   | http://localhost:8080/api     |
| Database  | `localhost:3306` (via client) |

## 🔄 Hot Reload

| What you edit                     | What happens                    |
|-----------------------------------|---------------------------------|
| `backend/src/**/*.java`           | Spring DevTools restarts (~2s)  |
| `frontend/src/**/*`               | Angular rebuilds instantly      |
| `application.properties`          | Backend restarts automatically  |

## 🛠️ Development Guide

### Add a New Entity

1. **Backend** — Create files in this order:
   ```
   entity/YourEntity.java
   repository/YourEntityRepository.java
   dto/YourEntityDTO.java
   mapper/YourEntityMapper.java
   service/YourEntityService.java
   controller/YourEntityController.java
   ```

2. **Frontend** — Create:
   ```
   models/your-entity.model.ts
   services/your-entity.service.ts
   components/your-entity-list/
   components/your-entity-form/
   ```
   Then add routes in `app.routes.ts`.

### Access MySQL CLI

```bash
docker exec -it mini-jee-db mysql -u mini_jee_user -pmini_jee_pass mini_jee_db
```

### Run Maven Commands

```bash
docker exec -it mini-jee-backend mvn test
docker exec -it mini-jee-backend mvn dependency:tree
```

### Run Angular CLI

```bash
docker exec -it mini-jee-frontend npx ng generate component components/my-component --standalone
```

## 🧹 Reset Environment

### Stop everything
```bash
docker compose -f docker-compose.dev.yml down
```

### Full reset (delete all data + caches)
```bash
docker compose -f docker-compose.dev.yml down -v
```

### Rebuild from scratch
```bash
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.dev.yml up --build
```

## 🌐 Ports

| Port   | Service                  |
|--------|--------------------------|
| `4200` | Angular dev server       |
| `8080` | Spring Boot API          |
| `3306` | MySQL                    |

> The Angular dev server proxies `/api/*` requests to `http://backend:8080` inside the Docker network.

## ⚙️ Environment Variables (`.env`)

| Variable              | Default           | Description              |
|-----------------------|-------------------|--------------------------|
| `MYSQL_ROOT_PASSWORD` | `root_password`   | MySQL root password      |
| `MYSQL_DATABASE`      | `mini_jee_db`     | Database name            |
| `MYSQL_USER`          | `mini_jee_user`   | App database user        |
| `MYSQL_PASSWORD`      | `mini_jee_pass`   | App database password    |
| `BACKEND_PORT`        | `8080`            | Backend exposed port     |
| `FRONTEND_PORT`       | `4200`            | Frontend exposed port    |

## 📝 API Endpoints

| Method   | Endpoint              | Description         |
|----------|-----------------------|---------------------|
| `GET`    | `/api/students`       | List all students   |
| `GET`    | `/api/students/{id}`  | Get student by ID   |
| `POST`   | `/api/students`       | Create new student  |
| `PUT`    | `/api/students/{id}`  | Update student      |
| `DELETE` | `/api/students/{id}`  | Delete student      |

---

**Built for university + industry usage. Fork it, extend it, ship it.**
