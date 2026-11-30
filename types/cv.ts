export interface ContactInfo {
    phone: string;
    email: string;
    github: string;
    linkedin: string;
}

export interface Profile {
    fullName: string;
    title: string;
    summary: string;
    age: string;
    location: string;
    mobility: string;
    photo: string;
    contact: ContactInfo;
}

export interface SkillItem {
    name: string;
    icon?: string;
}

export interface SkillCategory {
    category: string;
    items: SkillItem[];
}

export interface ExperienceOrProject {
    title: string;
    period: string;
    description: string;
    context?: string;
    technologies?: string[];
}

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    details?: string;
}

export interface LanguageItem {
    name: string;
    level: string;
}

export interface CvData {
    profile: Profile;
    skills: SkillCategory[];
    experiencesAndProjects: ExperienceOrProject[];
    education: EducationItem[];
    languages: LanguageItem[];
    interests: string[];
}