# GitLens – Git History Time Traveller & Visual Project Analyzer

Welcome to **GitLens**! This is a modern, visually stunning, and highly engaging full-stack web application designed to help developers and teams visualize the evolution of their GitHub repositories. It turns raw, complex git history into an easy-to-read, gamified storyboard featuring glowing animations, interactive charts, and repository replay videos.

## 🚀 Features
- **Project Storyboard:** A clear, gamified textual summary of your repository's history (commits, contributors, lines of code).
- **Gamified Insights:** Intelligent and fun insights highlighting busy files and top contributors.
- **Project Journey Map:** A visual timeline showing the inception, peak activity day, and most recent updates for a repository.
- **Timeline & Hotspots:** Interactive graphs detailing when work was done and which files changed the most.
- **Premium Dark UI:** Designed with deep glowing gradients, neon accents, and sleek glassmorphism.

---

## 🛠️ How to Run the Project Locally

This project consists of two main parts: a **Backend (Express.js)** and a **Frontend (React + Vite)**. You need to run both to get the full experience.

### Step 1: Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [Git](https://git-scm.com/)

### Quick Start (Windows CMD)
If you are on Windows and just want to quickly copy-paste commands into Command Prompt (CMD) from the main `GitLens` directory, use this:

```cmd
cd backend
npm install
start npm run dev
cd ../frontend
npm install
npm run dev
```
*(The `start` command will automatically pop open a second window for your backend so your frontend can run in the first window!)*

---

### Step-by-Step Manual Instructions

#### 1. Start the Backend Server
The backend handles fetching repository data and generating analytics.

1. Open a terminal and navigate to the backend folder:
   ```cmd
   cd backend
   ```
2. Install the required dependencies:
   ```cmd
   npm install
   ```
3. Start the backend development server:
   ```cmd
   npm run dev
   ```
   *(The server will typically start on `http://localhost:5000`)*

#### 2. Start the Frontend Application
The frontend is the visual dashboard built with React and Tailwind CSS.

1. Open a **new** terminal window and navigate to the frontend folder:
   ```cmd
   cd frontend
   ```
2. Install the required frontend dependencies:
   ```cmd
   npm install
   ```
3. Start the frontend development server:
   ```cmd
   npm run dev
   ```
   *(The frontend will typically start on `http://localhost:5173`)*

### Step 4: View the App!
- Open your favorite web browser.
- Navigate to the local URL provided by the frontend terminal (usually `http://localhost:5173`).
- Enter a public GitHub URL (e.g., `https://github.com/expressjs/express`) into the glowing search bar and click **Analyze**!

---

## 🚀 Deployment Guide (Vercel & Render)

To make your project live on the internet, the easiest and most robust approach is to deploy the **Frontend on Vercel** and the **Backend on Render**.

### 1. Deploying the Backend on Render
Render is perfect for hosting Node.js/Express APIs.

1. **Push your code to GitHub:** Make sure your entire `GitLens` repository is pushed to a public or private GitHub repository.
2. **Log into Render:** Go to [Render.com](https://render.com/) and create a free account.
3. **Create a Web Service:**
   - Click on **"New +"** and select **"Web Service"**.
   - Connect your GitHub account and select your `GitLens` repository.
4. **Configure the Service:**
   - **Name:** `gitlens-backend` (or whatever you prefer).
   - **Root Directory:** Type `backend` (this is critical so Render knows where your backend code lives).
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Add Environment Variables (Optional):**
   - If you are using MongoDB, add your `MONGO_URI` under the "Environment Variables" section.
6. **Deploy:** Click **Create Web Service**. Wait a few minutes, and Render will give you a live URL (e.g., `https://gitlens-backend.onrender.com`). *Copy this URL.*

### 2. Deploying the Frontend on Vercel
Vercel is optimized specifically for React and Vite applications.

1. **Update API URL in Frontend:**
   - Before deploying, make sure your frontend knows how to talk to your live backend. 
   - You can add a `.env` file in the `frontend` folder with: `VITE_API_URL=https://gitlens-backend.onrender.com/api`
   - *Commit and push this change to GitHub!*
2. **Log into Vercel:** Go to [Vercel.com](https://vercel.com/) and sign in with GitHub.
3. **Add New Project:**
   - Click **"Add New..." -> "Project"**.
   - Import your `GitLens` GitHub repository.
4. **Configure the Project:**
   - **Framework Preset:** Select **Vite**.
   - **Root Directory:** Click "Edit" and select the `frontend` folder (this tells Vercel where the React app is).
   - The Build Command (`npm run build`) and Output Directory (`dist`) should automatically fill in correctly.
5. **Deploy:** Click the **Deploy** button. Vercel will build the React app and give you a live URL (e.g., `https://gitlens.vercel.app`).

**Congratulations!** Your project is now live on the internet! 🎉

---

## 💡 Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion (for animations), Lucide React (for icons).
- **Backend:** Node.js, Express.js, `simple-git` (for repository analysis).
