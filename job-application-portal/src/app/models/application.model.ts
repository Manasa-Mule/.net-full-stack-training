
export interface Skill {
  skillName: string;
  proficiency: string;
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl: string;
}

export interface Application {
  id: number;

  personalInformation: {
    fullName: string;
    email: string;
    phoneNumber: string;
    dateOfBirth: string;
    gender: string;
    address: string;
    city: string;
    pinCode: string;
  };

  educationalInformation: {
    qualification: string;
    specialization: string;
    collegeName: string;
    graduationYear: number;
    percentage: number;
  };

  professionalInformation: {
    jobRole: string;
    experienceType: string;
    yearsOfExperience: number | null;
    previousCompany: string;
    expectedSalary: number;
    preferredLocation: string;
    noticePeriod: string;
  };

  accountInformation: {
    username: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
  };

  skills: Skill[];
  projects: Project[];
}
