# TaskFlow Pro - Sleek Task Manager

A professional, role-based Task Manager application featuring:
- **Backend**: Django 4.2, Django REST Framework, JWT-based Authentication (`djangorestframework-simplejwt`), and SQLite.
- **Frontend**: A custom Single-Page Application (SPA) styled after the Stitch "Lumina Dark" design system (minimalist dark mode, Geist and Inter typography, blue accent colors).
- **Security & Authorization**: Role-Based Access Control (RBAC) with `Admin` and `User` groups.

---

## Technical Stack
- Python 3.9+
- Django 4.2
- Django REST Framework 3.14
- SQLite3
- HSL-curated HSL CSS variables, Geist/Inter Fonts, and fully responsive layouts.

---

## Installation & Setup

1. **Extract/Navigate to Workspace**:
   Ensure you are in the workspace folder `codesis/`.

2. **Create and Activate Virtual Environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run Migrations**:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Initialize Roles and Users**:
   Use the custom management command to create user groups (`Admin`, `User`) and generate a default admin user:
   ```bash
   python manage.py setup_roles --create-admin --admin-username=admin --admin-password=admin123 --admin-email=admin@example.com
   ```

6. **Start the Local Server**:
   ```bash
   python manage.py runserver
   ```
   Open `http://127.0.0.1:8000/` in your browser.

---

## Key Roles & Permission Rules
- **Admin**: Has full oversight. Can view, create, update, and delete tasks owned by *any* user. Admins also have access to the Admin Overview screen, displaying all platform tasks and user workload stats.
- **User**: Can only view, update, delete, and list tasks they *own*. Attempting to access tasks owned by other users returns a `404 Not Found`.

---

## API Documentation

### Authentication Routes

#### Register User
- **Endpoint**: `POST /api/auth/register/`
- **Payload**:
  ```json
  {
    "username": "developer",
    "email": "dev@company.com",
    "password": "devpassword123",
    "first_name": "Dev",
    "last_name": "User"
  }
  ```
- **Response**: Returns registered user profile and access/refresh JWT tokens.

#### Login (Obtain Tokens)
- **Endpoint**: `POST /api/auth/login/`
- **Payload**:
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```
- **Response**:
  ```json
  {
    "access": "eyJhbGciOi...",
    "refresh": "eyJhbGciOi..."
  }
  ```

#### Refresh Token
- **Endpoint**: `POST /api/auth/refresh/`
- **Payload**:
  ```json
  {
    "refresh": "<refresh_token>"
  }
  ```

---

### Task Management Routes
*All task routes require the `Authorization: Bearer <access_token>` header.*

#### List Tasks
- **Endpoint**: `GET /api/tasks/`
- **Filters**:
  - `?status=true/false` (filter by completion status)
  - `?priority=high/medium/low` (filter by priority level)
  - `?search=term` (search title or description)
  - `?ordering=due_date` (sort by due date)

#### Create Task
- **Endpoint**: `POST /api/tasks/`
- **Payload**:
  ```json
  {
    "title": "Migrate database",
    "description": "Upgrade local database instances",
    "priority": "high",
    "due_date": "2026-07-15"
  }
  ```

#### Toggle Task Status
- **Endpoint**: `PATCH /api/tasks/<id>/toggle-status/`
- **Response**: Toggles task completion status between `True` and `False`.

---

## Admin-Only Routes
- **List All System Users**: `GET /api/auth/users/` (Returns user directories, email contact data, accounts, and assigned roles).

---

## Running Automated Tests
Run the test suite containing registration, JWT auth, and RBAC task access tests:
```bash
python manage.py test
```
All 10 test flows pass successfully.
