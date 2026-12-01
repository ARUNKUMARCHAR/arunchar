package com.romantic.surprise;

import java.time.Instant;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
    "http://localhost:5176",
    "http://127.0.0.1:5176"
})
public class SurpriseController {
    private final List<StoredResponse> responses = new CopyOnWriteArrayList<>();

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Romantic Surprise API is running ❤️");
    }

    @PostMapping("/responses")
    public ResponseEntity<StoredResponse> save(@RequestBody ResponseRequest request) {
        String name = request.name() == null ? "" : request.name().trim();
        String answer = request.answer() == null ? "" : request.answer().trim();
        if (name.length() < 2 || (!answer.equals("YES") && !answer.equals("NO"))) {
            return ResponseEntity.badRequest().build();
        }
        StoredResponse stored = new StoredResponse(name, answer, Instant.now());
        responses.add(stored);
        return ResponseEntity.status(HttpStatus.CREATED).body(stored);
    }

    @GetMapping("/responses")
    public ResponseEntity<List<StoredResponse>> all() {
        return ResponseEntity.ok(responses);
    }

    public record StoredResponse(String name, String answer, Instant at) {
    }
}
