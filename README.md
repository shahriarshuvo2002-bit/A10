# PixelMart — Digital Product Marketplace

A Next.js App Router + Express marketplace starter based on Assignment 10.

## Quick start (Windows)
1. Install Node.js LTS (one-time prerequisite).
2. Extract this ZIP.
3. Open the extracted `PixelMart` folder in VS Code.
4. Double-click `run.bat` (or run `npm run dev` in the terminal).
5. Open http://localhost:3000

The first run installs npm packages automatically. Keep the terminal open while using the app.

## Demo access
- Buyer: `buyer@pixelmart.demo` / `Demo123`
- Seller: `seller@pixelmart.demo` / `Demo123`
- Admin: `admin@pixelmart.demo` / `Demo123`

Demo authentication and sample data are for local UI evaluation only. Replace with production Better Auth/session verification before deployment.

## Structure
- `client/` — Next.js App Router frontend
- `server/` — Express API with demo in-memory data and optional MongoDB connection
- `.env.example` — environment variable template

## Environment variables
Copy `server/.env.example` to `server/.env` and configure `MONGODB_URI`, `JWT_SECRET`, `AI_API_KEY`, and payment keys for real integrations. The app can start locally without MongoDB and uses seeded demo data.

## Important production checklist
This is a runnable starter/demo, not a claim that every assessed requirement is production-complete. Before submission:
- Connect Better Auth with MongoDB adapter and verify sessions/JWT in Express middleware.
- Configure MongoDB Atlas, Stripe or SSLCommerz test/live credentials, and an AI provider key.
- Implement private digital-file storage and verified payment webhooks.
- Complete persistent database models, aggregation/indexes, ownership checks, tests, and deployment.
- Deploy frontend and backend, set production CORS/origins and environment variables, then add the actual live URL here.
- Make at least 20 meaningful client commits and 12 meaningful server commits from your own Git history; commits are not fabricated by this ZIP.

## Tech
Next.js, React, TypeScript, Tailwind CSS, Express, MongoDB/Mongoose (optional connection), Framer Motion, Lucide React.
