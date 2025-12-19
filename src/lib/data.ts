
import type { ATSResumeInput } from '@/ai/flows/ats-resume-generator';
import type { LinkedInProfileInput } from '@/ai/flows/linkedin-profile-generator';
import type { PresentationInput } from '@/ai/flows/presentation-generator';
import { Bot, Code, Database, GitMerge, MessageSquare, Settings, Shapes } from 'lucide-react';
import React from 'react';

export const professionalBio = {
    name: "Nomonde Bhengu",
    title: "Software Engineer",
    brandingStatement: "Passionate about leveraging technology to solve complex problems and build innovative solutions.",
    about: "Hi, my name is Nomonde Bhengu! I'm an energetic, hardworking, and ambitious software engineering graduate from WeThinkCode__ and currently a CAPACITI candidate. When I'm not coding, you can find me exploring the latest in AI, diving into a good book, or enjoying the vibrant culture of Durban. I thrive in team environments but I'm just as comfortable taking the lead on solo projects.",
    careerObjectives: "To secure a challenging role as a Software Engineer where I can merge my skills in software development and problem-solving with my passion for AI and prompt engineering. I am eager to contribute to innovative projects, build impactful products with a talented team, and continuously advance my expertise in the AI space.",
    contact: {
        email: "nomondebhenguu@gmail.com",
        phone: "0738467371",
        location: "Durban, South Africa",
        linkedin: "https://www.linkedin.com/in/nomonde-bhengu-89bb94212/",
        github: "https://github.com/nomonde-bhengu",
    },
};

export const skills = [
    { name: "Python", level: 90, icon: React.createElement(Code) },
    { name: "Java", level: 80, icon: React.createElement(Code) },
    { name: "SQL", level: 88, icon: React.createElement(Database) },
    { name: "HTML, CSS & JavaScript", level: 92, icon: React.createElement(Code) },
    { name: "Gitlab", level: 85, icon: React.createElement(GitMerge) },
    { name: "AI Prompt Engineering", level: 80, icon: React.createElement(Bot) },
    { name: "Problem-solving", level: 95, icon: React.createElement(Shapes) },
    { name: "Communication", level: 95, icon: React.createElement(MessageSquare) },
    { name: "Organization & Time Management", level: 90, icon: React.createElement(Settings) },
];

export const experience = [
    {
        role: "AI & Machine Learning Developer / Digital Content Associate",
        company: "CAPACITI",
        period: "2025 - present",
        description: "Engaged in developing AI and machine learning solutions and creating digital content to support various projects."
    },
    {
        role: "Software Engineering Student",
        company: "WeThinkCode__",
        period: "2023 — 2024",
        description: "Intensive training in full-stack software development, including Python, Java, and web technologies."
    },
    {
        role: "Quality Assurance Specialist",
        company: "FGRO- RED PTY LTD",
        period: "2021 — 2023",
        description: "Tracked, documented, and reported on quality levels. Evaluated agent productivity and ensured performance consistency. Analyzed calls to ensure compliance with company guidelines."
    },
    {
        role: "Customer Service, Collections & Sales Agent",
        company: "CCI",
        period: "2020 — 2021",
        description: "Handled inbound calls, promoted products and services, and assisted customers with payment issues to enhance customer experience."
    }
];

