package online.learnenglish.api;

import java.time.Instant;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "${app.allowed-origins:*}")
public class HealthController {

    @Value("${app.firebase.project-id}")
    private String projectId;

    @GetMapping("/api/health")
    public Map<String, Object> health() {
        return Map.of(
            "ok", true,
            "service", "learn-english-online-api",
            "firebaseProject", projectId,
            "timestamp", Instant.now().toString()
        );
    }
}
