package com.example.app;

import com.vaadin.flow.component.dependency.StyleSheet;
import com.vaadin.flow.component.page.AppShellConfigurator;
import com.vaadin.flow.component.page.ColorScheme;
import com.vaadin.flow.theme.aura.Aura;
import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@StyleSheet(Aura.STYLESHEET)
@ColorScheme(ColorScheme.Value.LIGHT_DARK)
public class Application implements AppShellConfigurator {

  public static void main(String[] args) {
    // Load .env into System properties only when not already set in the process environment.
    Dotenv dotenv = Dotenv.configure().ignoreIfMissing().load();
    dotenv
        .entries()
        .forEach(
            entry -> {
              if (System.getenv(entry.getKey()) == null
                  && System.getProperty(entry.getKey()) == null) {
                System.setProperty(entry.getKey(), entry.getValue());
              }
            });

    SpringApplication.run(Application.class, args);
  }
}
