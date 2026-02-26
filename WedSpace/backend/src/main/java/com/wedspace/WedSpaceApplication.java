package com.wedspace;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class WedSpaceApplication {
    public static void main(String[] args) {
        SpringApplication.run(WedSpaceApplication.class, args);
    }
}
