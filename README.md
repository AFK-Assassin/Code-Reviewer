# 🤖 AI Code Reviewer

An AI-powered code review tool that analyzes your code and provides professional feedback — including bug detection, refactoring suggestions, and best practice recommendations — powered by Google's Gemini API.

![AI Code Reviewer](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_AI-API-4285F4?logo=google&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

- **In-Browser Code Editor** — Write or paste code with real-time syntax highlighting via Prism.js
- **AI-Powered Reviews** — Get instant, structured code reviews from Google Gemini
- **Markdown Rendering** — Review results are beautifully formatted with syntax-highlighted code blocks
- **Structured Feedback** — Every review includes problems found, recommended fixes, improvements, and an overall assessment
- **Dark Theme UI** — Clean, developer-focused dark interface

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Prism.js, react-simple-code-editor, react-markdown, rehype-highlight |
| **Backend** | Node.js, Express 5 |
| **AI Engine** | Google Gemini API (`gemini-3.1-flash-lite`) |
| **Styling** | Vanilla CSS (dark theme) |

---

## 📁 Project Structure

```
code-reviewer/
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── ai.controller.js    # Handles review requests
│   │   ├── routes/
│   │   │   └── ai.routes.js        # API route definitions
│   │   └── services/
│   │       └── ai.services.js      # Gemini API integration & prompt
│   ├── server.js                   # Express server entry point
│   ├── package.json
│   └── .env                        # API key (not committed)
│
├── Frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── App.jsx                 # Main app component
│   │   ├── App.css                 # Application styles
│   │   └── main.jsx                # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

### 1. Clone the Repository

```bash
git clone https://github.com/AFK-Assassin/code-reviewer.git
cd code-reviewer
```

### 2. Set Up the Backend

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend/` directory:

```env
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend server:

```bash
node server.js
```

The server will start on `http://localhost:3000`.

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`.

### 4. Use the App

1. Open `http://localhost:5173` in your browser
2. Write or paste your code in the editor on the left
3. Click the **Review** button
4. View the AI-generated review on the right panel

---

## 🔌 API Reference

### `POST /ai/get-review`

Sends code to the Gemini AI for review.

**Request Body:**

```json
{
  "code": "function sum() { return 1 + 1; }"
}
```

**Response:** Markdown-formatted code review containing:

- ❌ Problems Found
- ✅ Recommended Fix
- 💡 Improvements
- 📝 Overall Review

**Error Responses:**

| Status | Description |
|--------|-------------|
| `400` | Request body missing `code` field |
| `500` | Gemini API call failed |

---

## ⚙️ Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |

---

## 📸 Screenshots

<!-- Add screenshots of your app here -->
<!-- ![Editor View](screenshots/editor.png) -->
<!-- ![Review Output](screenshots/review.png) -->

*Coming soon*

---

## 🗺️ Roadmap

- [ ] Support for multiple programming languages in the editor
- [ ] Add loading spinner while review is being generated
- [ ] Copy-to-clipboard for review output
- [ ] Dark/light theme toggle
- [ ] Code history / session persistence
- [ ] Deploy to production (Render + Vercel)

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/awesome-feature`)
3. Commit your changes (`git commit -m 'Add awesome feature'`)
4. Push to the branch (`git push origin feature/awesome-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).

---

## 👤 Author

**Zunaid Mullick**

- GitHub: [@AFK-Assassin](https://github.com/AFK-Assassin)
- LinkedIn: [zunaidmullick](https://linkedin.com/in/zunaidmullick)
- Email: zunaidmullick.engineer@gmail.com
