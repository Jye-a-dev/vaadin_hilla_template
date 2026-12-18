package com.example.app.modules.example;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;
import org.jspecify.annotations.Nullable;

@BrowserCallable
@AnonymousAllowed
public class ExampleService {

  private final List<ExampleDto> items =
      new CopyOnWriteArrayList<>(
          List.of(
              new ExampleDto(
                  "seed-1",
                  "Hilla Starter",
                  "starter@example.com",
                  "Hello from Vaadin Hilla 25.4 + Spring Boot 4.2!",
                  "Seeded record")));

  public String sayHello(@NotBlank(message = "Name is required") String name) {
    return "Hello, " + name.trim() + "!";
  }

  public List<ExampleDto> listExamples() {
    return List.copyOf(items);
  }

  public ExampleDto submitGreeting(@Valid GreetingRequest request) {
    ExampleDto created =
        new ExampleDto(
            UUID.randomUUID().toString(),
            request.name().trim(),
            request.email().trim(),
            "Hello, " + request.name().trim() + "!",
            normalizeNullable(request.notes()));
    items.add(0, created);
    return created;
  }

  private @Nullable String normalizeNullable(@Nullable String value) {
    if (value == null) {
      return null;
    }
    String trimmed = value.trim();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
