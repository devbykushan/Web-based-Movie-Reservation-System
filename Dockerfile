# Build stage
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/moviesystem.war app.war
EXPOSE 8080
ENV PORT=8080
ENTRYPOINT ["java", "-Xmx384m", "-jar", "app.war"]
