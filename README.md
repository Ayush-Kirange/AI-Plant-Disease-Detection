# 🌱 AI Plant Disease Information Assistant

A production-quality full-stack web application designed to help gardeners and farmers identify plant diseases and get professional treatment suggestions powered by Google Gemini AI.

## 🚀 Overview
The **AI Plant Disease Assistant** is an intelligent tool that uses advanced natural language processing to analyze plant symptoms. Users simply enter the plant name and describe the issues they're seeing, and the system provides a comprehensive diagnosis including symptoms, causes, prevention methods, and treatment plans.

## 🎯 Aim
To provide accessible, rapid, and accurate botanical guidance to anyone from hobbyists to professional growers, reducing crop loss and promoting sustainable gardening practices.

## 📝 Description
This application features a modern, agriculture-themed user interface with a custom-engineered Express.js backend and a React-based frontend. It leverages the **Google Gemini 3 Flash** model for real-time intelligent analysis, with a structured rule-based fallback system.

## ✨ Features
- **Intelligent Diagnosis:** Powered by Gemini AI to understand complex symptom descriptions.
- **Agriculture-Themed UI:** A "Warm Organic" aesthetic designed for clarity and legibility.
- **Responsive Design:** Seamless experience across mobile, tablet, and desktop.
- **Dark Mode Support:** Easy on the eyes for usage in any lighting condition.
- **Structured Results:** Detailed sections for Description, Symptoms, Causes, Prevention, and Treatment.
- **Rule-Based Fallback:** Ensures reliability even in edge cases or if AI is unreachable.
- **Smooth Animations:** Built with Framer Motion for a polished, modern feel.

## 🛠️ Technologies Used
- **Frontend:** React, Tailwind CSS, Lucide Icons, Framer Motion (motion/react).
- **Backend:** Node.js, Express.js.
- **AI Engine:** Google Gemini API (@google/genai).
- **Development Tooling:** Vite, TSX, TypeScript.

## 📂 Project Structure
```text
/project-root
  ├── server.ts           # Express backend with Vite middleware
  ├── src/
  │   ├── App.tsx         # Main UI and AI integration logic
  │   ├── types.ts        # TypeScript interfaces
  │   ├── index.css       # Custom organic theme and Tailwind imports
  │   └── main.tsx        # React entry point
  ├── package.json        # Unified project manifest
  └── README.md           # Documentation
```

## ⚙️ Setup Instructions
1. **Configure Environment:**
   Ensure `GEMINI_API_KEY` is present in your secrets/environment variables.
2. **Install Dependencies:**
   ```bash
   npm install
   ```
3. **Start Development:**
   ```bash
   npm run dev
   ```
4. **Build for Production:**
   ```bash
   npm run build
   ```

## 🔮 Future Scope
- **Image Recognition:** Integrate Gemini's multi-modal capabilities to analyze photos of plants.
- **Geo-Mapping:** Suggest diseases based on regional climate and common local outbreaks.
- **Community Forum:** Allow users to share treatment success stories.
- **Pesticide Safety Database:** Provide detailed safety info for recommended treatments.

## 🏁 Conclusion
The AI Plant Disease Assistant demonstrates the power of integrating modern AI models into focused, utility-driven applications. By combining a refined user experience with robust backend logic, it serves as a reliable companion for plant health.

---
*Developed using **Google AI Studio (Gemini)**.*
