# Full Stack Development: Tools and Techniques

## 1. Introduction

**Full stack development** is the building of a complete web application: the user interface (front end), the server logic (back end), the database, and the infrastructure that runs them.

### How a request flows

```mermaid
flowchart LR
    U[User / Browser] -->|HTTPS request| F[Front End]
    F -->|API call| B[Back End]
    B -->|Query| D[(Database)]
    D -->|Data| B
    B -->|JSON response| F
    F -->|Rendered page| U
```

### Three-tier architecture

```text
+--------------+-----------------------------+------------------------------+
| Tier         | Responsibility              | Examples                     |
+==============+=============================+==============================+
| Presentation | What the user sees and does | HTML, CSS, React             |
+--------------+-----------------------------+------------------------------+
| Application  | Business rules and security | Node.js, Django, Spring Boot |
+--------------+-----------------------------+------------------------------+
| Data         | Storage and retrieval       | PostgreSQL, MongoDB          |
+--------------+-----------------------------+------------------------------+
```

## 2. Front-End Tools

```text
+-------------------------+-------------------------+--------------------------+
| Category                | Tools                   | Purpose                  |
+=========================+=========================+==========================+
| Core languages          | HTML5, CSS3,            | Structure, style,        |
|                         | JavaScript, TypeScript  | behaviour, type safety   |
+-------------------------+-------------------------+--------------------------+
| Frameworks and          | React, Angular, Vue,    | Component-based          |
| libraries               | Svelte                  | interfaces               |
+-------------------------+-------------------------+--------------------------+
| Meta-frameworks         | Next.js, Nuxt,          | Routing and server       |
|                         | SvelteKit               | rendering                |
+-------------------------+-------------------------+--------------------------+
| Styling                 | Tailwind CSS,           | Faster, consistent       |
|                         | Bootstrap, Sass         | design                   |
+-------------------------+-------------------------+--------------------------+
| State management        | Redux Toolkit, Zustand, | Sharing data between     |
|                         | Pinia                   | components               |
+-------------------------+-------------------------+--------------------------+
| Build tools             | Vite, Webpack, esbuild  | Bundling and             |
|                         |                         | optimisation             |
+-------------------------+-------------------------+--------------------------+
```

## 3. Front-End Techniques

```text
+------------------------+-----------------------------------------------------+
| Technique              | What to do                                          |
+========================+=====================================================+
| Responsive design      | Use flexible grids and media queries for any screen |
|                        | size                                                |
+------------------------+-----------------------------------------------------+
| Component-based design | Split the interface into small reusable parts       |
+------------------------+-----------------------------------------------------+
| Accessibility          | Use semantic HTML, keyboard support, alt text and   |
|                        | good contrast (WCAG)                                |
+------------------------+-----------------------------------------------------+
| Performance            | Apply lazy loading, code splitting, image           |
|                        | compression and caching                             |
+------------------------+-----------------------------------------------------+
| Rendering strategies   | Choose where the HTML is built (see next table)     |
+------------------------+-----------------------------------------------------+
```

```text
+-------------------------+-------------------------+--------------------------+
| Strategy                | Where HTML is built     | Best for                 |
+=========================+=========================+==========================+
| CSR (client-side)       | In the browser          | Dashboards               |
+-------------------------+-------------------------+--------------------------+
| SSR (server-side)       | On the server, per      | Personalised, search-    |
|                         | request                 | friendly pages           |
+-------------------------+-------------------------+--------------------------+
| SSG (static generation) | At build time           | Blogs, documentation     |
+-------------------------+-------------------------+--------------------------+
```

## 4. Back-End Tools

```text
+-------------------------+-------------------------+--------------------------+
| Language                | Frameworks              | Strength                 |
+=========================+=========================+==========================+
| JavaScript / TypeScript | Express, NestJS,        | One language across the  |
|                         | Fastify                 | stack                    |
+-------------------------+-------------------------+--------------------------+
| Python                  | Django, Flask, FastAPI  | Readability, rapid       |
|                         |                         | development              |
+-------------------------+-------------------------+--------------------------+
| Java                    | Spring Boot             | Large enterprise systems |
+-------------------------+-------------------------+--------------------------+
| C#                      | ASP.NET Core            | Performance, Microsoft   |
|                         |                         | ecosystem                |
+-------------------------+-------------------------+--------------------------+
| PHP                     | Laravel                 | Web applications and CMS |
|                         |                         | work                     |
+-------------------------+-------------------------+--------------------------+
| Go                      | Gin, Echo               | Concurrency and speed    |
+-------------------------+-------------------------+--------------------------+
```

## 5. Back-End Techniques

### REST API design

