# RM Express

An Express and MongoDB student and teacher records app with administrator sign-in.

## Run locally

1. Copy `.env.example` to `.env` and set `MONGODB_URI` for your MongoDB instance.
2. Set `AUTH_SECRET`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`. Local starter login: `admin` / `Admin123!`. Change it before deployment; production requires these variables.
3. Run `npm install` and `npm start`.
4. Open `http://localhost:3000` and sign in to manage student records.

## Project structure

- `app.js` starts Express and connects the app pieces.
- `config/` holds the MongoDB connection setup.
- `controllers/` holds the student CRUD handlers.
- `middleware/` holds shared request middleware.
- `models/` holds Mongoose schemas.
- `routes/` maps API endpoints to controller handlers.
- `public/` holds the homepage and static assets such as `public/css/style.css`.

## Student API

- `POST /api/addStudent`
- `GET /api/students`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

## Teacher API

- `GET /api/teachers`
- `GET /api/teachers/:id`
- `POST /api/teachers`
- `PUT /api/teachers/:id`
- `DELETE /api/teachers/:id`

Teacher records include `name`, `email`, `subject`, and `department`. Both student and teacher record actions require administrator sign-in.

The server uses the `PORT` environment variable when provided by a host such as Render.
