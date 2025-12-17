import type { ATSResumeInput } from '@/ai/flows/ats-resume-generator';
import type { LinkedInProfileInput } from '@/ai/flows/linkedin-profile-generator';
import type { PresentationInput } from '@/ai/flows/presentation-generator';

export const professionalBio = {
    name: "Nomonde Bhengu",
    title: "AI/ML Engineer",
    brandingStatement: "Passionate about leveraging technology to solve complex problems and build innovative solutions.",
    about: "A driven and curious individual with a background in software development and a keen interest in AI and Machine Learning. I enjoy creating meaningful applications and am always looking to learn and grow in the tech industry. I thrive in collaborative environments and am passionate about turning ideas into reality.",
    careerObjectives: "To obtain a challenging position as a Software Engineer with a focus on AI/ML, where I can apply my skills in software development, problem-solving, and machine learning to contribute to innovative projects. I am eager to work with a talented team to build impactful products and continue to develop my expertise.",
    contact: {
        email: "nomonde.bhengu@email.com",
        phone: "+1 212 555 1234",
        birthday: "June 24, 1998",
        location: "New York, USA",
        linkedin: "https://www.linkedin.com/in/nomonde-bhengu-89bb94212",
        github: "https://github.com/nomonde-bhengu",
    },
};

export const skills = [
    { name: "JavaScript/TypeScript", level: 90 },
    { name: "React & Next.js", level: 92 },
    { name: "Node.js", level: 85 },
    { name: "Python", level: 80 },
    { name: "SQL & PostgreSQL", level: 88 },
    { name: "C# & .NET", level: 75 },
    { name: "Google Cloud Platform", level: 70 },
    { name: "Agile Methodologies", level: 95 },
    { name: "Genkit AI", level: 85 },
    { name: "TailwindCSS", level: 90 },
];

export const experience = [
    {
        role: "AI/ML Engineer",
        company: "FutureTech Solutions",
        period: "2022 — Present",
        description: "Designing and implementing machine learning models for predictive analytics and natural language processing. Leading the development of AI-driven features from concept to deployment."
    },
    {
        role: "Software Developer",
        company: "InnovateX",
        period: "2020 — 2022",
        description: "Developed and maintained full-stack web applications, contributing to both front-end and back-end development. Worked in an agile team to deliver high-quality software."
    },
     {
        role: "Junior Developer",
        company: "CodeStart",
        period: "2019 — 2020",
        description: "Assisted in the development of web applications and gained foundational experience in software engineering principles and practices."
    }
];

export const projects = [
    {
        id: "1",
        title: "AI-Powered Career Craft",
        description: "A comprehensive platform that leverages AI to assist users in building their professional brand, from resume generation to LinkedIn profile optimization.",
        tags: ["Next.js", "Genkit AI", "TailwindCSS", "TypeScript"],
        imagePlaceholderId: "project1",
        liveDemoUrl: "#",
        githubUrl: "#",
    },
    {
        id: "2",
        title: "Full-Stack Web Development",
        description: "Developed and maintained various web applications using modern technologies, focusing on creating seamless and intuitive user experiences.",
        tags: ["React", "Node.js", "PostgreSQL", "JavaScript"],
        imagePlaceholderId: "project2",
        liveDemoUrl: "#",
        githubUrl: "#",
    },
    {
        id: "3",
        title: "Software Development Lifecycle",
        description: "Experienced in the full software development lifecycle, including requirements gathering, design, implementation, testing, and deployment, utilizing Agile methodologies.",
        tags: [".NET", "C#", "Agile", "Scrum"],
        imagePlaceholderId: "project3",
        liveDemoUrl: "#",
        githubUrl: "#",
    },
];

export const defaultResumeData: ATSResumeInput = {
    name: professionalBio.name,
    email: professionalBio.contact.email,
    phoneNumber: "123-456-7890",
    linkedinProfile: professionalBio.contact.linkedin,
    githubProfile: professionalBio.contact.github,
    careerObjectives: professionalBio.careerObjectives,
    skills: skills.map(s => s.name),
    experience: [
        {
            title: "Software Engineer",
            company: "Innovative Tech Inc.",
            startDate: "Jan 2023",
            endDate: "Present",
            description: "Developing and maintaining web applications using modern technologies. Collaborating with cross-functional teams to deliver high-quality software solutions.",
        }
    ],
    projects: projects.map(p => ({
        name: p.title,
        description: p.description,
        technologies: p.tags,
    })),
};

export const defaultLinkedInData: LinkedInProfileInput = {
    name: professionalBio.name,
    currentRole: "Software Engineer",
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
