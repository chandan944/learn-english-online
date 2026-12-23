# =====================================================================
# Learn English online — Spring Boot API (Render Free Tier)
# Tuned for 512 MB RAM / 0.1 CPU with strict heap ceiling.
# Inject FIREBASE_SERVICE_ACCOUNT_JSON ONLY via Render Dashboard Env.
# NEVER commit credentials into Git.
# =====================================================================
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY target/learn-english-online-api.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-Xmx288m", "-Xms128m", "-XX:+UseSerialGC", "-Djava.security.egd=file:/dev/./urandom", "-jar", "app.jar"]
