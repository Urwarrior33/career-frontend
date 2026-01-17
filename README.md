# Career Mentor Frontend

This is the React frontend for the AI Career Mentor application.

## 📁 Folder Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # Login/Register page
│   │   ├── Profile.jsx        # Profile creation form
│   │   ├── Career.jsx         # Career recommendation display
│   │   └── Dashboard.jsx      # Main dashboard with roadmap and progress
│   ├── config/
│   │   └── api.js             # API configuration and helper functions
│   ├── utils/
│   │   └── storage.js         # LocalStorage utilities
│   ├── App.jsx                # Main app component with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                 # HTML template
├── package.json               # Dependencies
└── vite.config.js            # Vite configuration
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

For production (Vercel), set this to your backend URL:
```env
VITE_API_URL=https://your-backend.onrender.com
```

### 3. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

## 📄 Pages

### 1. Login (`/login`)
- Simple email-based login
- Stores email in localStorage
- Navigates to profile page

### 2. Profile (`/profile`)
- Form to collect user information
- Submits to backend API
- Navigates to career page after submission

### 3. Career (`/career`)
- Fetches AI career recommendation
- Displays career path and roadmap
- Navigates to dashboard

### 4. Dashboard (`/dashboard`)
- Shows career path and roadmap
- Progress update section
- Profile information

## 🔗 API Integration

The frontend communicates with the backend API using the `apiCall` function from `src/config/api.js`.

All API calls are made to endpoints starting with `/api/`:
- `POST /api/profile` - Create/update profile
- `GET /api/profile/:email` - Get profile
- `POST /api/ai/career` - Get career recommendation
- `POST /api/progress` - Update progress

## 📦 Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variable: `VITE_API_URL` (your backend URL)
4. Deploy!