```text
+--------+------------------+--------------------+
| Method | Action           | Example            |
+========+==================+====================+
| GET    | Read             | GET /students      |
+--------+------------------+--------------------+
| POST   | Create           | POST /students     |
+--------+------------------+--------------------+
| PUT    | Replace          | PUT /students/7    |
+--------+------------------+--------------------+
| PATCH  | Partially update | PATCH /students/7  |
+--------+------------------+--------------------+
| DELETE | Remove           | DELETE /students/7 |
+--------+------------------+--------------------+
```

Common status codes: `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `500` Server Error.

### Example endpoint (Node.js and Express)

```javascript
const express = require("express");
const app = express();
app.use(express.json());

const students = [];

app.get("/students", (req, res) => res.json(students));

app.post("/students", (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "name is required" });
  }
  const student = { id: students.length + 1, name: name.trim() };
  students.push(student);
  res.status(201).json(student);
});

app.listen(3000);
```

### Other key techniques

```text
+-----------------------+------------------------------------------------------+
| Technique             | Details                                              |
+=======================+======================================================+
| Architecture patterns | MVC, layered architecture, microservices, serverless |
+-----------------------+------------------------------------------------------+
| API styles            | REST, GraphQL, gRPC, WebSockets for real-time        |
|                       | communication                                        |
+-----------------------+------------------------------------------------------+
| Middleware            | Handles logging, authentication and errors in one    |
|                       | place                                                |
+-----------------------+------------------------------------------------------+
| Background jobs       | Message queues such as RabbitMQ or Kafka handle slow |
|                       | tasks                                                |
+-----------------------+------------------------------------------------------+
```

## 6. Databases

```text
+------------------+-----------------------------+-----------------------------+
| Type             | Tools                       | Use when                    |
+==================+=============================+=============================+
| Relational (SQL) | PostgreSQL, MySQL, SQLite   | Data is structured and      |
|                  |                             | related                     |
+------------------+-----------------------------+-----------------------------+
| Document (NoSQL) | MongoDB                     | Data structure is flexible  |
+------------------+-----------------------------+-----------------------------+
| Key-value        | Redis                       | Caching and sessions        |
+------------------+-----------------------------+-----------------------------+
| ORM / ODM        | Prisma, Sequelize,          | Working with data as code   |
|                  | Hibernate, Mongoose         | objects                     |
+------------------+-----------------------------+-----------------------------+
```

```text
+---------------------+-----------------------------------------+
| Technique           | Purpose                                 |
+=====================+=========================================+
| Normalisation       | Reduces duplicate data                  |
+---------------------+-----------------------------------------+
| Indexing            | Speeds up searches                      |
+---------------------+-----------------------------------------+
| Transactions (ACID) | Keep data consistent                    |
+---------------------+-----------------------------------------+
| Migrations          | Track changes to the database structure |
+---------------------+-----------------------------------------+
| Pagination          | Returns large results in smaller parts  |
+---------------------+-----------------------------------------+
| Regular backups     | Allow recovery after data loss          |
+---------------------+-----------------------------------------+
```

```sql
CREATE TABLE students (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);
```

## 7. Popular Technology Stacks

```text
+--------------+----------------------------------------+
| Stack        | Components                             |
+==============+========================================+
| MERN         | MongoDB, Express, React, Node.js       |
+--------------+----------------------------------------+
| MEAN         | MongoDB, Express, Angular, Node.js     |
+--------------+----------------------------------------+
| LAMP         | Linux, Apache, MySQL, PHP              |
+--------------+----------------------------------------+
| Django stack | Django, PostgreSQL, React or templates |
+--------------+----------------------------------------+
| Java stack   | Spring Boot, MySQL, Angular or React   |
+--------------+----------------------------------------+
```

## 8. Security Techniques

```text
+-----------------------------------+------------------------------------------+
| Threat                            | Prevention                               |
+===================================+==========================================+
| SQL injection                     | Parameterised queries                    |
+-----------------------------------+------------------------------------------+
| Cross-site scripting (XSS)        | Escape output, Content Security Policy   |
+-----------------------------------+------------------------------------------+
| Cross-site request forgery (CSRF) | Anti-CSRF tokens, SameSite cookies       |
+-----------------------------------+------------------------------------------+
| Stolen passwords                  | Hash with Argon2 or bcrypt, add multi-   |
|                                   | factor login                             |
+-----------------------------------+------------------------------------------+
| Data interception                 | HTTPS everywhere                         |
+-----------------------------------+------------------------------------------+
| Broken access control             | Check permissions on the server for      |
|                                   | every request                            |
+-----------------------------------+------------------------------------------+
```

**Authentication** confirms who a user is. **Authorisation** decides what they may do. Common methods are sessions, JSON Web Tokens (JWT) and OAuth 2.0 with OpenID Connect. Keep secrets out of source code. The OWASP Top 10 is the standard reference for web risks.
