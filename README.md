# Student Management System

A full-stack Student Management System built with **Spring Boot**, **Spring Data JPA**, **Jakarta Bean Validation**, **MySQL**, and a **HTML/CSS/JavaScript** dashboard.

## Features
- Create, read, update, and delete student records (`firstName`, `lastName`, `email`, `phone`, `course`)
- Live search and filtering with real-time summary stats
- Server-side validation (`@NotBlank`, `@Email`, `@Size`, `@Pattern`, `@Valid`) returning `HTTP 400` responses on invalid input

## Tech Stack
- **Backend:** Java, Spring Boot, Spring Web, Spring Data JPA, Jakarta Validation
- **Database:** MySQL
- **Frontend:** HTML5, CSS3, Vanilla JavaScript

## Running Locally
1. Create your MySQL database and configure datasource settings in `src/main/resources/application.properties`.
2. Start the backend from the project root:
   .\mvnw.cmd spring-boot:run
3. Open `http://localhost:8080` in your browser.
