# JavaScript Experiment Lab: Practical Journal

## 1. Aim

To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects and file handling through student-record management.

## 2. Objectives

1. Create reusable functions for calculations and display.
2. Store and manipulate records using arrays.
3. Process and search text using string methods.
4. Represent student records as JavaScript objects.
5. Import and export data using JSON and browser file APIs.
6. Publish the application using GitHub Pages.

## 3. Requirements

| Item       | Requirement                        |
| ---------- | ---------------------------------- |
| Browser    | Any modern web browser             |
| Editor     | Any text editor                    |
| Account    | GitHub, for online deployment      |
| Not needed | Server, database, Node.js, library |

## 4. Project Description

The Student Record Explorer allows users to add, search and delete student records, calculate summary statistics, export JSON and import a previously exported JSON file.

```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## 5. Concepts

### 5.1 Functions

A function is a reusable block of code that performs a particular task.

### 5.2 Arrays

An array stores an ordered collection of values. The application uses `push()`, `forEach()`, `filter()`, `reduce()` and `map()`.

### 5.3 Strings

Strings represent text. `trim()` removes surrounding spaces, `toLowerCase()` standardises case and `includes()` checks for matching text.

### 5.4 Objects

An object stores related information as key-value properties.

### 5.5 File Handling

The File API reads a file selected by the user. JSON methods convert between text and data. A Blob provides downloadable content. Imported data is validated before use.

## 6. Procedure

1. Open `index.html` in a modern browser.
2. Observe the sample student records.
3. Add a student name, subject and mark.
4. Search by student name or subject.
5. Observe the record count, average and highest mark.
6. Delete a record and observe the updated results.
7. Download the records as JSON.
8. Import the saved JSON file.
9. Test an invalid file and observe the validation message.
10. Reset the sample data.

## 7. Publishing with GitHub Pages

1. Create a repository named `javascript-experiment-lab`.
2. Upload all four project files to the repository root.
3. Open **Settings**, then **Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)` folder.
6. Save and wait for deployment.

The address generally follows this pattern: `https://YOUR-USERNAME.github.io/javascript-experiment-lab/`

## 8. Expected Result

A working web application displays student records and supports adding, searching, deleting, summary calculations, JSON export and JSON import.

## 9. Test Cases

| No. | Input or Action          | Expected Output                    | Actual Output |
| --- | ------------------------ | ---------------------------------- | ------------- |
| 1   | Add a student, mark 92   | Record appears with grade A+       | Record added with grade A+; count is 6 |
| 2   | Search using "  asha  "  | Asha's record is shown             | Only the record for Asha is shown |
| 3   | Delete a record          | Count, average and highest update  | Count 5, average 72.6, highest 92 |
| 4   | Download as JSON         | A JSON file is saved               | students.json created with 5 records |
| 5   | Import the saved file    | The saved records are loaded       | 5 records loaded with a success message |
| 6   | Import an invalid file   | A validation message is shown      | Error shown; records unchanged |
| 7   | Reset sample data        | The sample records return          | 5 sample records restored |

*Results obtained in a simulated browser (jsdom).*

## 10. Viva Questions

| Question                        | Answer                                            |
| ------------------------------- | ------------------------------------------------- |
| What is a function?             | A reusable block of code that performs a task     |
| What does `filter()` return?    | A new array of the items that pass a test         |
| What does `trim()` do?          | Removes spaces from both ends of a string         |
| What is an object?              | A collection of key-value properties              |
| What does `JSON.parse()` do?    | Converts JSON text into JavaScript data           |
| What is a Blob used for here?   | To create the downloadable JSON file              |

## 11. Suggested Assessment

| Component           | Marks |
| ------------------- | ----- |
| Functions           | 10    |
| Arrays              | 10    |
| String manipulation | 10    |
| Objects             | 10    |
| File import/export  | 10    |
| **Total**           | **50** |

## 12. Extension Activities

Add editing, sorting, subject-wise averages, CSV export or browser `localStorage`.

## 13. Conclusion

The experiment demonstrates the practical use of JavaScript functions, arrays, strings and objects in a browser-based application, together with JSON file import and export. GitHub Pages makes the project accessible online without a backend server.