export const projects = [
    {
        id: "1",
        title: "Resume_Gen",
        description: "Develop an intelligent resume generation system that creates customized, ATS-friendly Resumes are based on user inputs. Enhanced Requirements: Create a resume generator with these capabilities: Content generation based on user career information, Industry-specific keyword optimization, ATS compatibility checking, Multiple format export options (PDF, DOCX, HTML), Job description matching analysis. Implement at least 3 distinct visual templates with customization options. Include smart content suggestions based on job role/industry. Add a feedback loop that improves outputs based on user edits.",
        tags: ["Next.js", "Genkit AI", "TailwindCSS", "TypeScript"],
        imagePlaceholderId: "project1",
        viewUrl: "https://6000-firebase-studio-1764228097689.cluster-4xpux6pqdzhrktbhjf2cumyqtg.cloudworkstations.dev/",
        liveDemoUrl: "https://studio--studio-6314929847-85136.us-central1.hosted.app/",
        githubUrl: "https://github.com/nomonde-bhengu",
    },
    {
        id: "2",
        title: "Mo-Chat",
        description: "A conversational AI chatbot built with Google Dialogflow, designed to handle user inquiries and provide automated assistance in a seamless, natural way.",
        tags: ["Dialogflow", "Chatbot", "AI", "Google Cloud"],
        imagePlaceholderId: "project_mochat",
        viewUrl: "https://dialogflow.cloud.google.com/#/agent/mo-chatbot-wqt9/integrations",
        liveDemoUrl: "https://capeitinitiative.sharepoint.com/:v:/s/KZN_Service_DeskAI_Oct2025-TrioTech/IQCzJ0RJK0cORIxx8ifOB7xNATxixO7ENbw8WZcExYWcqNc?e=yxsBfB",
        githubUrl: "https://github.com/Nomonde-Bhengu/Mo-Chat-Chatbot",
    },
    {
        id: "4",
        title: "Voice Assistant",
        description: "A voice-activated assistant application that can perform tasks and answer questions based on voice commands. It showcases natural language processing and voice recognition technologies.",
        tags: ["Voice Recognition", "NLP", "AI", "Web App"],
        imagePlaceholderId: "project4",
        viewUrl: "https://capeitinitiative.sharepoint.com/:u:/s/KZN_Service_DeskAI_Oct2025-TrioTech/IQALbNjprc8JQakqVbSOqxYyAQ57gdThEHJN_rLwNgkTLTk?e=BhhMeF",
        liveDemoUrl: "https://capeitinitiative-my.sharepoint.com/:v:/g/personal/atiyyah_sathar_capaciti_org_za/IQCuGfzulfeSRopbl9gTjEniAXnBnY-_baCGYeG1pn_JpEA?e=jzwqYe",
        githubUrl: "https://github.com/Gugu-git-tech/voice-aid-ally",
    },
    {
        id: "5",
        title: "Sector-Specific AI Prototype",
        description: "A UI/UX prototype for a sector-specific AI application, designed in Figma. This project showcases the ability to design intuitive and user-friendly interfaces for complex AI-driven tools.",
        tags: ["Figma", "UI/UX Design", "AI", "Prototyping"],
        imagePlaceholderId: "project5",
        viewUrl: "https://www.figma.com/make/UTmGpiwbhjndIyioYnTSGH/Sector-Specific-AI-Prototype?p=f&fullscreen=1",
        liveDemoUrl: "https://www.figma.com/make/UTmGpiwbhjndIyioYnTSGH/Sector-Specific-AI-Prototype?p=f&fullscreen=1",
        githubUrl: "https://github.com/nomonde-bhengu",
    }
];

export const defaultResumeData: ATSResumeInput = {
    name: professionalBio.name,
    email: professionalBio.contact.email,
    phoneNumber: professionalBio.contact.phone,
    linkedinProfile: professionalBio.contact.linkedin,
    githubProfile: professionalBio.contact.github,
    careerObjectives: professionalBio.careerObjectives,
    skills: skills.map(s => s.name),
    experience: experience.map(e => ({
        title: e.role,
        company: e.company,
        startDate: e.period.split(' — ')[0],
        endDate: e.period.split(' — ')[1] || 'Present',
        description: e.description,
    })),
    projects: projects.map(p => ({
        name: p.title,
        description: p.description,
        technologies: p.tags,
    })),
};

export const defaultLinkedInData: LinkedInProfileInput = {
    name: professionalBio.name,
    currentRole: professionalBio.title,
    aboutMe: professionalBio.about,
    careerObjectives: professionalBio.careerObjectives,
    skills: skills.map(s => s.name),
    projects: projects.map(p => ({
        title: p.title,
        description: p.description,
        link: p.githubUrl,
    }))
};

export const defaultPresentationData: PresentationInput = {
    personalIntroduction: `My name is ${professionalBio.name}. I am a software engineer passionate about building innovative solutions and leveraging technology to solve real-world problems.`,
    projectHighlights: `I have experience in full-stack development, working on projects like an AI-powered career platform using Next.js and Genkit AI.`,
    capstoneFunctionality: `One of my key projects involved creating a comprehensive web application that showcases my ability to integrate front-end and back-end technologies effectively.`,
    futureLearningPlans: "I am continuously expanding my knowledge in AI and Machine Learning, and I'm excited to apply these skills to create more intelligent and impactful applications.",
};
