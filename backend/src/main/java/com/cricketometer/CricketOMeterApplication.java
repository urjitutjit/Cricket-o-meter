package com.cricketometer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CricketOMeterApplication {

    public static void main(String[] args) {
        SpringApplication.run(CricketOMeterApplication.class, args);
    }
}
