# Documentación de la Base de Datos — EduX

Base de datos relacional en **PostgreSQL** gestionada mediante **Sequelize** ([Backend/libs/sequelize.js](./libs/sequelize.js)).  
Todas las tablas tienen `timestamps: true` (`createdAt` y `updatedAt`).

---

## Diagrama Entidad-Relación

```mermaid
erDiagram
    role ||--o{ users : "tiene"
    users ||--o| student : "es"
    users ||--o| director : "es"
    users ||--o| teachers : "es"

    majors ||--o| director : "dirigida por"
    majors ||--o{ student : "cursa"
    majors ||--o{ subject_majors : "incluye"

    subjects ||--o{ subject_majors : "pertenece a"
    subjects ||--o{ teacher_subjects : "impartida en"
    subjects ||--o{ student_subjects : "cursada en"
    subjects ||--o{ tasks : "asigna"
    subjects ||--o{ schedules : "tiene horario"
    subjects ||--o{ announcements : "publica"

    teachers ||--o{ teacher_subjects : "imparte"
    student ||--o{ student_subjects : "inscrito en"
    student ||--o{ task_submissions : "entrega"
    tasks ||--o{ task_submissions : "recibe"
```

---

## Diccionario de Tablas

### 1. `role`
Catálogo de roles de usuario (ej. alumno, profesor, director).

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador del rol |
| `role` | `VARCHAR(20)` | `NOT NULL`, `UNIQUE` | Nombre del rol |

---

### 2. `majors`
Catálogo de carreras o programas académicos.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador de la carrera |
| `major_name` | `VARCHAR(40)` | `NOT NULL`, `UNIQUE` | Nombre de la carrera |

---

### 3. `users`
Tabla base de autenticación y perfil general para todos los usuarios.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador del usuario |
| `email` | `VARCHAR(40)` | `NOT NULL`, `UNIQUE` | Correo electrónico |
| `password` | `VARCHAR(100)` | `NOT NULL` | Contraseña |
| `first_name` | `VARCHAR(30)` | `NOT NULL` | Nombre(s) |
| `last_name` | `VARCHAR(40)` | `NOT NULL` | Apellidos |
| `role_id` | `INTEGER` | `FK -> role.id`, `NOT NULL`, `ON DELETE RESTRICT` | Rol asignado |

---

### 4. `student`
Extensión 1:1 de `users` para alumnos.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `FK -> users.id`, `ON DELETE CASCADE` | Identificador del alumno |
| `major_id` | `INTEGER` | `FK -> majors.id`, `NULL`, `ON DELETE SET NULL` | Carrera que cursa |
| `semester` | `INTEGER` | `NOT NULL`, `DEFAULT 1` | Semestre actual |

---

### 5. `director`
Extensión 1:1 de `users` para directores de carrera.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `FK -> users.id`, `ON DELETE CASCADE` | Identificador del director |
| `major_id` | `INTEGER` | `FK -> majors.id`, `NOT NULL`, `ON DELETE RESTRICT` | Carrera que dirige |

---

### 6. `teachers`
Extensión 1:1 de `users` para profesores.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `FK -> users.id`, `ON DELETE CASCADE` | Identificador del profesor |

---

### 7. `subjects`
Catálogo de materias.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador de la materia |
| `subject_name` | `VARCHAR(50)` | `NOT NULL`, `UNIQUE` | Nombre de la materia |
| `description` | `TEXT` | `NULL` | Descripción general del curso |
| `color` | `VARCHAR(20)` | `NULL`, `DEFAULT '#3357FF'` | Color identificador en tarjetas y calendario |

---

### 8. `subject_majors`
Relación N:M entre materias y carreras.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia |
| `major_id` | `INTEGER` | `FK -> majors.id`, `NOT NULL`, `ON DELETE CASCADE` | Carrera |

---

### 9. `teacher_subjects`
Relación N:M entre profesores y materias que imparten.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador |
| `teacher_id` | `INTEGER` | `FK -> teachers.id`, `NOT NULL`, `ON DELETE CASCADE` | Profesor |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia |

---

### 10. `student_subjects`
Inscripciones de alumnos en materias y registro de calificaciones (3 parciales y final).

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador de inscripción |
| `student_id` | `INTEGER` | `FK -> student.id`, `NOT NULL`, `ON DELETE CASCADE` | Alumno inscrito |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia cursada |
| `period` | `VARCHAR(30)` | `NULL`, `DEFAULT 'Fall 2023'` | Periodo escolar |
| `partial_1` | `DECIMAL(4,2)` | `NULL` | Calificación parcial 1 |
| `partial_2` | `DECIMAL(4,2)` | `NULL` | Calificación parcial 2 |
| `partial_3` | `DECIMAL(4,2)` | `NULL` | Calificación parcial 3 |
| `final_grade` | `DECIMAL(4,2)` | `NULL` | Calificación final |

---

### 11. `tasks`
Tareas asignadas dentro de una materia.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador de la tarea |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia asociada |
| `task_name` | `VARCHAR(100)` | `NOT NULL` | Título de la tarea |
| `description` | `TEXT` | `NOT NULL` | Instrucciones del profesor |
| `due_date` | `TIMESTAMP` | `NULL` | Fecha y hora límite de entrega |

---

### 12. `task_submissions`
Estado y entrega de cada tarea por alumno.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador de entrega |
| `task_id` | `INTEGER` | `FK -> tasks.id`, `NOT NULL`, `ON DELETE CASCADE` | Tarea correspondiente |
| `student_id` | `INTEGER` | `FK -> student.id`, `NOT NULL`, `ON DELETE CASCADE` | Alumno que entrega |
| `status` | `VARCHAR(20)` | `NOT NULL`, `DEFAULT 'Pending'` | Estado (`Pending`, `Submitted`, `Graded`) |
| `file_url` | `VARCHAR(255)` | `NULL` | Ruta o URL del archivo entregado |
| `submitted_at` | `TIMESTAMP` | `NULL` | Fecha y hora de entrega |

---

### 13. `schedules`
Horarios semanales de cada materia (para el componente `Calendar`).

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador del horario |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia |
| `day_of_week` | `VARCHAR(15)` | `NOT NULL` | Día (`Monday`–`Friday`) |
| `start_time` | `VARCHAR(15)` | `NOT NULL` | Hora de inicio (ej. `9:00 AM`) |
| `finish_time` | `VARCHAR(15)` | `NOT NULL` | Hora de fin (ej. `11:00 AM`) |

---

### 14. `announcements`
Avisos publicados por materia.

| Columna | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PK`, `AUTO_INCREMENT` | Identificador del aviso |
| `subject_id` | `INTEGER` | `FK -> subjects.id`, `NOT NULL`, `ON DELETE CASCADE` | Materia |
| `title` | `VARCHAR(100)` | `NOT NULL` | Título del aviso |
| `message` | `TEXT` | `NOT NULL` | Contenido del aviso |

---

## Endpoints de la API (`/api`)

| Recurso | Ruta base | Métodos soportados |
| :--- | :--- | :--- |
| Roles | `/api/roles` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Carreras | `/api/majors` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Usuarios | `/api/users` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Alumnos | `/api/students` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Directores | `/api/directors` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Profesores | `/api/teachers` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Materias | `/api/subjects` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Materias por carrera | `/api/subject-majors` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Materias por profesor | `/api/teacher-subjects` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Inscripciones y calificaciones | `/api/student-subjects` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Tareas | `/api/tasks` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Entregas de tareas | `/api/task-submissions` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Horarios | `/api/schedules` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Avisos | `/api/announcements` | `GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
