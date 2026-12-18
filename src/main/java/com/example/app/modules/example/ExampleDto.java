package com.example.app.modules.example;

import org.jspecify.annotations.Nullable;

public record ExampleDto(
    String id, String name, String email, String message, @Nullable String notes) {}
