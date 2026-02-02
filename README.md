# 🚀 ALX Social Media Feed (Nexus Project)

Welcome to the **ALX Social Media Feed**, a cutting-edge social media application built as part of the Nexus Project. This application is designed to deliver a seamless, interactive, and visually stunning user experience, meeting professional standards for functionality, code quality, and design.

## 🌟 Project Overview

This project is a full-stack social media application that allows users to connect, share thoughts, and engage with content. It leverages the power of **Next.js** for the frontend and backend, integrated with **GraphQL** for efficient data fetching and **MongoDB** for robust data persistence.

### Key Features
- **🔐 Secure Authentication**: Robust user registration and login system using `NextAuth.js` and `bcrypt` for password hashing.
- **📝 Dynamic Feed**: Real-time social media feed powered by GraphQL queries.
- **➕ Create Posts**: Users can easily create and share new posts.
- **👤 User Profiles**: Dedicated profile pages to view user information and activity.
- **🎨 Modern UI/UX**: A responsive and accessible interface built with **Tailwind CSS**, featuring dark mode support and smooth transitions.
- **📱 Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack & Tools

This project utilizes industry-standard libraries and frameworks to ensure scalability, performance, and best practices.

### Core Frameworks
- **[Next.js 15+](https://nextjs.org/)**: The React Framework for the Web (App Router).
- **[React 19](https://react.dev/)**: The library for web and native user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: Strongly typed programming language that builds on JavaScript.

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[React Icons](https://react-icons.github.io/react-icons/)**: Popular icons for React projects.

### Backend & API
- **[GraphQL](https://graphql.org/)**: A query language for APIs.
- **[Apollo Server](https://www.apollographql.com/docs/apollo-server/)**: A spec-compliant GraphQL server.
- **[Apollo Client](https://www.apollographql.com/docs/react/)**: A comprehensive state management library for JavaScript that enables you to manage both local and remote data with GraphQL.

### Database & ODM
- **[MongoDB](https://www.mongodb.com/)**: A document-oriented NoSQL database.
- **[Mongoose](https://mongoosejs.com/)**: Elegant modeling for asynchronous network applications (Node.js & MongoDB).

### Utilities
- **clsx / tailwind-merge**: For conditional and merging of class names.
- **date-fns**: Modern JavaScript date utility library.

---

## 📂 Project Structure

The project follows a modular and scalable directory structure:

```bash
alx-social-media-feed/
├── app/                  # Next.js App Router pages and layouts
│   ├── api/              # Backend API routes (GraphQL endpoint)
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   ├── profile/          # User profile page
│   ├── post/             # Post related pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page (Feed)
├── components/           # Reusable UI components
├── context/              # React Context providers
├── lib/                  # Library code (Database connection, GraphQL schema)
├── models/               # Mongoose database models
├── public/               # Static assets
└── types/                # TypeScript type definitions
```

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites
Ensure you have the following installed on your system:
- **Node.js**: (v18 or higher recommended)
- **npm** or **yarn**: Package manager.
- **MongoDB**: A local or cloud instance (e.g., MongoDB Atlas).

### Installation & Setup

1.  **Fork and Clone the Repository**
    To start working on this project, fork the repository to your own GitHub account and then clone it locally:
    ```bash
    git clone https://github.com/Temi-Michael/nexus-socialfeed.git
    cd nexus-socialfeed
    ```

2.  **Install Dependencies**
    Install the necessary packages using npm:
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env.local` file in the root directory and add your environment variables. You can use the provided `.env` as a reference.
    ```bash
    cp .env .env.local
    ```
    Open `.env.local` and configure your database connection:
    ```env
    DATABASE_URL="mongodb://localhost:27017/alx-social-media-feed"
    # Add other necessary variables (e.g., NEXTAUTH_SECRET, NEXTAUTH_URL)
    ```

4.  **Start the Development Server**
    Run the following command to start the Next.js development server:
    ```bash
    npm run dev
    ```

    OPEN [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🤝 How to Reuse / Contribute

This project is built to be easily reusable and extensible.

1.  **Forking**: Click the "Fork" button at the top right of the repository page.
2.  **Branching**: Create a new branch for your feature or fix.
    ```bash
    git checkout -b feature/AmazingFeature
    ```
3.  **Committing**: Commit your changes with meaningful messages.
    ```bash
    git commit -m 'Add some AmazingFeature'
    ```
4.  **Pushing**: Push to the branch.
    ```bash
    git push origin feature/AmazingFeature
    ```
5.  **Pull Request**: Open a Pull Request from your repository to the main repository.

---

## ✅ Best Practices & Quality Assurance

- **Code Quality**: We strictly follow ESLint rules and TypeScript best practices to ensure clean, maintainable code.
- **Security**: Inputs are validated, and sensitive data (like passwords) is hashed.
- **Performance**: Images are optimized, and components are dynamically imported where applicable.

---

## 📄 License

This project is open-source and available under the MIT License.

---

*Made with ❤️ by Temi-Michael*
