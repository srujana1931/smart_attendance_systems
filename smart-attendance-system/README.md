# Smart Attendance System - Backend

A simple Spring Boot backend for a Smart Attendance System, built with a
standard 4-layer architecture (no extra complexity — no DTOs, no security,
no microservices, just the essentials).

## Layers

```
model        -> Student, Attendance, AttendanceStatus (entities)
repository   -> StudentRepository, AttendanceRepository (data access, Spring Data JPA)
service      -> StudentService, AttendanceService (business logic)
controller   -> StudentController, AttendanceController (REST APIs)
```

Request flow: **Controller -> Service -> Repository -> Database**

## Tech Stack

- Java 17
- Spring Boot 3.2.5
- Spring Web (REST APIs)
- Spring Data JPA (database access)
- H2 in-memory database (zero setup, resets each restart)
- Maven

## How to Run

1. Make sure Java 17+ and Maven are installed.
2. Open a terminal in this folder.
3. Run:
   ```
   mvn spring-boot:run
   ```
4. The server starts on: `http://localhost:8080`
5. H2 database console (optional, to view data): `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:attendancedb`
   - Username: `sa`
   - Password: (leave blank)

## API Endpoints

### Students
| Method | Endpoint               | Description          |
|--------|-------------------------|----------------------|
| POST   | /api/students            | Add a new student    |
| GET    | /api/students             | Get all students      |
| GET    | /api/students/{id}        | Get student by ID     |
| PUT    | /api/students/{id}        | Update student        |
| DELETE | /api/students/{id}        | Delete student        |

Sample request body (POST /api/students):
```json
{
  "name": "John Doe",
  "rollNumber": "CS101",
  "className": "Computer Science - Year 2",
  "email": "john@example.com"
}
```

### Attendance
| Method | Endpoint                                 | Description                    |
|--------|-------------------------------------------|---------------------------------|
| POST   | /api/attendance/mark                        | Mark attendance for a student   |
| GET    | /api/attendance                              | Get all attendance records      |
| GET    | /api/attendance/student/{studentId}         | Get attendance for one student  |
| GET    | /api/attendance/date/{date}                 | Get attendance for a given date |

Sample request (mark attendance):
```
POST /api/attendance/mark?studentId=1&date=2026-07-15&status=PRESENT
```
`status` can be `PRESENT` or `ABSENT`.

## Notes / Next Steps (optional, if you want to extend it later)

- Swap H2 for MySQL/PostgreSQL by changing `application.properties`.
- Add a Course/Subject entity if attendance needs to be tracked per subject.
- Add Spring Security + JWT for login (teacher/admin roles).
- Connect this to your frontend (React/Angular/plain HTML+JS) via the REST
  endpoints above — enable CORS in a `WebConfig` class if the frontend runs
  on a different port.
