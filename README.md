# Nomonde's Portfolio: Your Personal AI-Powered Career Launchpad

![Nomonde's Portfolio Hero](https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlfGVufDB8fHx8MTc2NjM0MzkxNnww&ixlib=rb-4.1.0&q=80&w=1080)

## Overview

This project is a modern, AI-enhanced personal portfolio and career development platform. It's designed to not only showcase a developer's skills and projects but also to leverage generative AI for creating professional career materials. This project was built to demonstrate proficiency in modern web development, AI integration, and creating practical, user-centric tools.

---

## Live Application

-   **View the live portfolio:** [https://studio--studio-6314929847-85136.us-central1.hosted.app/](https://studio--studio-6314929847-85136.us-central1.hosted.app/)

---

## Features

This application is divided into two main parts: the public-facing portfolio and a suite of powerful, AI-driven career tools.

### 1. Dynamic Personal Portfolio

A sleek, modern, and fully responsive personal website that includes:
-   **Home Page:** A captivating introduction with contact links.
-   **About Me:** A detailed section covering professional bio, career objectives, and a dynamic skills showcase.
-   **Resume:** An interactive timeline for professional experience and education.
-   **Projects:** A visually appealing grid of key projects, complete with links to live demos, source code, and project-specific pages.
-   **Contact Form:** A functional contact form for easy communication.

### 2. AI-Powered Career Tools

A set of powerful tools designed to streamline the job application process, all powered by Google's Gemini models through the Genkit framework.

-   **ATS Resume Builder:** Generates a professional, keyword-rich resume optimized to pass through Applicant Tracking Systems (ATS).
-   **LinkedIn Profile Generator:** Crafts compelling, professionally-formatted content for various sections of a LinkedIn profile.
-   **Presentation Generator:** Creates a complete script for a 7-minute project showcase presentation and synthesizes a voiceover using Text-to-Speech AI.
-   **Job Strategy Dashboard:** A visual tool to track job application metrics, helping to refine and improve job-seeking strategies over time.

---

## Technology Stack

This project is built with a modern, full-stack, and AI-ready technology stack.

-   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
-   **AI Framework:** [Genkit](https://firebase.google.com/docs/genkit)
-   **Generative AI Model:** [Google Gemini](https://deepmind.google/technologies/gemini/)
-   **Deployment:** [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

---

## Project Structure

The codebase is organized logically to separate concerns and maintain scalability.

```
/src
├── /ai
│   ├── /flows      # Contains all Genkit AI flows and prompts
│   └── genkit.ts   # Genkit initialization and configuration
├── /app
│   ├── /(pages)    # All application routes and pages
│   ├── globals.css # Global styles and Tailwind directives
│   └── layout.tsx  # Root layout for the application
├── /components
│   ├── /ui         # Reusable UI components from ShadCN
│   └── header.tsx  # Main site navigation header
├── /hooks
│   └── use-toast.ts # Custom hook for UI notifications
└── /lib
    ├── data.ts          # Static data for the portfolio (bio, skills, etc.)
    ├── placeholder-images.ts # Manages placeholder images
    └── utils.ts         # Utility functions
```

---

## Contact

Developed by **Nomonde Bhengu**.

-   **LinkedIn:** [linkedin.com/in/nomonde-bhengu-89bb94212](https://www.linkedin.com/in/nomonde-bhengu-89bb94212/)
-   **GitHub:** [@nomonde-bhengu](https://github.com/nomonde-bhengu)
-   **Email:** [nomondebhenguu@gmail.com](mailto:nomondebhenguu@gmail.com)