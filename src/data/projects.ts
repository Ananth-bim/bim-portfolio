import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'arch-01',
    slug: 'sample-architectural-residential-building',
    title: 'Sample: Multi-Storey Residential Architectural Model',
    category: 'Architectural BIM',
    description:
      'Sample template entry illustrating how an Architectural BIM project presents floor plans, elevations, building sections, door/window schedules, material assignments, and 3D cutaway views.',
    thumbnail: 'images/architectural/sample-arch-thumb.webp',
    thumbnailAlt: 'Architectural BIM 3D cutaway perspective and floor plan documentation preview',
    sheetCode: 'A-101',
    software: ['Autodesk Revit', 'AutoCAD'],
    status: 'Sample Template',
    featured: true,
    isSample: true,
    gallery: [
      {
        src: 'images/architectural/sample-arch-floorplan.webp',
        alt: 'Dimensioned architectural ground floor plan sheet',
        caption: 'Floor Plan — Dimensioned layout, room tags, and wall type annotations (Sample placeholder)',
        sheetCode: 'A-101',
      },
      {
        src: 'images/architectural/sample-arch-elevation.webp',
        alt: 'Architectural exterior elevations and level markers',
        caption: 'Elevations & Sections — Level datums, facade fenestration, and vertical circulation (Sample placeholder)',
        sheetCode: 'A-201',
      },
      {
        src: 'images/architectural/sample-arch-schedule.webp',
        alt: 'Door and window schedule extracted from Revit model',
        caption: 'Door, Window & Material Schedules — Parameter-driven architectural documentation (Sample placeholder)',
        sheetCode: 'A-601',
      },
    ],
    driveLinks: [
      {
        label: 'Architectural Drawing Set (PDF)',
        description: 'Replace URL with your public Google Drive share link for compiled floor plans, elevations, and sections.',
        fileType: 'PDF',
        url: 'https://drive.google.com/file/d/REPLACE_WITH_ARCH_PDF_ID/view?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template demonstrating Architectural BIM documentation structure. Replace with actual project scope before publishing to recruiters.',
      modelledElements: [
        'Exterior and interior layered wall assemblies with material assignments',
        'Doors, windows, curtain wall mullions, and vertical circulation stairs',
        'Floor slabs, roof assemblies, ceilings, and exterior facade detailing',
      ],
      documentationOutputs: [
        'Dimensioned floor plans with room tags and area annotations',
        'North, South, East, and West elevations with datum levels',
        'Longitudinal and transverse building sections with detail callouts',
        'Door schedule, window schedule, and room finish schedule',
      ],
      workflowsApplied: [
        'CAD reference underlay cleanup in AutoCAD prior to Revit authoring',
        'Consistent view templates and sheet numbering',
      ],
    },
  },
  {
    id: 'str-01',
    slug: 'sample-structural-rcc-framing-model',
    title: 'Sample: RCC Structural Framing & Foundation Model',
    category: 'Structural BIM',
    description:
      'Sample template entry demonstrating structural modelling of isolated foundations, columns, beams, slabs, framing plans, reinforcement details where modelled, and concrete schedules.',
    thumbnail: 'images/structural/sample-str-thumb.webp',
    thumbnailAlt: 'Structural BIM 3D concrete framing model showing foundations, columns, and beams',
    sheetCode: 'S-101',
    software: ['Autodesk Revit', 'STAAD.Pro'],
    status: 'Sample Template',
    featured: true,
    isSample: true,
    gallery: [
      {
        src: 'images/structural/sample-str-foundation.webp',
        alt: 'Structural foundation layout plan with column grid tags',
        caption: 'Foundation Layout — Footing plan, pedestals, and structural grid alignment (Sample placeholder)',
        sheetCode: 'S-101',
      },
      {
        src: 'images/structural/sample-str-framing.webp',
        alt: '3D structural beam and slab framing isometric view',
        caption: 'Structural Framing — Columns, primary/secondary beams, and slab openings (Sample placeholder)',
        sheetCode: 'S-201',
      },
      {
        src: 'images/structural/sample-str-rebar.webp',
        alt: 'Reinforcement detailing section and structural schedule',
        caption: 'Reinforcement & Schedules — Typical column/footing detailing and concrete takeoff (Sample placeholder)',
        sheetCode: 'S-401',
      },
    ],
    driveLinks: [
      {
        label: 'Structural Framing & Schedule Pack (PDF)',
        description: 'Replace URL with your public Google Drive share link for structural sheets.',
        fileType: 'PDF',
        url: 'https://drive.google.com/file/d/REPLACE_WITH_STR_PDF_ID/view?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template for Structural BIM presentation. Only list reinforcement detailing for elements actually modelled in your project.',
      modelledElements: [
        'Isolated and combined foundations with pedestals',
        'Reinforced concrete columns aligned to shared structural grids',
        'Primary and secondary beams, tie beams, and structural floor slabs',
        'Selected column and beam reinforcement assemblies (where modelled)',
      ],
      documentationOutputs: [
        'Foundation layout plan and column schedule',
        'Typical floor framing plans with beam tags and top-of-slab elevations',
        'Structural section views and material volume schedules',
      ],
      workflowsApplied: [
        'Shared grid and level coordination with architectural reference model',
        'Member section alignment cross-checked against STAAD.Pro layout geometry',
      ],
    },
  },
  {
    id: 'mep-01',
    slug: 'sample-mep-services-coordination-model',
    title: 'Sample: Commercial Floor MEP Systems Layout',
    category: 'MEP BIM',
    description:
      'Sample template entry for presenting HVAC duct routing, electrical fixture/tray layouts, plumbing piping, mechanical equipment placement, and ceiling plenum coordination views.',
    thumbnail: 'images/mep/sample-mep-thumb.webp',
    thumbnailAlt: 'MEP BIM isometric view of HVAC ducts, electrical trays, and plumbing lines',
    sheetCode: 'M-101',
    software: ['Autodesk Revit'],
    status: 'Sample Template',
    featured: true,
    isSample: true,
    gallery: [
      {
        src: 'images/mep/sample-mep-hvac.webp',
        alt: 'HVAC ductwork and diffuser layout plan',
        caption: 'HVAC Layout — Supply/return duct routing, terminals, and AHU placement (Sample placeholder)',
        sheetCode: 'M-101',
      },
      {
        src: 'images/mep/sample-mep-plumbing.webp',
        alt: 'Plumbing domestic water and drainage piping isometric',
        caption: 'Plumbing & Electrical — Sloped drainage lines, domestic supply, and tray clearances (Sample placeholder)',
        sheetCode: 'P-101',
      },
    ],
    driveLinks: [
      {
        label: 'MEP Coordination Views & Plans (PDF)',
        description: 'Replace URL with your public Google Drive share link.',
        fileType: 'PDF',
        url: 'https://drive.google.com/file/d/REPLACE_WITH_MEP_PDF_ID/view?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template. When replacing with your own project, document strictly the MEP systems that are genuinely modelled—never claim unmodelled systems.',
      modelledElements: [
        'HVAC supply and return ductwork with fittings and air terminals',
        'Plumbing domestic water supply and sloped sanitary drainage piping',
        'Electrical lighting layouts, panel placement, and cable tray routing',
        'Mechanical equipment clearances and maintenance access zones',
      ],
      documentationOutputs: [
        'Discipline-specific HVAC, electrical, and plumbing floor plans',
        '3D coordination section boxes showing ceiling plenum elevation hierarchy',
        'Mechanical equipment and air terminal schedules',
      ],
      workflowsApplied: [
        'System color-coding filters for rapid visual verification',
        'Elevation layering to reduce structural beam and ceiling conflicts',
      ],
    },
  },
  {
    id: 'coord-01',
    slug: 'sample-navisworks-federated-clash-detection',
    title: 'Sample: Multidisciplinary Federated Model & Clash Detection',
    category: 'BIM Coordination',
    description:
      'Sample template entry illustrating Navisworks model federation, clash matrix setup between Structural and MEP disciplines, viewpoint snapshots, and structured clash reports.',
    thumbnail: 'images/coordination/sample-coord-thumb.webp',
    thumbnailAlt: 'Navisworks federated model showing highlighted clash detection viewpoint',
    sheetCode: 'C-101',
    software: ['Navisworks', 'Autodesk Revit'],
    status: 'Sample Template',
    featured: true,
    isSample: true,
    gallery: [
      {
        src: 'images/coordination/sample-coord-federated.webp',
        alt: 'Federated architectural, structural, and MEP model in Navisworks',
        caption: 'Federated Model — Combined NWF coordination set across disciplines (Sample placeholder)',
        sheetCode: 'C-101',
      },
      {
        src: 'images/coordination/sample-coord-clash.webp',
        alt: 'Navisworks clash detective report and highlighted beam-duct intersection',
        caption: 'Clash Detection — Grouped clashes, tolerance settings, and resolved routing view (Sample placeholder)',
        sheetCode: 'C-201',
      },
    ],
    driveLinks: [
      {
        label: 'Sample Coordination Clash Report (PDF)',
        description: 'Replace URL with your public Google Drive share link for clash reports.',
        fileType: 'PDF',
        url: 'https://drive.google.com/file/d/REPLACE_WITH_COORD_PDF_ID/view?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template for Navisworks BIM Coordination deliverables. Replace with your own clash test matrices and verified coordination screenshots.',
      modelledElements: [
        'Federated Architectural, Structural, and MEP NWC exports',
        'Search sets organized by discipline and building level',
      ],
      documentationOutputs: [
        'Clash Detective test matrix (Structural Beams vs. HVAC Ducts & Pipes)',
        'Annotated saved viewpoints showing before/after rerouting verification',
        'Exported HTML/PDF clash summary report',
      ],
      workflowsApplied: [
        'Hard clash and clearance tolerance testing in Autodesk Navisworks',
        'Clash grouping by grid intersection and level for efficient resolution',
      ],
    },
  },
  {
    id: 'qto-01',
    slug: 'sample-quantity-takeoff-boq-extraction',
    title: 'Sample: Model-Based Quantity Takeoff & BOQ Documentation',
    category: 'Quantity Takeoff',
    description:
      'Sample template entry presenting material quantity extraction from Revit schedules, gross/net floor area calculations, and structured BOQ summary documentation.',
    thumbnail: 'images/thumbnails/sample-qto-thumb.webp',
    thumbnailAlt: 'Revit material takeoff schedules and structured BOQ spreadsheet overview',
    sheetCode: 'Q-101',
    software: ['Autodesk Revit', 'Quantity Takeoff'],
    status: 'Sample Template',
    featured: false,
    isSample: true,
    gallery: [
      {
        src: 'images/thumbnails/sample-qto-schedule.webp',
        alt: 'Revit concrete and masonry material takeoff schedule',
        caption: 'Material Takeoff — Parameter-verified concrete, masonry, and finish volumes (Sample placeholder)',
        sheetCode: 'Q-101',
      },
      {
        src: 'images/thumbnails/sample-qto-area.webp',
        alt: 'Color-coded area plan and room area summary schedule',
        caption: 'Area Calculations — Gross floor area and net usable room area plans (Sample placeholder)',
        sheetCode: 'Q-201',
      },
    ],
    driveLinks: [
      {
        label: 'Quantity Takeoff Summary Workbook (XLSX)',
        description: 'Replace URL with your public Google Drive share link for BOQ/schedule exports.',
        fileType: 'XLSX',
        url: 'https://drive.google.com/file/d/REPLACE_WITH_QTO_XLSX_ID/view?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template illustrating Quantity Takeoff documentation without fabricated pricing or project budgets.',
      modelledElements: [
        'Audited wall, slab, column, beam, and door/window element parameters',
        'Defined room boundaries and color-filled area schemes',
      ],
      documentationOutputs: [
        'Revit material takeoff schedules (concrete volume, masonry area, finishes)',
        'Door, window, and structural element count schedules',
        'Structured BOQ quantity sheet exported for spreadsheet verification',
      ],
      workflowsApplied: [
        'Duplicate-element and join-geometry checks prior to schedule export',
        'Level-by-level grouping and subtotal validation',
      ],
    },
  },
  {
    id: 'fam-proj-01',
    slug: 'sample-parametric-revit-family-library-pack',
    title: 'Sample: Parametric Door, Window & Furniture Family Set',
    category: 'Revit Families',
    description:
      'Sample template entry documenting custom parametric Revit families built with reference planes, dimensional constraints, visibility states, and multi-type flexibility.',
    thumbnail: 'images/families/sample-family-pack-thumb.webp',
    thumbnailAlt: 'Parametric Revit family geometry with reference planes and dimension constraints',
    sheetCode: 'F-101',
    software: ['Autodesk Revit'],
    status: 'Sample Template',
    featured: false,
    isSample: true,
    gallery: [
      {
        src: 'images/families/sample-family-door.webp',
        alt: 'Parametric double-leaf timber door Revit family preview',
        caption: 'Parametric Constraints — Reference planes, width/height flex tests, and material parameters (Sample placeholder)',
        sheetCode: 'F-101',
      },
    ],
    driveLinks: [
      {
        label: 'Public Revit Family Folder (Google Drive)',
        description: 'Replace URL with your public Google Drive folder link containing approved RFA downloads.',
        fileType: 'Folder',
        url: 'https://drive.google.com/drive/folders/REPLACE_WITH_FAMILIES_FOLDER_ID?usp=sharing',
        isPublicApproved: true,
      },
    ],
    technicalDetails: {
      scopeNote:
        'Sample template. See the dedicated Revit Families catalog page for individual downloadable family specifications.',
      modelledElements: [
        'Parametric door and window assemblies with adjustable frame depth and hardware',
        'Coarse, Medium, and Fine detail-level visibility controls',
      ],
      documentationOutputs: [
        'Family flexing verification views and parameter summary sheets',
        'Clean host-tested .RFA deliverables ready for project insertion',
      ],
      workflowsApplied: [
        'Reference-plane-first modelling to maintain stable flexing across dimensions',
        'Shared parameter readiness for project scheduling',
      ],
    },
  },
  {
    id: 'vis-01',
    slug: 'sample-architectural-3d-visualization-study',
    title: 'Sample: Exterior & Interior Daylight Visualization Study',
    category: '3D Visualization',
    description:
      'Sample template entry for showcasing architectural exterior and interior renders produced with SketchUp and V-Ray, emphasizing daylighting, materiality, and camera composition.',
    thumbnail: 'images/thumbnails/sample-vis-thumb.webp',
    thumbnailAlt: 'Architectural daylight visualization render preview',
    sheetCode: 'V-101',
    software: ['SketchUp', 'V-Ray', 'Autodesk Revit'],
    status: 'Sample Template',
    featured: false,
    isSample: true,
    gallery: [
      {
        src: 'images/thumbnails/sample-vis-exterior.webp',
        alt: 'Architectural exterior perspective render with natural sunlight',
        caption: 'Exterior Perspective — Material calibration and natural sun lighting study (Sample placeholder)',
        sheetCode: 'V-101',
      },
      {
        src: 'images/thumbnails/sample-vis-interior.webp',
        alt: 'Architectural interior space lighting and material render',
        caption: 'Interior Study — Balanced natural and artificial lighting presentation (Sample placeholder)',
        sheetCode: 'V-102',
      },
    ],
    driveLinks: [],
    technicalDetails: {
      scopeNote:
        'Sample template. Only display genuine renders created from your own BIM/3D models—never use generic stock or AI-generated imagery presented as actual project work.',
      modelledElements: [
        'Clean architectural exterior shell and interior finish geometry',
        'Configured physically based materials and camera views',
      ],
      documentationOutputs: [
        'High-resolution WebP/PNG presentation renders',
        'Material and lighting study comparisons',
      ],
      workflowsApplied: [
        'Geometry cleanup and UV mapping in SketchUp',
        'V-Ray daylight dome, artificial light balance, and post-exposure control',
      ],
    },
  },
];

export const allDisciplines = [
  'Architectural BIM',
  'Structural BIM',
  'MEP BIM',
  'BIM Coordination',
  'Quantity Takeoff',
  'Revit Families',
  '3D Visualization',
] as const;

export const allSoftwareTools = [
  'Autodesk Revit',
  'AutoCAD',
  'Navisworks',
  'STAAD.Pro',
  'SketchUp',
  'V-Ray',
  'Quantity Takeoff',
] as const;
