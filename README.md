# My Chiti Interview 🚀
### AI-Powered Interview Preparation & Resume Analysis Platform

**My Chiti Interview** is a premium, full-stack web application designed to help candidates excel in their job applications and ace their interviews. It integrates state-of-the-art AI-driven evaluation, ATS resume parsing, and role-specific mock interviews into a highly polished, interactive interface.

---

## 🌟 Key Features

1. **AI HR Manager Chatbot**: 
   * A simulated conversational interview environment mimicking a Senior HR Manager.
   * Evaluates candidate answers in real-time based on structure, depth, and the **STAR method** (Situation, Task, Action, Result).
   * Dynamically tracks and generates scorecard metrics across **Communication**, **Technical Depth**, and **Behavioral Competency**.
2. **ATS Resume Analyzer**:
   * Evaluates resumes for ATS compatibility, keyword matches, and structural quality.
   * Provides dynamic scoring and optimization tips.
3. **Curated Question Bank**:
   * Comprehensive bank of questions filterable by topic (e.g., Software Development, Data Science) and difficulty level.
4. **Premium Responsive UI**:
   * Clean, responsive layout utilizing modern glassmorphism, HSL color styling, smooth micro-animations, and full keyboard accessibility.

---

## 🛠️ Project Structure

```text
internship/
├── index.html                  # Main frontend layout
├── styles.css                  # UI Design System & components (Vanilla CSS)
├── script.js                  # Frontend client logic & Firebase Web Auth
├── chatbot.js                 # Local mock HR evaluation & messaging controller
├── README.md                  # Project documentation
├── backend/                   # Node.js / Express Server
│   ├── package.json
│   ├── .env.example           # Shared environment configurations
│   ├── src/
│   │   ├── server.js          # Main application gateway
│   │   ├── config/
│   │   │   ├── database.js    # MongoDB/Mongoose Connection
│   │   │   ├── firebase.js    # Firebase Admin SDK
│   │   │   ├── cloudinary.js  # Cloudinary file storage upload setup
│   │   │   ├── redis.js       # Redis client setup (caching)
│   │   │   └── index.js       # Centralized config parser
│   │   ├── controllers/       # Route request handlers
│   │   ├── models/            # Mongoose schemas (User, Resume, Question, etc.)
│   │   ├── routes/            # REST API endpoint definitions
│   │   └── services/          # Business logic layers (AI service, Recommend, etc.)
```

---

## 💾 Database & Services Architecture (Integration Notes)

### 1. MongoDB Connection
* **Driver**: Mongoose ODM.
* **Setup**: Connects at server start in `backend/src/server.js` using the connection URI defined in your `.env`.
* **Configuration File**: [`backend/src/config/database.js`](file:///c:/Users/elani/Desktop/internship/backend/src/config/database.js)
* **Status**: Fully linked. Mongoose schemas are defined for `User`, `Resume`, `Question`, `ProgressTracking`, `Profession`, `InterviewHistory`, `Company`, `Bookmark`, `Answer`, and `ATSReport`.

### 2. Firebase Authentication
* **Client-Side ([script.js](file:///c:/Users/elani/Desktop/internship/script.js))**: Initializes using standard Firebase Web SDK Config. Handles Google OAuth and Email/Password flows directly.
* **Server-Side ([firebase.js](file:///c:/Users/elani/Desktop/internship/backend/src/config/firebase.js))**: Configured to verify Firebase tokens for secure session verification. 
* **Fallback Mode**: If server-side credentials (`FIREBASE_CLIENT_EMAIL` & `FIREBASE_PRIVATE_KEY`) are omitted in your `.env` file, the backend automatically falls back to local JWT token validation.

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18.0.0 or higher)
* **MongoDB** (Running locally on port `27017` or via MongoDB Atlas)
* **Gemini API Key** (Required for AI features)

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/vectonixofficial/chiti-interview-.git
   cd chiti-interview-
   ```

2. **Configure Environment Variables**:
   * Navigate to the `backend/` directory.
   * Copy the environment template:
     ```bash
     cp .env.example .env
     ```
   * Open the `.env` file and insert your API keys:
     * `MONGODB_URI=mongodb://localhost:27017/mychiti_interview`
     * `GEMINI_API_KEY=your_google_gemini_api_key`
     * `JWT_SECRET=your_jwt_signature_key`

3. **Install Dependencies**:
   * Inside the `backend/` folder, run:
     ```bash
     npm install
     ```

4. **Seed Initial Database Data**:
   * Pre-populate professions, standard questions, and template suggestions:
     ```bash
     npm run seed
     ```

5. **Run the Server**:
   * Start in developer auto-reload mode (using Nodemon):
     ```bash
     npm run dev
     ```
   * The server runs by default on `http://localhost:5000`.

6. **Serve the Frontend**:
   * Since the frontend is written in vanilla HTML/CSS/JS, you can run it directly by opening `index.html` in your browser, or hosting it using a simple live-server extension in your editor.

---

## 📝 Authors

* **My Chiti Interview Team** - *Production-ready design & code*
