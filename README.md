# User Management Dashboard

A modern, responsive user management system built with Next.js 15, React, and Tailwind CSS.

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd frontend-test
    ```

2.  **Install dependencies**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

4.  **Open the application**
    Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architectural Decisions

### 1. Framework & Routing

- **Next.js 15 (App Router)**: Leveraged for its robust server-side rendering capabilities, nested layouts, and route groups.
- **Route Groups `(dashboard)`**: Used to isolate the Dashboard Layout (Sidebar + Header) from public pages (Login/Register) and the standalone Profile page.
- **Server vs. Client Components**:
  - **Server Components** default for pages to handle data fetching and metadata.
  - **Client Components** extracted for interactive elements (Forms, Data Tables) to minimize hydration cost.

### 2. Styling & Theming

- **Tailwind CSS v4**: Utilized for utility-first styling with a custom configuration to enforce the dark theme palette (`bg-[#101622]`).
- **Shadcn UI**: Adopted for accessible, reusable components (Buttons, Inputs, Cards) built on Radix UI primitives.

### 3. State Management

- **React Query**: Used for data fetching, caching, and state management of asynchronous user data.
- **TanStack Table**: Powered the complex data table functionalities including pagination and sorting without bloat.
- **URL State**: Search params are likely used for bookmarkable states (e.g., search queries).

### 4. Authentication (Simulation)

- **Middleware**: Protected routes (`/users`) using `auth_token` cookies.
- **LocalStorage**: Used to persist "session" data on the client side to mimic a real logged-in user experience without a backend.

## ⚖️ Trade-offs Made

### 1. Mock Data vs. Real Backend

- **Decision**: Used `jsonplaceholder` and local mock services.
- **Trade-off**: Development speed was prioritized over real data persistence. User creation is "local-only" (localStorage) and does not persist across different browsers/devices.

### 2. Client-Side Filtering

- **Decision**: Implemented search and filtering within the `DataTable` component.
- **Trade-off**: Excellent performance for small datasets (<1000 records) but would require server-side implementation for scaling to millions of users.

### 3. SEO vs. App Structure

- **Decision**: Converted Login/Register pages to Server Components to support `metadata` exports.
- **Trade-off**: Required extracting form logic into separate client components, slightly increasing file count but ensuring better SEO and code separation.

### 4. Dashboard Layout Scope

- **Decision**: Removed the sidebar from the User Profile page (`/users/[id]`).
- **Trade-off**: Provides a cleaner, focused view for the profile but breaks visual continuity with the main dashboard list. This was an explicit design choice.
