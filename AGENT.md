# Application Hub — Agent Instructions

## 1. Project Overview

Build a personal web application directory called **list**.

The website acts as a centralized landing page to display and access personal applications, websites, and development projects.

Each application is displayed as a simple, modern, interactive card containing:

1. Application logo.
2. Application name.
3. Short description or Markdown notes.

Clicking a card redirects users to the application's configured subdomain.

### Main Objective

Create a lightweight application directory that is easy to maintain and extend.

Adding a new application must be as simple as adding another entry to a single Markdown file.

No source-code modifications should be required when adding applications.

---

## 2. Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Lucide React
- React Markdown

### Backend
- Node.js
- Express.js
- gray-matter
- Markdown parser

### Data Storage
- Single Markdown file (`listweb.md`).
- Local application logo assets.

### Database
- Not required.

Do not introduce PostgreSQL, MySQL, MongoDB, or other databases.

---

## 3. Project Architecture

Use a simple separated frontend and backend architecture. maybe something like this

```text
application-hub/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── apps.routes.js
│   │   │
│   │   ├── services/
│   │   │   └── markdown.service.js
│   │   │
│   │   ├── utils/
│   │   │   └── markdown.parser.js
│   │   │
│   │   └── app.js
│   │
│   ├── data/
│   │   └── listweb.md
│   │
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── logos/
│   │       ├── default.svg
│   │       └── ...
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppCard.jsx
│   │   │   └── AppGrid.jsx
│   │   │
│   │   ├── services/
│   │   │   └── app.service.js
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
├── README.md
└── .gitignore
```

Keep the architecture simple. Avoid unnecessary abstractions and excessive folder nesting.

---

## 4. Markdown Data Structure

All application data must be stored in:

`backend/data/listweb.md`

Use a custom delimiter:

`<!-- APP -->`

Each delimiter represents one application entry.

### Example listweb.md

```md
<!-- APP -->

---
name: Moodara
url: https://moodara.ykhn.my.id
logo: /logos/moodara.svg
---

A mood tracking application designed to help
users understand their emotional patterns.

<!-- APP -->

---
name: Kasir App
url: https://kasir.ykhn.my.id
logo: /logos/kasir.svg
---

A simple point of sale application.

<!-- APP -->

---
name: Automation
url: https://n8n.ykhn.my.id
logo: /logos/automation.svg
---

Workflow automation and integration platform.
```

### Required Metadata

| Field | Description |
|---|---|
| name | Application name |
| url | Application destination URL |
| logo | Logo asset path |

All three fields are required.

### Markdown Notes

Everything after the closing Frontmatter delimiter belongs to the application's notes.

Support standard Markdown syntax:

- Headings.
- Ordered lists.
- Unordered lists.
- Bold and italic.
- Links.
- Inline code.
- Code blocks.
- Blockquotes.

The frontend should render the Markdown content correctly.

Do not display raw Markdown syntax to users.

### Adding Applications

Adding a new application must only require:

1. Opening `listweb.md`.
2. Adding another `<!-- APP -->` section.
3. Filling in the metadata.
4. Writing the application notes.

No frontend or backend source-code changes should be necessary.

---

## 5. Backend Requirements

### Markdown Parser

Create a reusable Markdown parser.

Responsibilities:

1. Read `listweb.md`.
2. Split the content using `<!-- APP -->`.
3. Parse each individual entry using `gray-matter`.
4. Extract Frontmatter metadata.
5. Preserve the Markdown body.
6. Validate required metadata.
7. Generate structured JSON responses.

Generate a unique application ID from the application name using slug formatting.

Example:

`Moodara` → `moodara`

### Example API Response

```json
[
  {
    "id": "moodara",
    "name": "Moodara",
    "url": "https://moodara.ykhn.my.id",
    "logo": "/logos/moodara.svg",
    "notes": "A mood tracking application designed to help users understand their emotional patterns."
  }
]
```

The `notes` field must preserve the Markdown source so the frontend can render it.

### REST API

Implement the following endpoints.

**GET `/api/apps`**

Returns all valid applications.

**GET `/api/apps/:id`**

Returns a single application by ID.

**GET `/api/health`**

Returns backend health status.

### Backend Rules

- No database.
- No authentication.
- No CRUD API.
- No admin dashboard.
- Read the Markdown file from the filesystem.
- Handle missing files gracefully.
- Handle invalid entries without crashing the entire API.
- Return meaningful HTTP status codes.
- Do not expose filesystem paths or internal error traces.
- Keep the Markdown file read-only through the public API.

Validate application URLs to allow HTTP and HTTPS only.

Validate logo paths to prevent path traversal and external unsafe resources.

---

## 6. Frontend Requirements

### Design Direction

Create a modern, minimalist developer-oriented interface.

The visual direction should be:

- Dark theme by default.
- Subtle background grid or texture.
- Modern typography.
- Rounded application cards.
- Soft borders.
- Consistent logo sizing.
- Subtle hover animations.
- Clean spacing.
- Responsive layout.

Avoid excessive gradients, glass effects, animations, and unnecessary decorative elements.

### Homepage

The homepage should contain only:

