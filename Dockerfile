# Stage 1: Build the application
FROM maven:3.9-eclipse-temurin-21 AS builder

WORKDIR /app

# Copy build descriptors first so dependency downloads can be cached
COPY pom.xml .
COPY package.json .
COPY package-lock.json .
RUN mvn dependency:go-offline -B

# Copy source code and build
COPY frontend ./frontend
COPY src ./src
RUN mvn package -DskipTests -B

# Stage 2: Run the application
FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

# Copy the built jar from builder stage
COPY --from=builder /app/target/*.jar app.jar

# Expose port (deployment platforms can override this with PORT)
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]
