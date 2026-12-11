# Student Management System

A full-stack Student Management System built with **Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**.

The application provides a dashboard for managing student records, searching and filtering students, and viewing database statistics.

## Features

- **Student Management:** Create, read, update, and delete student records.
- **Student Registration:** Register students with personal and course information.
- **Search & Filtering:** Search student records and filter displayed results.
- **Dashboard:** View student statistics and summary information.
- **Server-side Validation:** Validate incoming data using Jakarta Bean Validation.
- **REST API Integration:** Backend communication through REST endpoints.
- **MySQL Integration:** Persistent student record storage.

## Screenshots

The screenshots below show the main areas of the application.

### Dashboard
![Student Management System dashboard](ScreenShots/Screenshot%202026-12-11%20185702.png)

### Student Registration
![Student registration form](ScreenShots/Screenshot%202026-12-11%20185719.png)

### Student Directory
![Enrolled students table](ScreenShots/Screenshot%202026-12-11%20185732.png)

## Technology Stack

| Component | Technology |
|---|---|
| Backend | Java, Spring Boot |
| ORM | Spring Data JPA |
| Validation | Jakarta Bean Validation |
| Database | MySQL |
| Frontend | HTML5, CSS3, JavaScript |
| Build Tool | Maven |
| API | REST API |

## Project Structure

```text
student-management-system/
├── src/
│   └── main/
│       ├── java/
│       └── resources/
├── .mvn/
├── pom.xml
├── mvnw
├── mvnw.cmd
├── README.md
└── .gitignore
```

## Prerequisites

Before running the application, ensure you have:

- Java Development Kit (JDK)
- MySQL Server
- Git
- A code editor or IDE

## Running Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project directory

```bash
cd student-management-system
```

### 3. Configure MySQL

Create your database in MySQL and configure the database connection in:

`src/main/resources/application.properties`

Add your database connection details using your local MySQL credentials.

### 4. Run the application

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Open the application

Visit:

```text
http://localhost:8080
```

## Future Improvements

- User authentication and authorization.
- Role-based access control.
- Deployment to a cloud hosting platform.
- Automated testing.

## Author

**Otieno Ritchards**

Computer Science Student | Java Developer

- GitHub: [ritcharde20-coder](https://github.com/ritcharde20-coder)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/otieno-ritchards-763a8b454/)

---

*Developed as a practical full-stack software development project.*
