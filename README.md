# CRUD Assignment: Students & Courses API

This project is a simple CRUD REST API for managing Students and Courses using Node.js, Express, and MongoDB.

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or Atlas)

## Setup Instructions

1. **Clone the repository**
2. **Install dependencies:**
   ```
   npm install
   ```
3. **Start MongoDB** (if running locally)
4. **Run the server:**
   ```
   npm start
   ```
   Or for development with auto-reload:
   ```
   npm run dev
   ```
5. **API will be available at** `http://localhost:3000/api/`

## API Endpoints

### Students
- `POST   /api/students`      - Create a new student
- `GET    /api/students`      - Get all students
- `GET    /api/students/:id`  - Get a student by ID
- `PUT    /api/students/:id`  - Update a student by ID
- `DELETE /api/students/:id`  - Delete a student by ID

**Student Schema:**
```json
{
  "name": "string (required)",
  "email": "string (required, unique)",
  "age": "number (required)"
}
```

**Example Requests:**
```bash
# Create a student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":20}'

# Get all students
curl http://localhost:3000/api/students

# Update a student
curl -X PUT http://localhost:3000/api/students/[STUDENT_ID] \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","age":21}'
```

### Courses
- `POST   /api/courses`      - Create a new course
- `GET    /api/courses`      - Get all courses
- `GET    /api/courses/:id`  - Get a course by ID
- `PUT    /api/courses/:id`  - Update a course by ID
- `DELETE /api/courses/:id`  - Delete a course by ID

**Course Schema:**
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "credits": "number (required)"
}
```

**Example Requests:**
```bash
# Create a course
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"Computer Science 101","description":"Introduction to programming","credits":3}'

# Get all courses
curl http://localhost:3000/api/courses

# Delete a course
curl -X DELETE http://localhost:3000/api/courses/[COURSE_ID]
```

## Testing the API

You can test the API using:
- **Postman** - Import the endpoints above
- **curl** - Use the example commands provided
- **VS Code REST Client** - Create `.http` files with requests

## Project Structure

```
src/
├── app.js           # Main application entry point
├── models/
│   ├── student.js   # Student MongoDB schema
│   └── course.js    # Course MongoDB schema
└── routes/
    ├── students.js  # Student CRUD routes
    └── courses.js   # Course CRUD routes
```

## Database Configuration

The app connects to MongoDB at `mongodb://localhost:27017/crud_assignment`. To use a different database:

1. Update the connection string in `src/app.js`
2. Or set the `MONGODB_URI` environment variable

## Notes
- Ensure MongoDB is running before starting the server
- All endpoints return JSON responses
- Error responses include descriptive error messages
