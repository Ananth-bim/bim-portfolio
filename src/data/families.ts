import type { RevitFamily } from '../types/portfolio';

export const revitFamilies: RevitFamily[] = [
  {
    id: 'fam-door-01',
    name: 'Sample: Parametric Glazed Double Door',
    category: 'Doors',
    thumbnail: 'images/families/sample-door-family.webp',
    thumbnailAlt: 'Parametric glazed double door Revit family 3D and plan preview',
    description:
      'Sample family entry demonstrating a wall-hosted parametric double door with adjustable width, height, frame depth, swing angle, and material controls.',
    revitVersion: 'Revit 2022+',
    familyType: 'Loadable Family',
    parametricFeatures: [
      'Parametric Rough Width, Rough Height, and Wall Thickness adaptation',
      'Toggleable vision panel glazing and adjustable frame profile depth',
      'Symbolic 2D plan swing lines with Coarse/Medium/Fine detail levels',
      'Instance-controlled material parameters for leaf, frame, and glazing',
    ],
    fileFormats: ['RFA', 'PDF', 'PNG'],
    previewImages: [
      {
        src: 'images/families/sample-door-family.webp',
        alt: '3D isometric preview of parametric double door Revit family',
        caption: '3D Isometric Preview — Flexed standard width & height configuration (Sample placeholder)',
      },
      {
        src: 'images/families/sample-door-family-plan.webp',
        alt: '2D symbolic floor plan and elevation view of double door family',
        caption: 'Plan & Elevation Detail — Symbolic swing lines and frame clearance (Sample placeholder)',
      },
    ],
    downloadAvailable: true,
    driveResource: {
      label: 'Download RFA Package (Google Drive)',
      fileType: 'RFA',
      url: 'https://drive.google.com/file/d/REPLACE_WITH_DOOR_RFA_ID/view?usp=sharing',
      isPublicApproved: true,
    },
    isSample: true,
  },
  {
    id: 'fam-window-01',
    name: 'Sample: Aluminum Louvered Casement Window',
    category: 'Windows',
    thumbnail: 'images/families/sample-window-family.webp',
    thumbnailAlt: 'Parametric aluminum casement window Revit family preview',
    description:
      'Sample family entry showcasing a modular window assembly with configurable mullion divisions, sill depth, and exterior shading fins.',
    revitVersion: 'Revit 2022+',
    familyType: 'Loadable Family',
    parametricFeatures: [
      'Parametric overall width, height, and sill height offset',
      'Configurable mullion array count based on opening width',
      'Optional exterior sill and head drip edge visibility toggle',
    ],
    fileFormats: ['RFA', 'JPG', 'PDF'],
    previewImages: [
      {
        src: 'images/families/sample-window-family.webp',
        alt: 'Parametric aluminum window Revit family 3D view',
        caption: 'Window Assembly — Adjustable mullion spacing and sill extrusion (Sample placeholder)',
      },
    ],
    downloadAvailable: true,
    driveResource: {
      label: 'Download Window RFA (Google Drive)',
      fileType: 'RFA',
      url: 'https://drive.google.com/file/d/REPLACE_WITH_WINDOW_RFA_ID/view?usp=sharing',
      isPublicApproved: true,
    },
    isSample: true,
  },
  {
    id: 'fam-mep-01',
    name: 'Sample: Ceiling Diffuser with Plenum Box',
    category: 'Mechanical Equipment / Air Terminals',
    thumbnail: 'images/families/sample-diffuser-family.webp',
    thumbnailAlt: 'HVAC ceiling diffuser with plenum box and duct connector preview',
    description:
      'Sample MEP family entry illustrating a ceiling-hosted supply air diffuser with parameterized neck diameter, airflow connector, and plenum box clearance.',
    revitVersion: 'Revit 2022+',
    familyType: 'Loadable Family',
    parametricFeatures: [
      'Parametric face size (600x600mm standard module) and neck diameter',
      'Configured Supply Air MEP duct connector with flow parameter',
      'Clearance zone geometry toggle for Navisworks coordination checks',
    ],
    fileFormats: ['RFA', 'RVT', 'PNG'],
    previewImages: [
      {
        src: 'images/families/sample-diffuser-family.webp',
        alt: 'MEP ceiling diffuser family with duct connector',
        caption: 'MEP Connector View — Duct neck parameter and ceiling host plane (Sample placeholder)',
      },
    ],
    downloadAvailable: false,
    isSample: true,
  },
  {
    id: 'fam-anno-01',
    name: 'Sample: Architectural Sheet Title Block & Drawing Tags',
    category: 'Annotation',
    thumbnail: 'images/families/sample-annotation-family.webp',
    thumbnailAlt: 'ISO A1/A3 title block and multi-category tag family preview',
    description:
      'Sample annotation family set featuring clean A1/A3 title blocks, north arrow, graphic scale bar, and consistent door/room/beam tags.',
    revitVersion: 'Revit 2022+',
    familyType: 'Annotation Family',
    parametricFeatures: [
      'ISO A1 and A3 sheet frame templates with revision schedule block',
      'Consistent label hierarchy mapped to project information parameters',
      'Clean graphic readability when plotted to monochrome or color PDF',
    ],
    fileFormats: ['RFA', 'PDF'],
    previewImages: [
      {
        src: 'images/families/sample-annotation-family.webp',
        alt: 'Architectural title block layout preview',
        caption: 'Title Block Layout — Revision block, north symbol, and drawing metadata (Sample placeholder)',
      },
    ],
    downloadAvailable: true,
    driveResource: {
      label: 'Download Title Block Pack (Google Drive)',
      fileType: 'RFA',
      url: 'https://drive.google.com/file/d/REPLACE_WITH_TITLEBLOCK_RFA_ID/view?usp=sharing',
      isPublicApproved: true,
    },
    isSample: true,
  },
];
