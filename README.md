# AI Plant Disease Detection

A TypeScript-based plant disease diagnostic web app built with React, Vite, Tailwind CSS, Express, and Google Gemini AI. The app provides an interactive interface for users to submit plant symptoms and receive structured analysis, treatment suggestions, and prevention guidance.

## 🚀 Project Overview

This repository contains a frontend React application paired with a lightweight Express server. It is designed to:

- Accept plant name and symptom input from users
- Generate structured plant disease analysis using Google Gemini AI
- Provide a backend fallback endpoint with rule-based responses
- Support dark mode and responsive UI styling via Tailwind CSS

## 🧩 Key Features

- AI-driven plant disease analysis using `@google/genai`
- Structured JSON response for: disease, description, symptoms, causes, prevention, and treatment
- Fallback Express API for rule-based analysis when AI is unavailable
- TypeScript-first codebase with strict typing for app data structures
- Vite-powered development experience

## 🛠️ Technology Stack

- TypeScript
- React
- Vite
- Tailwind CSS
- Express
- Google Gemini GenAI (`@google/genai`)
- lucide-react icons
- `tsx` runtime for server development

## 📁 Project Structure

- `ai-plant-disease-information-assistant/`
  - `src/`
    - `App.tsx` — main React UI and AI analysis logic
    - `types.ts` — shared TypeScript interfaces for input and output
    - `index.css` — global styling and Tailwind utilities
    - `main.tsx` — React app entry point
  - `server.ts` — Express server and Vite dev middleware
  - `package.json` — project dependencies and scripts
  - `tsconfig.json` — TypeScript compiler configuration
  - `vite.config.ts` — Vite configuration and environment variable handling

## ⚙️ Setup Instructions

### 1. Install dependencies

```bash
cd ai-plant-disease-information-assistant
npm install
```

### 2. Configure environment variables

Create a `.env` file in `ai-plant-disease-information-assistant/` with:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

`vite.config.ts` maps `GEMINI_API_KEY` into the application bundle as `process.env.GEMINI_API_KEY`.

### 3. Start the development server

```bash
npm run dev
```

Then open the URL shown in the terminal (typically `http://localhost:3000`).

## 🧪 Available Scripts

Run these from the `ai-plant-disease-information-assistant/` folder.

- `npm run dev` — start the Express server with Vite middleware for development
- `npm run build` — build the frontend assets with Vite
- `npm run preview` — preview the production build locally
- `npm run clean` — remove the `dist` build directory
- `npm run lint` — type-check the TypeScript project without emitting files

## 🔧 Development Notes

- The app first attempts to generate analysis directly from Google Gemini in `src/App.tsx`.
- If the AI request fails or the API key is missing, it falls back to `/api/analyze` on the Express server.
- The backend fallback currently contains simple rule-based logic for common examples such as tomato blight and rose black spot.
- The AI prompt in `src/App.tsx` is responsible for returning a strict JSON schema.

## 🌱 Customization Tips

- Update the AI prompt in `src/App.tsx` to refine the generated output.
- Add new fallback rules in `server.ts` for additional plant conditions.
- Adjust styles and layout in `src/index.css` to match your branding.

## 📝 Production Build

To create a production-ready build:

```bash
npm run build
```

If deploying with a Node server, ensure the built assets in `dist/` are served alongside `server.ts` in production mode.

## 📌 License

This project is currently unlicensed. Add a `LICENSE` file if you want to specify usage and distribution terms.

## 💡 Notes

- This repository is a TypeScript project with a frontend-first UI and a server-side fallback.
- The core AI integration requires a valid `GEMINI_API_KEY`.
- The current codebase is ideal for rapid prototyping of AI-assisted plant diagnostics.