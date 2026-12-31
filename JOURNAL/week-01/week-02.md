<a id="top"></a>

<div align="center">

# OBSERVATION

## Study, Installation and Execution of Web Development Tools and Frameworks

### PRACTICAL OBSERVATION JOURNAL

*Study, Installation and Execution of Web Development Tools and Frameworks*

<table>
  <tr><td><b>Name</b></td><td>Santhiya S</td></tr>
  <tr><td><b>Register Number</b></td><td>2025503554</td></tr>
</table>

</div>

---

## Contents

| No. | Section | Category |
|:---:|:--------|:---------|
| 1 | [Aim](#1-aim) | Objective |
| 2 | [Software Requirements](#2-software-requirements) | Tools list |
| 3 | [Theory and Installation Procedures](#3-theory-and-installation-procedures) | Main study |
| 3.1 | [Node.js](#31-nodejs) | Runtime Environment |
| 3.2 | [npm (Node Package Manager)](#32-npm-node-package-manager) | Package Manager |
| 3.3 | [MongoDB Community Server](#33-mongodb-community-server) | Database |
| 3.4 | [MongoDB Compass](#34-mongodb-compass) | Graphical Tool |
| 3.5 | [MongoDB Shell (mongosh)](#35-mongodb-shell-mongosh) | Command-Line Tool |
| 3.6 | [Express.js](#36-expressjs) | Backend Framework |
| 3.7 | [React.js](#37-reactjs) | Frontend Library |
| 3.8 | [Angular](#38-angular) | Frontend Framework |
| 3.9 | [Git](#39-git) | Version Control |
| 4 | [Important Commands Summary](#4-important-commands-summary) | Quick reference |
| 5 | [General Troubleshooting](#5-general-troubleshooting) | Problems and fixes |
| 6 | [Result](#6-result) | Outcome |
| 7 | [Conclusion](#7-conclusion) | Summary |

---

# 1. Aim

> To study the features, architecture, installation procedures,
> configuration, execution, and troubleshooting of software tools and
> frameworks used in modern web development.

<div align="right"><a href="#top"> Back to top</a></div>

---

# 2. Software Requirements

| No. | Software |
|:---:|:---------|
| 1 | Node.js |
| 2 | npm (Node Package Manager) |
| 3 | MongoDB Community Server |
| 4 | MongoDB Compass |
| 5 | MongoDB Shell (mongosh) |
| 6 | Express.js |
| 7 | React.js |
| 8 | Angular CLI |
| 9 | Git |
| 10 | Visual Studio Code (optional code editor) |

<div align="right"><a href="#top">Back to top</a></div>

---

# 3. Theory and Installation Procedures

## 3.1 Node.js

**Category:** Runtime Environment

### Introduction

> Node.js is an open-source, cross-platform JavaScript runtime environment
> that allows JavaScript code to execute outside a web browser. It is
> built on Google's V8 JavaScript engine. It is mainly used to develop
> server-side applications, APIs, and real-time applications.

### Features

- Uses the V8 JavaScript engine.
- Follows an event-driven architecture.
- Supports asynchronous and non-blocking I/O.
- Provides cross-platform support.
- Includes npm for package management.
- Can handle multiple concurrent connections.

### Working Principle

1. A client sends a request to the Node.js server.
2. Node.js receives the request.
3. The event loop manages asynchronous operations.
4. The required operation is completed.
5. The server sends a response to the client.

### Installation Procedure

1. Visit https://nodejs.org/.
2. Download the Windows installer.
3. Run the downloaded MSI file.
4. Accept the licence agreement.
5. Select the installation location.
6. Keep the default installation settings.
7. Click Install and complete the installation.
8. Open Command Prompt.

### Verification Commands

```cmd
node -v
npm -v
```

The installed Node.js and npm versions are displayed.

### Troubleshooting

> - If `node` or `npm` is not recognized, check the PATH environment
>     variable.
> - Close and reopen Command Prompt after installation.
> - If necessary, reinstall Node.js using the official installer.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.2 npm (Node Package Manager)

**Category:** Package Manager

### Introduction

> npm is the default package manager distributed with Node.js. It is used
> to install, manage, update, and remove JavaScript packages and project
> dependencies.

### Features

- Installs external JavaScript libraries.
- Manages project dependencies.
- Maintains package versions.
- Executes project scripts.
- Stores project information in `package.json`.

### Important Commands

```cmd
npm init -y
```

Creates a `package.json` file.

```cmd
npm install express
```

Installs the Express package.

```cmd
npm install
```

Installs dependencies listed in `package.json`.

```cmd
npm uninstall express
```

Removes the Express package.

### Troubleshooting

> - If npm is not recognized, verify Node.js installation.
> - If package installation fails, check the internet connection.
> - If dependencies are missing, run `npm install` inside the project
>     directory.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.3 MongoDB Community Server

**Category:** Database

### Introduction

> MongoDB is an open-source NoSQL document-oriented database management
> system. It stores information in flexible BSON (Binary JSON) document
> format rather than traditional relational tables.

### Main Concepts

- **Database:** A container used to store collections.
- **Collection:** A group of related documents.
- **Document:** An individual record containing data.
- **Field:** A key-value pair inside a document.
- **BSON:** Binary representation of JSON-like data.

### Example Document

```json
{
  "name": "Arun",
  "age": 20,
  "department": "CSE"
}
```

### Features

- Flexible document-based data model.
- Indexing for efficient queries.
- Aggregation operations.
- Replication and sharding support.
- Suitable for structured and semi-structured data.

### Working Principle

1. The application sends a database request.
2. MongoDB receives the request.
3. It identifies the required database and collection.
4. The requested operation is performed.
5. The result is returned to the application.

### Installation Procedure

1. Visit https://www.mongodb.com/try/download/community.
2. Select MongoDB Community Server.
3. Choose Windows as the operating system.
4. Download the MSI installer.
5. Run the installer.
6. Select Complete installation.
7. Configure MongoDB as a Windows Service.
8. Complete the installation.

### Verification Command

```cmd
mongod --version
```

### Troubleshooting

> - If `mongod` is not recognized, add the MongoDB Server `bin`
>     directory to PATH.
> - If the server does not start, check the MongoDB Windows service.
> - If the connection fails, verify that the local server is running on
>     port `27017`.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.4 MongoDB Compass

**Category:** Graphical Tool

### Introduction

> MongoDB Compass is a graphical user interface (GUI) tool used to
> interact with MongoDB databases. It allows users to view, create,
> modify, and manage databases without performing every operation through
> the command line.

### Features

- Displays databases and collections.
- Allows insertion, updating, and deletion of documents.
- Supports query execution.
- Provides visual data exploration.
- Supports index management.
- Helps analyse database information.

### Working Principle

1. Open MongoDB Compass.
2. Enter the MongoDB connection string.
3. Connect to the database server.
4. Select the required database.
5. View and manage collections and documents.

### Installation Procedure

1. Visit https://www.mongodb.com/products/tools/compass.
2. Select the Windows version.
3. Download the installer.
4. Run the downloaded installer.
5. Complete the installation.
6. Open MongoDB Compass.
7. Enter the connection string:

```text
mongodb://127.0.0.1:27017
```

8. Click **Connect**.

### Troubleshooting

> - If the connection fails, check whether MongoDB Server is running.
> - Verify the connection string.
> - Check whether port `27017` is available.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.5 MongoDB Shell (mongosh)

**Category:** Command-Line Tool

### Introduction

> MongoDB Shell, also called `mongosh`, is an interactive command-line
> interface used to communicate with MongoDB databases. It allows users to
> execute database commands, perform CRUD operations, and manage database
> information.

### Features

- Provides direct database interaction.
- Supports JavaScript-based commands.
- Allows database administration.
- Supports CRUD operations.
- Helps test database queries.

### Installation Procedure

1. Visit https://www.mongodb.com/try/download/shell.
2. Select Windows.
3. Download the MongoDB Shell installer.
4. Install the software.
5. Locate the `mongosh.exe` executable.
6. Add the directory containing `mongosh.exe` to the PATH environment
    variable.
7. Open a new Command Prompt.

### Verification Command

```cmd
mongosh --version
```

### Connecting to MongoDB

```cmd
mongosh
```

### Important Database Commands

```javascript
show dbs
```

Displays available databases.

```javascript
use studentDB
```

Selects the `studentDB` database.

```javascript
db.students.insertOne({
    name: "Arun",
    age: 20
})
```

Inserts a document into the students collection.

```javascript
db.students.find()
```

Displays documents in the collection.

### Troubleshooting

> - If `mongosh` is not recognized, verify the PATH configuration.
> - If `mongosh.exe` cannot be found, search for it using Windows File
>     Explorer.
> - If the database connection fails, check whether MongoDB Server is
>     running.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.6 Express.js

**Category:** Backend Framework

### Introduction

> Express.js is a lightweight and flexible web application framework built
> on Node.js. It is mainly used for developing backend applications, web
> servers, and RESTful APIs. Express simplifies HTTP request handling,
> routing, middleware processing, and server-side application development.

### Features

- Simple and flexible routing.
- Middleware support.
- HTTP request and response handling.
- REST API development.
- Database integration.
- Error-handling mechanisms.

### Architecture and Working Principle

Express.js follows a request-response architecture. A client sends an
HTTP request to the server. Express receives the request, processes it
through the appropriate route and middleware, executes application
logic, and sends a response to the client.

### Installation Procedure

1. Open Command Prompt.
2. Create a project directory:

```cmd
mkdir express-demo
```

3. Navigate into the directory:

```cmd
cd express-demo
```

4. Initialize the Node.js project:

```cmd
npm init -y
```

5. Install Express.js:

```cmd
npm install express
```

### Program

Create a file named `index.js`.

```javascript
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello! Express Server is Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

### Execution

```cmd
node index.js
```

Open the browser and enter:

`http://localhost:3000`

### Expected Output

> `Hello! Express Server is Running`

### Troubleshooting

> - If Express cannot be found, execute `npm install express` inside the
>     project directory.
> - If the port is already in use, select another available port.
> - If the browser cannot connect, check whether the server is running.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.7 React.js

**Category:** Frontend Library

### Introduction

> React is an open-source JavaScript library developed by Meta for
> building interactive and dynamic user interfaces. It follows a
> component-based architecture in which an application is divided into
> smaller, reusable components.

### Features

- Component-based architecture.
- JSX syntax for writing UI elements.
- Virtual DOM for efficient UI updates.
- One-way data flow.
- Reusable components.
- State and props management.
- React Hooks for managing component behaviour.

### Component-Based Architecture

A React application consists of reusable components. Each component
represents a part of the user interface. For example, a website may
contain Header, Navigation, Login, Dashboard, and Footer components.

### Working Principle

1. React creates UI components.
2. Components describe the user interface.
3. When data changes, React compares the new UI representation with the
    previous one.
4. React updates the necessary parts of the browser DOM.

### Installation Procedure

1. Ensure Node.js and npm are installed.
2. Open Command Prompt.
3. Create a React project using Vite:

```cmd
npm create vite@latest react-demo
```

4. Select React as the framework.
5. Select JavaScript as the variant.
6. Navigate into the project directory:

```cmd
cd react-demo
```

7. Install dependencies:

```cmd
npm install
```

8. Start the development server:

```cmd
npm run dev
```

### Expected Output

> The terminal displays a local development URL, usually:
>
> `http://localhost:5173/`
>
> Open this URL in a browser to view the React application.

### Troubleshooting

> - If npm is not recognized, verify Node.js installation.
> - If dependencies are missing, execute `npm install`.
> - If the port is occupied, Vite may provide another available port.
> - If file watcher errors occur on a mapped drive, try running the
>     project from a local drive and verify whether the application opens.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.8 Angular

**Category:** Frontend Framework

### Introduction

> Angular is an open-source, TypeScript-based frontend web application
> framework maintained by Google. It is used to develop structured,
> scalable, and dynamic web applications. Angular provides built-in
> features such as routing, forms, dependency injection, services, and
> data binding.

### Features

- Component-based architecture.
- TypeScript support.
- Data binding.
- Dependency injection.
- Built-in routing.
- Form handling.
- Services for reusable application logic.
- Support for scalable application development.

### Angular Architecture

Angular applications are structured around components, templates,
services, and dependency injection.

Components control the application interface and behaviour. Templates
define the displayed HTML content. Services contain reusable logic and
data operations. Dependency injection provides the required services to
components.

### Working Principle

1. Angular initializes the application.
2. Components control different parts of the user interface.
3. Templates define the application view.
4. Data binding connects component data with the view.
5. Services handle reusable operations.
6. The application displays the updated content in the browser.

### Installation Procedure

1. Ensure Node.js, npm, and Git are installed.
2. Open Command Prompt.
3. Install Angular CLI globally:

```cmd
npm install -g @angular/cli
```

4. Verify the Angular CLI installation:

```cmd
ng version
```

5. Create a new Angular project:

```cmd
ng new angular-demo
```

6. Select the required project configuration options.
7. Navigate into the project directory:

```cmd
cd /d Z:\angular-demo
```

8. Start the development server:

```cmd
ng serve
```

### Expected Output

> The terminal displays:
>
> ```text
> Application bundle generation complete.
>
> Watch mode enabled.
>
> Local: http://localhost:4200/
> ```
>
> Open `http://localhost:4200/` in a browser to view the Angular
> application.

### Troubleshooting

> Initially, the following error occurred:
>
> ```text
> Error: spawn git ENOENT
> ```
>
> This error occurred because Git was not installed or was not available
> in the system PATH.
>
> **Solution:**
>
> 1. Download Git for Windows.
> 2. Install Git using the default installation settings.
> 3. Close and reopen Command Prompt.
> 4. Verify Git using `git --version`.
> 5. Check whether the Angular project folder already exists.
> 6. Navigate into the existing project and execute `ng serve`.
>
> The Angular project files and dependencies had already been created
> before the error occurred. Therefore, the existing project was used
> instead of creating it again.

<div align="right"><a href="#top">Back to top</a></div>

---

## 3.9 Git

**Category:** Version Control

### Introduction

> Git is a free and open-source distributed version control system used to
> track changes in source code. It helps developers maintain project
> history, manage different versions, and collaborate with other
> developers.

### Features

- Tracks file changes.
- Maintains project history.
- Supports branching and merging.
- Allows distributed development.
- Supports collaboration.
- Helps manage source code versions.

### Important Concepts

- **Repository:** Stores project files and their version history.
- **Commit:** Records a set of changes.
- **Branch:** Creates a separate development line.
- **Merge:** Combines changes from different branches.
- **Clone:** Copies a remote repository.
- **Push:** Uploads local commits to a remote repository.
- **Pull:** Retrieves and integrates remote changes.

### Installation Procedure

1. Visit https://git-scm.com/install/windows.
2. Download Git for Windows.
3. Run the installer.
4. Follow the installation wizard.
5. Keep the default settings.
6. Complete the installation.
7. Close and reopen Command Prompt.

### Verification Command

```cmd
git --version
```

### Basic Git Commands

```cmd
git init
```

Initializes a Git repository.

```cmd
git status
```

Displays the current repository status.

```cmd
git add .
```

Stages project changes.

```cmd
git commit -m "Initial commit"
```

Creates a commit.

```cmd
git log
```

Displays commit history.

### Troubleshooting

> Initially, the following error occurred:
>
> ```text
> 'git' is not recognized as an internal or external command
> ```
>
> **Solution:**
>
> 1. Download and install Git for Windows.
> 2. Ensure Git is added to PATH.
> 3. Open a new Command Prompt.
> 4. Execute `git --version` to verify installation.
>
> Git was successfully installed and verified.

<div align="right"><a href="#top">Back to top</a></div>

---

# 4. Important Commands Summary

### Node.js

```cmd
node -v
npm -v
```

### MongoDB

```cmd
mongod --version
mongosh --version
mongosh
```

### MongoDB Database Operations

```javascript
show dbs
use studentDB
db.students.find()
```

### Express.js

```cmd
npm init -y
npm install express
node index.js
```

### React.js

```cmd
npm create vite@latest react-demo
npm install
npm run dev
```

### Angular

```cmd
npm install -g @angular/cli
ng version
ng new angular-demo
ng serve
```

### Git

```cmd
git --version
git init
git status
git add .
git commit -m "Initial commit"
```

<div align="right"><a href="#top">Back to top</a></div>

---

# 5. General Troubleshooting

| # | Problem | Solution |
|:-:|:--------|:---------|
| 1 | **Command Not Recognized** | Check the installation directory and PATH environment variable. |
| 2 | **Package Installation Failure** | Check the internet connection and run the appropriate npm install command. |
| 3 | **Port Already in Use** | Use another available port or stop the process occupying the port. |
| 4 | **Server Connection Failure** | Verify that the development server or database service is running. |
| 5 | **Missing Dependencies** | Run `npm install` inside the correct project directory. |
| 6 | **Git Error** | Install Git and reopen Command Prompt. |
| 7 | **Project Creation Failure** | Check whether the project folder already exists before recreating it. |

<div align="right"><a href="#top"> Back to top</a></div>

---

# 6. Result

> Thus, the features, architecture, working principles, installation
> procedures, execution methods, and troubleshooting techniques of
> Node.js, npm, MongoDB Community Server, MongoDB Compass, MongoDB Shell,
> Express.js, React.js, Angular, and Git were studied successfully.
>
> The Express.js, React.js, and Angular development servers were executed
> successfully, and their respective applications were accessed through
> web browsers using localhost URLs.

# 7. Conclusion

> This practical study provided knowledge about modern web development
> tools and technologies. It helped understand the differences between
> runtime environments, package managers, databases, backend frameworks,
> frontend libraries, frontend frameworks, graphical tools, command-line
> tools, and version control systems. It also provided practical
> experience in software installation, project creation, server execution,
> and troubleshooting.

<div align="right"><a href="#top"> Back to top</a></div>

---

<div align="center">

 **PRACTICAL OBSERVATION JOURNAL**

*Study, Installation and Execution of Web Development Tools and Frameworks*

</div>
