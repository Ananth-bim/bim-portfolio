export type Discipline =
  | 'Architectural BIM'
  | 'Structural BIM'
  | 'MEP BIM'
  | 'BIM Coordination'
  | 'Quantity Takeoff'
  | 'Revit Families'
  | '3D Visualization';

export type SoftwareTool =
  | 'Autodesk Revit'
  | 'AutoCAD'
  | 'Navisworks'
  | 'STAAD.Pro'
  | 'SketchUp'
  | 'V-Ray'
  | 'Quantity Takeoff';

export type ProjectStatus =
  | 'Sample Template'
  | 'Practice Model'
  | 'In Progress'
  | 'Documented';

export type FamilyFileFormat = 'RFA' | 'RVT' | 'PDF' | 'JPG' | 'PNG';

export interface DriveResource {
  label: string;
  description?: string;
  fileType: 'RVT' | 'RFA' | 'NWD' | 'PDF' | 'XLSX' | 'DWG' | 'Folder' | 'Archive';
  url: string;
  isPublicApproved: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  sheetCode?: string;
}

export interface ProjectTechnicalDetails {
  scopeNote: string;
  modelledElements: string[];
  documentationOutputs: string[];
  workflowsApplied: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: Discipline;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  gallery: ProjectImage[];
  software: SoftwareTool[];
  status: ProjectStatus;
  featured: boolean;
  isSample: boolean;
  sheetCode: string;
  driveLinks: DriveResource[];
  technicalDetails: ProjectTechnicalDetails;
}

export interface RevitFamily {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  thumbnailAlt: string;
  description: string;
  revitVersion: string;
  familyType: 'Loadable Family' | 'System Family' | 'Annotation Family';
  parametricFeatures: string[];
  fileFormats: FamilyFileFormat[];
  previewImages: ProjectImage[];
  downloadAvailable: boolean;
  driveResource?: DriveResource;
  isSample: boolean;
}

export interface SkillGroup {
  id: string;
  category:
    | 'Architecture'
    | 'Structure'
    | 'MEP'
    | 'Coordination'
    | 'Visualization'
    | 'Documentation';
  summary: string;
  tools: {
    name: string;
    capabilities: string[];
  }[];
}

export interface ProfileConfig {
  fullName: string;
  professionalTitle: string;
  disciplineLine: string;
  heroStatement: string;
  heroImage: string;
  heroImageAlt: string;
  introduction: string;
  disciplines: Discipline[];
  technicalSkills: SoftwareTool[];
  about: {
    bimInterests: string[];
    technicalBackground: string;
    areasOfSpecialization: string[];
    professionalObjectives: string[];
  };
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    locationLabel: string;
    availabilityNote: string;
  };
  resume: {
    localPath: string;
    driveUrl?: string;
    fileName: string;
  };
  site: {
    baseUrl: string;
    defaultTitle: string;
    defaultDescription: string;
  };
}

export interface NavItem {
  label: string;
  path: string;
  sheetNumber: string;
}
