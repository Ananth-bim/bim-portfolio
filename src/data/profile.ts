import type { ProfileConfig } from '../types/portfolio';

export const profileConfig: ProfileConfig = {
  fullName: 'YOUR NAME',
  professionalTitle: 'BIM MODELLER',
  disciplineLine: 'Architectural | Structural | MEP',
  heroStatement:
    'Transforming architectural concepts into coordinated digital building models.',
  heroImage: 'images/hero/architectural-hero.webp',
  heroImageAlt: 'Architectural BIM section and coordinated 3D building wireframe visual',
  introduction:
    'I am a BIM Modeller with training across architectural, structural and MEP disciplines. My interests include BIM modelling, construction documentation, multidisciplinary coordination, parametric Revit families and architectural visualization.',
  disciplines: [
    'Architectural BIM',
    'Structural BIM',
    'MEP BIM',
    'BIM Coordination',
    'Quantity Takeoff',
    'Revit Families',
    '3D Visualization',
  ],
  technicalSkills: [
    'Autodesk Revit',
    'AutoCAD',
    'Navisworks',
    'STAAD.Pro',
    'SketchUp',
    'V-Ray',
    'Quantity Takeoff',
  ],
  about: {
    bimInterests: [
      'Disciplined Architectural, Structural, and MEP 3D authoring in Autodesk Revit',
      'Clean construction documentation sheets, schedules, and callout detailing',
      'Multidisciplinary model federation and Navisworks clash resolution workflows',
      'Parametric Revit family creation with structured type catalogs and constraints',
      'Model-based quantity extraction and material schedule verification',
      'Architectural visualization for clear design communication',
    ],
    technicalBackground:
      'Trained across core BIM disciplines with hands-on focus on model accuracy, sheet organization, clash-free routing, parametric component design, and structured quantity takeoff workflows.',
    areasOfSpecialization: [
      'Architectural BIM Modelling & Sheet Documentation',
      'Structural Framing, Foundation & Reinforcement Documentation',
      'MEP Systems Layout & Coordination Views',
      'Navisworks Federated Coordination & Clash Reporting',
      'Revit Schedules & Quantity Takeoff Extraction',
      'Custom Parametric Revit Family Authoring',
    ],
    professionalObjectives: [
      'Contribute accurate, well-structured models to architectural, structural, and MEP BIM teams.',
      'Maintain clean naming standards, view templates, and documentation clarity for downstream project stakeholders.',
      'Collaborate across multidisciplinary international workflows requiring reliable Revit and Navisworks deliverables.',
    ],
  },
  contact: {
    email: 'your.email@example.com',
    linkedinUrl: 'https://www.linkedin.com/in/YOUR_LINKEDIN_HANDLE',
    githubUrl: 'https://github.com/Ananth-bim',
    locationLabel: 'Available for On-Site, Hybrid & Remote BIM Roles',
    availabilityNote:
      'Open to BIM Modeller roles with architectural studios, structural engineering firms, MEP consultancies, and BIM outsourcing teams.',
  },
  resume: {
    localPath: 'resume.pdf',
    driveUrl: '',
    fileName: 'BIM-Modeller-Resume.pdf',
  },
  site: {
    baseUrl: 'https://ananth-bim.github.io/bim-portfolio',
    defaultTitle: 'BIM MODELLER | Architectural, Structural & MEP Portfolio',
    defaultDescription:
      'Recruiter-focused BIM Modeller portfolio presenting Architectural, Structural, and MEP models, Navisworks coordination, Quantity Takeoff, and custom Revit families.',
  },
};
