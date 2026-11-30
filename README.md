# ColorForge

**Create. Customize. Preview. Export.**

ColorForge is a browser-based theme editor that helps you create, customize, and manage color systems for your projects. Start with a ready-made palette or build your own, fine-tune individual design tokens, and see your changes applied instantly across different interface previews.

Build consistent light and dark themes, save your work, share palettes, and export ready-to-use CSS variables.

---

## Features

### 🎨 Theme Editor

- Explore a collection of built-in color palettes.
- Customize individual semantic color tokens.
- Edit HEX color values and copy them to your clipboard.
- Search through built-in and saved palettes.
- Reset customized palettes to their original values.
- See changes reflected instantly in the preview.

### 🌓 Independent Light & Dark Themes

- Customize light and dark theme variants independently.
- Switch between appearance modes while editing.
- Maintain separate color values for each mode.
- Preview both themes without losing your customizations.
- Share and export palettes with both theme variants.

### 💾 Palette Management

- Save custom palettes with personalized names.
- Browse and reuse saved palettes.
- Search for palettes by name.
- Generate shareable palette URLs.
- Restore shared themes from their URLs.
- Export palettes as JSON files.
- Import previously exported palette data.

### 🖥️ Live Interface Previews

See how your theme looks across different interface layouts:

| Preview | Description |
| --- | --- |
| **Cards** | A collection of UI cards and components. |
| **Dashboard** | A dashboard layout with statistics and data visualizations. |
| **Application** | A project management interface with workspace elements and tasks. |
| **Marketing** | A landing page layout with features, testimonials, and pricing sections. |

Additional preview capabilities:

- Instant theme synchronization.
- Switch between preview layouts.
- Full-screen preview workspace.
- Responsive interface layouts.

### ✍️ Typography Settings

- Choose from multiple font families.
- Preview typography changes throughout the interface.
- Customize the visual identity of your theme.

Available font families:

- Inter
- Geist
- System
- Arial
- Georgia
- Monospace

### ⚙️ Global Design Settings

- Customize the global border radius.
- Preview radius changes on interface components.
- Keep design settings consistent across previews.

### ♿ Accessibility

- Inspect foreground and background color contrast.
- Review contrast results while customizing colors.
- Use accessibility settings to make more readable themes.

### 📦 Developer Exports

- Export palettes as JSON.
- Generate CSS custom properties.
- Export light and dark theme variables.
- Include typography and global radius settings in CSS exports.
- Copy generated CSS.
- Download CSS files for use in other projects.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | UI development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS v4 | Styling |
| React Router | Client-side routing |
| Lucide React | Icons |
| Sonner | Toast notifications |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/KrehantGajjar10/ColorForge.git
```

**2. Navigate to the application directory**

```bash
cd ColorForge/colorforge
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open ColorForge**

Visit the local URL displayed in your terminal. By default:

```text
http://localhost:5173
```

---

## Available Scripts

Run these commands from the `colorforge/` directory.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript checks and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

---

## Application Routes

| Route | Description |
| --- | --- |
| `/` | ColorForge landing page |
| `/editor` | Theme customization workspace |

---

## Project Structure

```text
ColorForge/
│
├── colorforge/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── palette/
│   │   │
│   │   ├── context/
│   │   │   ├── ThemeContext.tsx
│   │   │   ├── theme-context.ts
│   │   │   └── useTheme.ts
│   │   │
│   │   ├── data/
│   │   │
│   │   ├── features/
│   │   │   └── editor/
│   │   │       ├── components/
│   │   │       └── editor.types.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   └── HomePage.tsx
│   │   │
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.ts
│   └── TypeScript configuration
│
└── README.md
```

---

## Data & Storage

ColorForge currently runs entirely in the browser and does not require a backend server or database.

Browser local storage is used to preserve supported application data, including:

- Selected palette and customized theme values.
- Saved palettes.
- Appearance preference.
- Typography preference.
- Global design settings.

Palette sharing uses URL-based theme data, allowing customized palettes to be shared and restored through generated links.

---

## Contributing

Suggestions, bug reports, and contributions are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Run the available checks.
5. Submit a pull request.

---

## Author

**Krehant Gajjar**

- GitHub: [@KrehantGajjar10](https://github.com/KrehantGajjar10)

---

<p align="center">
  Made for curious minds and colorful ideas.
</p>

<p align="center">
  If you find ColorForge useful, consider giving the repository a ⭐
</p>