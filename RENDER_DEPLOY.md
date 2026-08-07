# RIDEGO — Render Deployment Guide

## ?? Quick Deploy to Render

### Prerequisites
- A [Render](https://render.com) account
- Your project pushed to GitHub (or GitLab)

---

## Step 1: Push to GitHub

Make sure your project is in a GitHub repository. Only commit source code — NOT the 	arget/ directory.

Create a .gitignore if you haven't:
`
target/
node_modules/
.env
*.log
`

---

## Step 2: Create a PostgreSQL Database on Render

1. Go to **Render Dashboard ? New ? PostgreSQL**
2. Give it a name: idego-db
3. Select **Free** plan
4. Click **Create Database**
5. Copy the **Internal Database URL** (starts with postgresql://...)

---

## Step 3: Deploy the Web Service

### Option A — Using render.yaml (Recommended)
The ender.yaml is already in this repository. Just connect your repo on Render and it will auto-detect the config.

1. Go to **Render Dashboard ? New ? Web Service**
2. Connect your GitHub repository
3. Render will detect ender.yaml and pre-fill the settings
4. Click **Create Web Service**

### Option B — Manual Setup
- **Runtime:** Java
- **Build Command:** ./mvnw clean package -DskipTests
- **Start Command:** java -jar target/ride-hailing-backend-0.0.1-SNAPSHOT.jar
- **Health Check Path:** /

---

## Step 4: Set Environment Variables

In the Render Web Service dashboard ? **Environment**, set:

| Variable | Value |
|---|---|
| DB_URL | Your Render PostgreSQL Internal URL |
| DB_USERNAME | From PostgreSQL dashboard |
| DB_PASSWORD | From PostgreSQL dashboard |
| JWT_SECRET | Generate a strong 256-bit base64 string |
| APP_ADMIN_PASSWORD | A strong admin password |
| APP_CORS_ALLOWED_ORIGIN_PATTERNS | https://ridego.onrender.com (your app URL) |
| JPA_DDL_AUTO | update |
| JPA_SHOW_SQL | alse |

> **Important:** After your first deploy, note your Render app URL (e.g. https://ridego-xxxx.onrender.com) and update APP_CORS_ALLOWED_ORIGIN_PATTERNS to that exact URL.

---

## Step 5: First Deploy

Render will:
1. Install Node.js via rontend-maven-plugin
2. Run 
pm ci to install frontend dependencies
3. Run 
pm run build to bundle React into src/main/resources/static/
4. Package everything into a fat JAR with mvn package
5. Start the Spring Boot server

The entire app (frontend + backend) runs as one service on a single port.

---

## Step 6: Verify Deployment

1. Visit https://ridego-xxxx.onrender.com — you should see the RIDEGO landing page
2. Register a rider account and log in
3. Admin login: dmin@ridego.com / (your APP_ADMIN_PASSWORD)

---

## Default Credentials (Change These!)

| Role | Email | Password |
|---|---|---|
| Admin | dmin@ridego.com | Set via APP_ADMIN_PASSWORD env var |

Riders and drivers self-register via the app.

---

## Local Development

`ash
# Start the frontend dev server (with hot reload)
npm run dev

# Build frontend and bundle into Spring Boot
./mvnw clean package -DskipTests

# Run the Spring Boot app (serves both API and frontend)
java -jar target/ride-hailing-backend-0.0.1-SNAPSHOT.jar
`

The app will be available at http://localhost:8080.

---

## Notes

- **Free tier sleep:** Render free services spin down after 15 minutes of inactivity. First request may be slow (cold start).
- **PostgreSQL auto-schema:** JPA_DDL_AUTO=update will auto-create tables on first boot.
- **CORS:** Since frontend is bundled in the JAR (same origin), CORS is only needed for external API consumers.
