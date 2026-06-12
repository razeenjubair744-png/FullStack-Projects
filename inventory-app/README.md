# GearVault — Musical Instrument Inventory

GearVault is a full-stack web application designed for managing an inventory of musical instruments and gear. This application features a robust Express backend following the MVC architecture, a stunning React.js Single Page Application (SPA) frontend with glassmorphism aesthetics, and a PostgreSQL database.

## Features

- **Categorize Gear**: Create, update, and manage categories for different types of musical instruments.
- **Inventory Management**: Keep track of individual items, including their price, stock, brand, SKU, and associated category.
- **Modern React Frontend**: Fully responsive, glassmorphic UI built with React and Vite.
- **RESTful API**: Standardized JSON API for interacting with the database.
- **Docker Support**: Multi-stage Docker container for consistent deployment of both frontend and backend.

## Local Development Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [PostgreSQL](https://www.postgresql.org/)

### Installation & Database Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd inventory-app
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Database Configuration:**
   - Ensure PostgreSQL is running.
   - Create a `.env` file in the root directory and configure your database credentials:
     ```env
     DATABASE_URL=postgresql://user:password@localhost:5432/inventory_db
     ADMIN_PASSWORD=your_secure_admin_password
     PORT=3000
     ```

5. **Initialize Database:**
   Run the schema script to create the necessary tables, and optionally seed it with initial data.
   ```bash
   npm run db:schema
   npm run db:seed
   ```

### Running the Application

During development, you need to run both the backend Express server and the frontend Vite dev server concurrently.

1. **Start the Backend Server (Terminal 1):**
   ```bash
   npm start
   ```
   *Runs on `http://localhost:3000`*

2. **Start the Frontend Server (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```
   *Runs on `http://localhost:5173`. The Vite server automatically proxies API requests to the backend.*

## Docker Setup

To run the full-stack application using Docker (the frontend will be compiled and served by Express):

1. **Build the Docker Image:**
   ```bash
   docker build -t gearvault-app .
   ```

2. **Run the Docker Container:**
   ```bash
   docker run -p 3000:3000 --env-file .env gearvault-app
   ```
   _Note: Ensure your `DATABASE_URL` in `.env` is configured correctly for Docker._

## Deployment to Render

Deploying this full-stack application to Render using Docker is incredibly straightforward.

1. **Push to GitHub**: Push your local repository.
2. **Create a new Web Service on Render**.
3. **Connect your GitHub repository**.
4. **Select Environment**: Choose `Docker` as your environment. Render will automatically read the `Dockerfile`, execute the multi-stage build (compiling your React code), and start the Express server.
5. **Configure Environment Variables**:
   In the Render dashboard, add the necessary environment variables (`DATABASE_URL` and `ADMIN_PASSWORD`).
6. **Deploy**: Render will automatically build and deploy your application.
