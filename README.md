# Student Management System

## Overview

Ever felt like keeping track of student records manually was a bit of a chore? This project offers a simple, web-based solution to manage student information effortlessly. It lets you add new students, view a complete list, make updates, and even remove records, all through a friendly interface.

## Description

This project is a clean and efficient web application designed to simplify student data management. Built with React, it provides a responsive and intuitive user experience for administrators to maintain student details, ensuring information is organized and easily accessible.

## Installation

To get this project up and running on your local machine, follow these steps:

1.  **Clone the Repository**

    ```bash
    git clone ssh://git@ssh.github.com:443/Abraham-Samuel/user-lms.git
    cd user-lms
    ```

2.  **Install Dependencies**

    This project uses `pnpm` as its package manager. If you don't have it, you can install it globally via npm:
    `npm install -g pnpm`

    Then, install the project dependencies:

    ```bash
    pnpm install
    ```

3.  **Start the Development Server**

    ```bash
    pnpm run dev
    ```

    This will start the Vite development server, and you can access the application in your browser, usually at `http://localhost:5173`.

## Usage

Once you've started the application, you'll land on the dashboard where you can see all registered students.

*   **View Students**: The main dashboard displays a table of all students, showing their name, email, and phone number.
*   **Add New Student**: Click the "Add New Student" button in the header. You'll be taken to a form where you can enter new student details.
*   **Edit Student**: In the student table, click the "Edit" button next to any student's record. This will take you to an edit form pre-filled with their current information. Make your changes and save.
*   **Delete Student**: To remove a student, click the "Delete" button next to their record in the table.
*   **Search**: Use the search bar to quickly find students by typing in parts of their name or email address.

*(No screenshots were found in the project directory.)*

## Features

*   **Student Dashboard**: A central place to view all student records.
*   **Add Student Functionality**: Easily register new students with their name, email, and phone number.
*   **Edit Student Details**: Update existing student information as needed.
*   **Delete Student Records**: Remove student entries from the system.
*   **Search and Filter**: Quickly find students by name or email using the integrated search bar.
*   **Client-Side Data Persistence**: Student data is stored locally in your browser, so your changes remain even after closing the tab (though it's not a full backend solution).
*   **Responsive Design**: The application looks good and works well on various screen sizes, from desktops to mobile devices.

## Technologies Used

| Technology         | Description                                   |
| :----------------- | :-------------------------------------------- |
| [![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/) | A JavaScript library for building user interfaces. |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/) | A fast build tool for modern web projects. |
| [![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/) | Declarative routing for React.js. |
| [![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/) | Fast, disk space efficient package manager. |
| [![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/) | Pluggable JavaScript linter. |

## Contributing

We'd love for you to contribute to this project! If you have suggestions for improvements, new features, or find any bugs, please feel free to:

1.  **Fork the repository.**
2.  **Create a new branch** for your feature or bug fix (`git checkout -b feature/your-feature-name`).
3.  **Make your changes.**
4.  **Commit your changes** with a clear and concise message (`git commit -m 'feat: Add new student search functionality'`).
5.  **Push your branch** (`git push origin feature/your-feature-name`).
6.  **Open a Pull Request** to the `main` branch.

Please ensure your code adheres to the existing style and conventions.

## License

This project is licensed under the MIT License.

## Author Info

*   **LinkedIn**: [Abraham Samuel](https://linkedin.com/in/abrahamsamuel567)
*   **X (Twitter)**: [@EbubeStrong21](https://x.com/EbubeStrong21)

---

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)