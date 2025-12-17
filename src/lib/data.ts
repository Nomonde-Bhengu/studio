import type { ATSResumeInput } from '@/ai/flows/ats-resume-generator';
import type { LinkedInProfileInput } from '@/ai/flows/linkedin-profile-generator';
import type { PresentationInput } from '@/ai/flows/presentation-generator';

export const professionalBio = {
    name: "Alex Doe",
    brandingStatement: "Innovative AI/ML Engineer with a passion for developing intelligent solutions that drive business impact.",
    about: "A recent bootcamp graduate with a strong foundation in machine learning, data science, and software engineering. I am passionate about leveraging AI to solve real-world problems and am actively seeking opportunities to contribute to a forward-thinking team. My background in project-based learning has equipped me with hands-on experience in the complete machine learning lifecycle, from data collection and preprocessing to model deployment and monitoring.",
    careerObjectives: "To secure a challenging role as an AI/ML Engineer in a dynamic organization where I can apply my skills in deep learning, natural language processing, and computer vision to create cutting-edge products. I aim to grow with the company, take on new challenges, and eventually lead projects that are at the forefront of AI innovation.",
    contact: {
        email: "alex.doe@email.com",
        linkedin: "https://www.linkedin.com/in/nomonde-bhengu-89bb94212",
        github: "https://github.com/alexdoe",
    },
};

export const skills = [
    { name: "Python", level: 95 },
    { name: "TensorFlow & PyTorch", level: 90 },
    { name: "Scikit-learn", level: 92 },
    { name: "SQL & NoSQL", level: 85 },
    { name: "Docker & Kubernetes", level: 75 },
    { name: "Cloud (AWS, GCP)", level: 80 },
    { name: "Data Visualization", level: 88 },
    { name: "Natural Language Processing", level: 85 },
];

export const projects = [
    {
        id: "1",
        title: "Sentiment Analysis Engine",
        description: "A web application that analyzes the sentiment of user-provided text in real-time. Built with a custom-trained NLP model and a React frontend.",
        tags: ["NLP", "React", "Flask", "PyTorch"],
        imagePlaceholderId: "project1",
        liveDemoUrl: "#",
        githubUrl: "#",
    },
    {
        id: "2",
        title: "E-commerce Recommendation System",
        description: "A collaborative filtering-based recommendation engine for an e-commerce platform, leading to a 15% increase in user engagement.",
        tags: ["Recommender Systems", "Scikit-learn", "Pandas", "FastAPI"],
        imagePlaceholderId: "project2",
        liveDemoUrl: "#",
        githubUrl: "#",
    },
    {
        id: "3",
        title: "Autonomous Drone Navigation",
        description: "Capstone Project: Developed a computer vision system using CNNs to enable autonomous drone navigation in complex environments.",
        tags: ["Computer Vision", "CNNs", "TensorFlow", "ROS"],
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
            title: "AI/ML Bootcamp Graduate",
            company: "TechForward Academy",
            startDate: "Jan 2024",
            endDate: "Present",
            description: "Completed an intensive 6-month bootcamp focused on practical AI and Machine Learning skills. Developed and deployed multiple projects, including a capstone on autonomous drone navigation.",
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
    currentRole: "Aspiring AI/ML Engineer",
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
    personalIntroduction: `My name is ${professionalBio.name}. I am a recent graduate of the TechForward Academy's AI/ML bootcamp, where I honed my skills in building and deploying intelligent systems.`,
    projectHighlights: `I've worked on several projects, including a real-time sentiment analysis engine and an e-commerce recommendation system that boosted user engagement by 15%.`,
    capstoneFunctionality: `My capstone project involved developing a computer vision system for autonomous drone navigation. The system uses convolutional neural networks to identify paths and avoid obstacles in real-time.`,
    futureLearningPlans: "I am committed to lifelong learning and plan to deepen my expertise in reinforcement learning and explore the applications of generative AI in creative fields.",
};
