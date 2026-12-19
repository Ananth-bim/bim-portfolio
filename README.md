# BIM Modeller Portfolio (`bim-portfolio`)

A static, recruiter-focused BIM Modeller portfolio built with React, TypeScript, Vite, and modern CSS for Architectural, Structural, and MEP BIM documentation, Navisworks coordination, Quantity Takeoff, and custom Revit families.

---

## 1. Local Setup (Fedora Linux & Neovim)

### Prerequisites
- Node.js 20 LTS or 22 LTS (`sudo dnf install nodejs`)
- Git (`sudo dnf install git`)
- Optional WebP compression tool: `sudo dnf install libwebp-tools`

### Installation & Development
```bash
git clone [https://github.com/Ananth-bim/bim-portfolio.git](https://github.com/Ananth-bim/bim-portfolio.git)
cd bim-portfolio
npm install --no-audit --no-fund
npm run dev
```

For slow connections, `npm install --prefer-offline` reuses cached packages on subsequent runs.

---

## 2. Personal Profile Configuration

Edit **`src/data/profile.ts`** to update:
- `fullName`
- `contact.email`
- `contact.linkedinUrl`
- `contact.githubUrl`
- `site.baseUrl`

---

## 3. Google Drive Integration

Store large project files (`.rvt`, `.rfa`, `.nwd`, multi-sheet `.pdf` sets, `.xlsx` BOQ files) in Google Drive using this folder structure:

```text
BIM-Portfolio/
├── Architectural/
├── Structural/
├── MEP/
├── BIM-Coordination/
├── Quantity-Takeoff/
├── Revit-Families/
├── Documentation/
└── Resume/
```

### Safe Public Sharing Rules
1. Only share files explicitly approved for public recruiter viewing. Keep private working models in restricted folders.
2. Right-click the approved file or folder → **Share** → **General access** → **Anyone with the link** (**Viewer**).
3. Copy the standard share link (`https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing` or `https://drive.google.com/drive/folders/<FOLDER_ID>?usp=sharing`).
4. Paste it into `driveLinks` in `src/data/projects.ts` or `driveResource` in `src/data/families.ts` with `isPublicApproved: true`.
5. Never embed Google OAuth credentials or API keys in frontend code.

---

## 4. Adding Projects (No Component Edits Needed)

1. Convert optimized screenshots/renders to WebP (recommended width `1600px`):
   ```bash
   cwebp -q 82 floor-plan.png -o public/images/architectural/project-01-plan.webp
   ```
2. Place images in the matching subfolder under `public/images/`.
3. Add or update the entry in `src/data/projects.ts`.
4. Set `isSample: false` and update `status` (`'Documented'` or `'Practice Model'`) when replacing sample entries.

---

## 5. Managing Revit Families

1. Place preview images inside `public/images/families/`.
2. Upload approved `.rfa` / `.pdf` packages to Google Drive (`BIM-Portfolio/Revit-Families/`) with public **Viewer** access.
3. Update `src/data/families.ts` (`downloadAvailable: true` for downloadable items, `false` for preview-only items).

---

## 6. Resume Management

- **Direct Static PDF:** Place your resume at `public/resume.pdf` and leave `resume.driveUrl: ''` in `src/data/profile.ts`.
- **Google Drive Hosted:** Upload to `BIM-Portfolio/Resume/` with public **Viewer** access and paste the link into `resume.driveUrl` in `src/data/profile.ts`.

---

## 7. Testing & Verification

```bash
npm run lint        # ESLint
npm run typecheck   # Strict TypeScript check
npm test            # Vitest + React Testing Library
npm run build       # Production build
npm run preview     # Preview built dist/ locally
```

---

## 8. GitHub Pages Deployment

1. Push to `main`.
2. In GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Live URL: `https://Ananth-bim.github.io/bim-portfolio/`
