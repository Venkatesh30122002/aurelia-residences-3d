# AURELIA RESIDENCES

### Interactive 3D Luxury Real Estate Website

Aurelia Residences is an interactive luxury real-estate website where visitors can explore a residential building in 3D, select floors, discover apartments, view floor plans, experience 360° room tours, and book property viewings.

## Features

- Interactive 3D residential building.
- Building rotation and zoom.
- Floor selection and highlighting.
- Apartment selection and details.
- Detailed apartment floor plans.
- 360° Living Room and Kitchen virtual tours.
- Property viewing booking form.
- Backend email notifications.
- Responsive website design.

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Three.js
- React Three Fiber
- React Three Drei
- CSS

**Backend**
- Bun
- Elysia
- Nodemailer
- SMTP

## Project Structure

```text
assement/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   └── package.json
├── backend/
│   ├── index.ts
│   └── package.json
├── README.md
└── .gitignore
```

## Local Installation

### 1. Frontend

```bash
cd frontend
bun install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Run:

```bash
bun run dev
```

Frontend: http://localhost:3000

### 2. Backend

```bash
cd backend
bun install
```

Configure `backend/.env`:

```env
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_email
SMTP_PASS=your_app_password
ADMIN_EMAIL=your_admin_email
```

Run:

```bash
bun run dev
```

Backend: http://localhost:4000

Health check: http://localhost:4000/health

## Booking Workflow

1. Visitor submits the property viewing form.
2. Frontend sends booking information to the backend.
3. Backend validates the request.
4. Backend sends an email notification through SMTP.
5. Frontend displays a confirmation message.

## Production Build

```bash
cd frontend
bun run build
```

## Security

- Store credentials in environment variables.
- Never upload `.env` or `.env.local`.
- Use `.env.example` files with placeholder values.
- Configure production environment variables securely.

## Assets and Licenses

Document the original source and license of every third-party panorama, texture, 3D model, icon, and image used in this project before publishing.

## Deployment

Planned deployment:

- Frontend: Vercel
- Backend: Render, Railway, or Fly.io

Production deployment and live URLs will be added after deployment.

## Project Status

Core application features have been implemented. The frontend production build has passed. Final verification, documentation, and deployment are in progress.
