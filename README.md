# EduDash Frontend 🎓

EduDash is a premium, modern Student Management Dashboard built with React, Vite, and Apollo Client. It serves as the frontend interface for the EduDash GraphQL backend, providing a sleek, responsive, and intuitive user experience for managing student records.

## Project Overview

The EduDash frontend was designed with a focus on UI/UX excellence, featuring a custom glassmorphism aesthetic, smooth micro-animations, and a highly responsive layout. It seamlessly connects to a GraphQL backend to perform real-time CRUD operations on student data, complete with advanced filtering, searching, and analytics capabilities.

## Features

- **Dashboard Analytics**: View key metrics such as total students, unique departments, average CGPA, and top students at a glance.
- **Advanced Filtering**: Filter students by department, search by name, or toggle a view for "Top Students" (CGPA > 8).
- **Full CRUD Operations**: Create, Read, Update, and Delete student records with intuitive, animated modals.
- **Premium UI/UX**: Custom CSS-based design system featuring a slate/indigo palette, layered shadows, and glassmorphism (frosted glass) elements.
- **Toast Notifications**: Built-in context-driven toast notifications for success and error states.

## Technologies Used

- **Framework**: React 19 + Vite
- **Data Fetching**: Apollo Client (GraphQL)
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Styling**: Vanilla CSS (Custom Design System without external CSS frameworks)

## Folder Structure

```
src/
├── api/                  # GraphQL queries and mutations (e.g., queries.js, mutations.js)
├── components/           # Reusable UI components (Button, Input, Modal, Table, Loader)
├── features/             # Feature-based modules
│   └── students/         # Student-specific components, hooks, and pages
├── layouts/              # Page layout wrappers (DashboardLayout)
├── lib/                  # Library configurations (apolloClient.js)
├── styles/               # Custom CSS Design System
│   ├── global.css        # Variables, typography, colors, utilities
│   ├── layout.css        # Sidebar, Header, Main Content structure
│   └── components.css    # Specific component styles
├── App.jsx               # Main application router
└── main.jsx              # React entry point
```

## UI Architecture

The UI architecture avoids heavy frameworks like Tailwind or Bootstrap in favor of a highly optimized, custom CSS system (`global.css`, `layout.css`, `components.css`). This ensures maximum control over the "premium" aesthetic, allowing for custom layered shadows (`--shadow-md`, `--shadow-lg`), precise typography (`Outfit` and `Inter` fonts), and fluid hover states.

Components are modularized in `src/components/` and are strictly presentational. Business logic is extracted into custom hooks (e.g., `useStudents.js`) inside feature folders.

## Apollo Client Configuration

Apollo Client is configured in `src/lib/apolloClient.js`. It utilizes `InMemoryCache` with a type policy setup to ensure efficient cache merging. The GraphQL API endpoint is dynamically loaded from environment variables to support multiple deployment environments.

## Routing

Routing is managed by `react-router-dom` in `App.jsx`.
- `/` - Redirects to `/students`
- `/students` - The main student management dashboard.
Routes are wrapped within `DashboardLayout`, providing a persistent sidebar and top navigation header.

## Environment Variables

The application relies on environment variables for API configuration. See `.env.example` for reference.

```env
VITE_GRAPHQL_API_URL=http://localhost:4000/graphql
```

## Installation

1. Clone the repository.
2. Navigate to the frontend directory: `cd Graphql_Front_End`
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser to `http://localhost:5173`.

## Connecting with Backend

Ensure the EduDash GraphQL backend (`Graphql_Basic`) is running locally on port 4000. If your backend is hosted elsewhere, update the `VITE_GRAPHQL_API_URL` in your `.env` file to point to the correct deployed GraphQL endpoint.

## Responsive Design

The dashboard is fully responsive across all device sizes:
- **Desktop**: Full sidebar navigation with expanded data tables.
- **Tablet**: Collapsed layout with optimized padding.
- **Mobile**: The sidebar transforms into a slide-out drawer accessible via a hamburger menu in the sticky top header.

## Screenshots

*(Placeholder for UI Screenshots)*
- Dashboard Overview
- Add Student Modal
- Mobile Responsive View

## Future Improvements

- Add pagination or infinite scrolling for large student datasets.
- Implement GraphQL subscriptions for real-time dashboard updates.
- Add comprehensive unit tests using Vitest and React Testing Library.
- Introduce Dark Mode support leveraging the existing CSS variable structure.

## License

ISC License
