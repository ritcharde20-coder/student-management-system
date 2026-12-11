# Student Management System

A full-stack web application for managing student records, built with **Java 25, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**.

The system provides a web interface for registering students, viewing and managing records, searching and filtering the student list, and reviewing dashboard statistics. It demonstrates a practical full-stack workflow, from browser-based interaction to database persistence.

## Features

- **Student CRUD:** Create, view, update, and delete student records.
- **Student Registration:** Capture student and course information through a registration form.
- **Search and Filtering:** Find student records and narrow the displayed results.
- **Dashboard:** View student statistics and summary information.
- **Server-side Validation:** Validate submitted data with Jakarta Bean Validation.
- **REST-based Backend:** Handle frontend requests through Spring web endpoints.
- **Database Persistence:** Store student records in MySQL using Spring Data JPA.

## Screenshots

The screenshots below show the main application screens.

### Dashboard
![Student Management System dashboard](ScreenShots/Screenshot%202026-12-11%20185702.png)

### Student Registration
![Student registration form](ScreenShots/Screenshot%202026-12-11%20185719.png)

### Student Directory
![Student directory table](ScreenShots/Screenshot%202026-12-11%20185732.png)

## Technology Stack

| Area | Technology |
|---|---|
| Language | Java 25 |
| Backend | Spring Boot |
| Data access | Spring Data JPA / Hibernate |
| Validation | Jakarta Bean Validation |
| Database | MySQL |
| Frontend | HTML5, CSS3, JavaScript |
| Build tool | Maven (Maven Wrapper) |
| Web communication | REST |

## Getting Started

### Prerequisites

- JDK 25
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ritcharde20-coder/student-management-system.git
cd student-management-system
```

### 2. Create the database

In MySQL, create the database:

```sql
CREATE DATABASE student_management_db;
```

### 3. Configure the database connection

Open `src/main/resources/application.properties` and check the datasource settings:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace the username and password placeholders with your local MySQL credentials. Keep private credentials out of Git commits.

### 4. Run the application

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

On macOS or Linux:

```bash
./mvnw spring-boot:run
```

### Optional: Load fictional demo records

After the application has started at least once and the `students` table exists, you can run the optional SQL script in MySQL Workbench or the MySQL command line:

```sql
SOURCE docs/sample-students.sql;
```

The script inserts six fictional demonstration records. It is optional and is not run automatically by the application.

### 5. Open the application

When the application has started, visit:

```
http://localhost:8080
```

## Project Structure

```text
student-management-system/
├── src/
│   ├── main/
│   │   ├── java/                 # Spring Boot application source
│   │   └── resources/            # Configuration and frontend resources
│   └── test/                     # Test source
├── .mvn/                         # Maven Wrapper configuration
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## Possible Future Enhancements

- User authentication and role-based access control.
- Automated unit and integration test coverage.
- Cloud deployment.

## Author

**Otieno Ritchards**  
Computer Science Student | Java Developer

- GitHub: [ritcharde20-coder](https://github.com/ritcharde20-coder)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/otieno-ritchards-763a8b454/)

---

*Built as a practical full-stack software development project.*
