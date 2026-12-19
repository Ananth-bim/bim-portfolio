import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'architecture',
    category: 'Architecture',
    summary:
      'Architectural model authoring, spatial organization, envelope detailing, and sheet documentation.',
    tools: [
      {
        name: 'Autodesk Revit',
        capabilities: [
          'Floor plans, elevations, building sections, and enlarged callout details',
          'Wall assemblies, curtain walls, roofs, stairs, doors, and windows',
          'Material assignments, room schedules, and door/window schedules',
          'View templates, sheet layouts, and title block annotation standards',
        ],
      },
      {
        name: 'AutoCAD',
        capabilities: [
          '2D architectural drafting, layer standards, and CAD-to-BIM reference preparation',
          'Detail drawing cleanup and coordinated DWG export verification',
        ],
      },
    ],
  },
  {
    id: 'structure',
    category: 'Structure',
    summary:
      'Structural framing systems, foundation modelling, structural schedules, and analytical reference support.',
    tools: [
      {
        name: 'Autodesk Revit',
        capabilities: [
          'Isolated/strip foundations, pedestals, columns, beams, and structural slabs',
          'Structural framing plans, grid alignment, and section callouts',
          'Reinforcement modelling and documentation where specified',
          'Structural column, framing, and concrete volume schedules',
        ],
      },
      {
        name: 'STAAD.Pro',
        capabilities: [
          'Structural member layout understanding and geometry reference alignment',
          'Coordinating analytical member sizing updates with BIM framing models',
        ],
      },
    ],
  },
  {
    id: 'mep',
    category: 'MEP',
    summary:
      'Building services layout, routing coordination, and discipline-specific documentation views.',
    tools: [
      {
        name: 'Autodesk Revit',
        capabilities: [
          'HVAC air terminal placement and main/branch duct routing layouts',
          'Electrical lighting, power fixture placement, and conduit/cable tray routing',
          'Domestic water and sanitary plumbing pipe routing and equipment connections',
          'Section box and discipline coordination views for ceiling plenum clearance',
        ],
      },
    ],
  },
  {
    id: 'coordination',
    category: 'Coordination',
    summary:
      'Federated multidisciplinary model review, clash detection, and structured issue tracking.',
    tools: [
      {
        name: 'Navisworks',
        capabilities: [
          'Appending architectural, structural, and MEP models into federated NWF/NWD sets',
          'Rule-based clash detective matrix setup (e.g., Duct vs. Structural Beams)',
          'Clash grouping, saved viewpoints, redline markups, and HTML/PDF clash reports',
        ],
      },
    ],
  },
  {
    id: 'visualization',
    category: 'Visualization',
    summary:
      'Photorealistic and conceptual visual communication for exterior and interior architectural intent.',
    tools: [
      {
        name: 'SketchUp',
        capabilities: [
          'Conceptual massing, interior detailing, and camera composition staging',
          'Clean geometry preparation for rendering workflows',
        ],
      },
      {
        name: 'V-Ray',
        capabilities: [
          'Physically based material setup, daylighting, and artificial lighting scenes',
          'High-resolution architectural still renders for presentation boards',
        ],
      },
    ],
  },
  {
    id: 'documentation',
    category: 'Documentation',
    summary:
      'Model-driven quantities, construction drawing production, and traceable schedules.',
    tools: [
      {
        name: 'Quantity Takeoff',
        capabilities: [
          'Element-based material quantity extraction from Revit models',
          'Area calculations, room finish schedules, and structured BOQ spreadsheets',
        ],
      },
      {
        name: 'Schedules',
        capabilities: [
          'Multi-category schedules, calculated fields, sorting/grouping, and sheet placement',
          'Consistent parameter auditing to keep schedules synchronized with geometry',
        ],
      },
      {
        name: 'Construction drawings',
        capabilities: [
          'Dimensioning, tagging, keynotes, revision clouds, and PDF/DWG drawing issuance sets',
        ],
      },
    ],
  },
];
