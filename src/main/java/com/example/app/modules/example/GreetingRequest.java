package com.example.app.modules.example;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.jspecify.annotations.Nullable;

public record GreetingRequest(
    @NotBlank(message = "Name is required")
        @Size(max = 80, message = "Name must be at most 80 characters")
        String name,
    @NotBlank(message = "Email is required") @Email(message = "Email must be valid") String email,
    @Nullable @Size(max = 240, message = "Notes must be at most 240 characters") String notes) {}
