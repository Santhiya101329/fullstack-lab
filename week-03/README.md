# 🎓 Student Record Explorer

A browser-based student record management application developed using **HTML, CSS, and JavaScript**. It enables users to add, search, and delete student records, calculate academic statistics, and import or export data using JSON.

The application runs entirely in the browser without requiring a server, database, Node.js, or external libraries. It is deployed using **GitHub Pages**.

## 📚 What I Learned

- **Functions:** Developed reusable logic using `getGrade(mark)`, summary calculation functions, and UI refresh helpers.
- **Arrays:** Stored student records and practiced `push()`, `forEach()`, `filter()`, `reduce()`, and `map()`.
- **Strings:** Used `trim()`, `toLowerCase()`, and `includes()` for text normalization and record searching.
- **Objects:** Represented student records using JavaScript objects with `{ id, name, subject, mark }` properties.
- **File Handling:** Implemented JSON export using `Blob` and `JSON.stringify()`, and JSON import and validation using `file.text()` and `JSON.parse()`.
- **UI & Deployment:** Designed a responsive single-page interface with a dark burgundy and espresso coffee theme and published it using GitHub Pages.

## 📁 Project Structure

```text
javascript-experiment-lab/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Run Locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

No additional installation or setup is required.

## 🌐 GitHub Pages Deployment

To publish the application:

1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all project files to the repository root.
3. Navigate to **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder.
6. Click **Save** and wait for deployment to complete.

**Live Website URL:**

```text
https://YOUR-USERNAME.github.io/javascript-experiment-lab/
```

Replace `YOUR-USERNAME` with your GitHub username.

## ✨ Features & Extension Ideas

### ✅ Implemented Features

- Add new student records.
- Search records by student name or subject.
- Delete existing student records.
- Display total students, average marks, and highest marks.
- Automatically generate grades.
- Export student records as JSON.
- Import JSON files with data validation.
- Reset records to the original sample data.

### 💡 Optional Extension Ideas

- Edit existing student records.
- Sort records by name or marks.
- Calculate subject-wise averages.
- Export records as CSV.
- Store records using browser `localStorage`.
