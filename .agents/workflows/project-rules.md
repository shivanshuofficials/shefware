---
description: Shefware efficient development rules and workflow
---

# Shefware Project Workflow & Rules

This workflow contains essential rules for navigating and modifying the Shefware project efficiently. Follow these closely during every task.

## 1. Project Navigation & Boundaries
- **Split Stack**: The project is split into a Vite React frontend (`frontend/`) and an Express backend (`backend/`).
- **Dependencies**: Do not run `npm install` at the root for module additions. Run `npm install <package> --prefix frontend` or `npm install <package> --prefix backend` depending on where the dependency is needed.
- **Run the Stack**: To verify the app locally, run `npm run dev` from the root directory which launches both simultaneously.

## 2. The Ralph Loop Protocol
- **Planning First**: When given a new objective, check `PRD.md` for context and `progress.txt` for recent development history.
- **Atomic Tasks**: Break tasks down atomically. Complete one small thing securely, verify it, then move to the next.
- **Tracking**: Always update `progress.txt` with what you have just completed to maintain an accurate development log for the user.

## 3. Frontend Principles (Vite + React 19)
- **Vanilla CSS Only**: Stick strictly to Vanilla CSS (located in `index.css` and `App.css`) via custom semantic classes and variables. Avoid writing raw inline styles or pulling in CSS frameworks (e.g. Tailwind) unless strictly explicitly mandated.
- **Performance Driven**: Shefware aims for a Lighthouse score > 90. 
  - Ensure any new large libraries are dynamically imported/lazy-loaded.
  - Implement path-based imports for icon libraries like `lucide-react`.
  - Splitting monolithic components into structural and lazy-loaded logic is required.
- **Design Quality**: The web UI must look modern, professional, and enterprise-grade. Use smooth gradients, structural integrity, and proper typography.

## 4. Backend Principles (Node/Express)
- **Environment**: Do not expose `.env` variables or keys in code. Look at `.env.example` in `backend/` or `frontend/` if uncertain about what variables exist.
- **Authentication**: Shefware relies on Clerk for auth. When creating new API routes or protected views, ensure Clerk middleware/validation is integrated according to the project's standards.

## 5. Development Mindset
- **Testing Before Prompting**: If you write code, don't ask the user how it looks until you are reasonably sure you didn't break the build.
- **Zero-Cruft**: If you find unused code (like dummy sections from prototyping, or old imports), cleanly extract and remove them if they affect performance bundle size.

To initiate work under these rules smoothly, you may start your session by reviewing `PRD.md` and listing the open tasks.
