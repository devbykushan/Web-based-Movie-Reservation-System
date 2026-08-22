package com.moviesystem.controller.api;

import com.moviesystem.model.User;
import com.moviesystem.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class AuthApiController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpSession session) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        if (username == null || password == null) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Username and password required"));
        }

        // Check for Admin Roles
        if ("laym".equals(username) && ("laym123".equals(password) || "laym1".equals(password))) {
            return handleAdminLogin("laym", "THEATER_MANAGER", "Theater Manager", session);
        }
        if ("usem".equals(username) && "usem123".equals(password)) {
            return handleAdminLogin("usem", "USER_MANAGER", "User Manager", session);
        }
        if ("finm".equals(username) && "finm123".equals(password)) {
            return handleAdminLogin("finm", "MARKETING_MANAGER", "Marketing Manager", session);
        }

        // Check regular customer user
        Optional<User> userOpt = userService.loginUser(username, password);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            session.setAttribute("loggedInUser", user);
            session.setAttribute("userId", user.getId());
            session.setAttribute("username", user.getUsername());
            session.setAttribute("role", "CUSTOMER");

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("role", "CUSTOMER");
            response.put("user", Map.of(
                    "id", user.getId(),
                    "username", user.getUsername(),
                    "email", user.getEmail(),
                    "fullName", user.getFullName(),
                    "phoneNumber", user.getPhoneNumber() != null ? user.getPhoneNumber() : ""
            ));
            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(401).body(Map.of("success", false, "message", "Invalid username or password"));
    }

    private ResponseEntity<?> handleAdminLogin(String username, String role, String title, HttpSession session) {
        session.setAttribute("isAdmin", true);
        session.setAttribute("adminRole", role);
        session.setAttribute("adminUsername", username);
        session.setAttribute("role", role);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("role", role);
        response.put("user", Map.of(
                "id", 999999L,
                "username", username,
                "fullName", title,
                "email", username + "@cinevista.com",
                "role", role
        ));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            User registered = userService.registerUser(user);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Registration successful! You can now log in.",
                    "userId", registered.getId()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpSession session) {
        User user = (User) session.getAttribute("loggedInUser");
        if (user != null) {
            return ResponseEntity.ok(Map.of(
                    "authenticated", true,
                    "role", "CUSTOMER",
                    "user", user
            ));
        }

        String adminRole = (String) session.getAttribute("adminRole");
        String adminUsername = (String) session.getAttribute("adminUsername");
        if (adminRole != null) {
            return ResponseEntity.ok(Map.of(
                    "authenticated", true,
                    "role", adminRole,
                    "user", Map.of(
                            "id", 999999L,
                            "username", adminUsername,
                            "fullName", adminRole.replace("_", " "),
                            "email", adminUsername + "@cinevista.com"
                    )
            ));
        }

        return ResponseEntity.ok(Map.of("authenticated", false));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody User userDetails, HttpSession session) {
        User loggedInUser = (User) session.getAttribute("loggedInUser");
        if (loggedInUser == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        try {
            User updated = userService.updateUser(loggedInUser.getId(), userDetails);
            session.setAttribute("loggedInUser", updated);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        if (session != null) {
            session.invalidate();
        }
        return ResponseEntity.ok(Map.of("success", true, "message", "Logged out successfully"));
    }
}