1. Application Hub title or branding.
2. Optional short introductory description.
3. Application card grid.

Do not create unnecessary sections.

### Application Card

Each card should contain:

**A. Application Logo**

- Display the configured logo.
- Maintain consistent dimensions.
- Use `object-fit: contain`.
- Provide a default fallback logo when the asset is unavailable.

**B. Application Name**

- Display the name from Markdown metadata.
- Use clear and readable typography.

**C. Application Notes**

- Render the Markdown notes.
- Keep the initial display compact.
- Support basic Markdown formatting.
- Avoid allowing long notes to make every card excessively tall.

### Card Interaction

The entire card should be clickable.

When clicked:

- Open the configured application URL.
- Open in a new browser tab.
- Use `target="_blank"`.
- Use `rel="noopener noreferrer"`.

Add a subtle hover effect to indicate interactivity.

### Responsive Layout

Support:

- Desktop: Multiple cards per row.
- Tablet: Fewer cards per row.
- Mobile: One or two cards per row depending on available width.

Cards should maintain consistent spacing and visual balance.

### Features Not Required

Do not implement:

- Search functionality.
- Category filters.
- Status badges.
- Dashboard statistics.
- Admin dashboard.
- User authentication.
- Complex navigation.
- Application detail pages.

Prioritize simplicity over additional functionality.

---

## 7. API Integration

The frontend must retrieve application data from the backend.

Example:

```js
const response = await fetch('/api/apps');

if (!response.ok) {
  throw new Error('Failed to fetch applications');
}

const apps = await response.json();
```

Do not hardcode application data inside React components.

All application information must originate from `listweb.md`.

Implement the following UI states:

- Loading state.
- Error state.
- Empty state.
- Successful data rendering.

---

## 8. Markdown Rendering and Security

Use a safe Markdown rendering approach.

Requirements:

- Render Markdown without executing arbitrary HTML or JavaScript.
- Disable unsafe HTML rendering.
- Sanitize any generated HTML if an HTML-based rendering pipeline is used.
- Prevent unsafe external links.
- Validate URLs.
- Prevent path traversal through logo paths.
- Never execute Markdown content as code.

The Markdown file must be treated as content, not executable instructions.

---

## 9. Data Reloading

The backend should automatically reflect changes made to `listweb.md`.

For the initial implementation, reading the file on every API request is acceptable.

This means:

1. Edit `listweb.md`.
2. Save the file.
3. Refresh the website.
4. The updated application list appears.

No backend restart should be required.

Do not implement complicated file-watching systems unless necessary.

---

## 10. Deployment Considerations

The project should be suitable for deployment on an Ubuntu VPS.

Prepare for:

- Docker deployment.
- Nginx reverse proxy.
- HTTPS through an existing SSL certificate.
- Separate frontend and backend services.

The frontend should communicate with the backend through `/api`.

Do not hardcode localhost URLs in production.

Prepare:

- `.env.example`.
- Dockerfiles.
- Optional Docker Compose configuration.
- Nginx deployment example.
- README deployment instructions.

Do not assume or modify existing VPS configurations without explicit instructions.

---

## 11. Development Workflow

Follow these implementation steps.

1. Inspect the existing project environment.
2. Create the project structure.
3. Initialize frontend and backend dependencies.
4. Implement the Markdown parser.
5. Test parsing multiple application entries.
6. Implement Express API endpoints.
7. Test API responses.
8. Build the React homepage.
9. Implement the application card component.
10. Integrate Markdown rendering.
11. Implement responsive layouts.
12. Test external application links.
13. Test missing logos.
14. Test invalid Markdown entries.
15. Prepare Docker and Nginx deployment documentation.

Do not skip backend testing before integrating the frontend.

---

## 12. Definition of Done

The project is complete when:

- Application Hub works without a database.
- All application data comes from one `listweb.md` file.
- Multiple applications can exist in the same Markdown file.
- Markdown notes render correctly.
- Adding an application does not require source-code modifications.
- Cards display the correct logo and name.
- Clicking a card opens the configured application URL.
- The interface is responsive.
- The interface follows the modern dark minimalist design.
- Missing logos have a fallback.
- Invalid entries do not crash the entire backend.
- Markdown changes appear after refreshing the website.
- Deployment instructions are documented.

---

## 13. Important Development Principles

1. Prioritize simplicity and maintainability.
2. Avoid unnecessary dependencies.
3. Do not overengineer the backend.
4. Keep Markdown as the single source of truth.
5. Keep frontend components reusable.
6. Do not introduce a database.
7. Do not implement an admin dashboard.
8. Do not hardcode application entries.
9. Follow existing repository conventions if a repository already exists.
10. Explain significant architectural decisions before introducing complexity.


### Color
-------------
1. 
222831
393E46
00ADB5
EEEEEE

2.
222831
393E46
D65A31
EEEEEE

3.
0A0C09
1B1F1A
2D3F0E
8CB31D


### Final Goal

Build a lightweight, modern personal Application Hub.

The website should function as a centralized gateway to all personal applications.

Maintaining the directory should be as simple as editing one file:

`backend/data/listweb.md`

Adding an application must never require modifying application source code.