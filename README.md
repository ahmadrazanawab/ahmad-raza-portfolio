
# MD Ahmad Raza — Full Stack Developer
Hi 👋 I'm **MD Ahmad Raza**, a Full Stack Developer with around **1 year of professional experience** building modern and responsive web applications.

I have professional experience working with frontend and backend technologies and enjoy building complete web applications from frontend interfaces to backend APIs and database integration.

## 👨‍💻 About Me

- 💼 Around **1 year of professional Full Stack Development experience**
- 🎓 Currently pursuing **MCA — 2nd Year, 3rd Semester**
- 📍 Based in **Pune, Maharashtra**
- 🔎 Currently **looking for full-time software development opportunities**
- 🚀 Interested in **Full Stack, React.js, and Next.js Developer** roles
- 🧩 Currently strengthening **Data Structures & Algorithms and problem-solving skills**

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- React.js
- Next.js
- TypeScript
- Tailwind CSS
- Redux Toolkit
- React Hook Form
- Zod

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Role-Based Access Control
- Nodemailer
- Cloudinary

### Databases
- MongoDB
- MongoDB Atlas
- Mongoose
- PostgreSQL
- Prisma
- MySQL

### Tools & Platforms
- Git
- GitHub
- VS Code
- Postman
- Vite
- npm
- Vercel

## 🚀 Featured Projects

### 🏥 Healthcare Appointment Management System
A full-stack healthcare platform for managing doctors, patients, appointments, authentication, and online/offline consultations.

**Technologies:** Next.js, React.js, TypeScript, Node.js, Express.js, MongoDB

### 🎓 College Event Management System
A platform for managing college events, registrations, and student participation with separate functionality for administrators and students.

**Technologies:** Next.js, React.js, TypeScript, MongoDB, Node.js

### 📝 iNotebook
A full-stack note management application with user authentication and CRUD functionality.

**Technologies:** MERN Stack, TypeScript, JWT

### 💼 Portfolio Website
My personal developer portfolio showcasing my skills, experience, projects, and professional background.

**Technologies:** Next.js, TypeScript, Tailwind CSS

## 📚 Currently Learning

- Data Structures & Algorithms
- Advanced JavaScript & TypeScript
- Advanced React.js & Next.js
- Backend Architecture
- Database Design
- System Design
- Software Engineering Best Practices

## 🎯 Career Objective

I am looking for a **full-time software development opportunity** where I can apply my existing technical skills, contribute to real-world projects, learn from experienced professionals, and grow into a strong Full Stack Engineer.

## 📫 Connect With Me

- 💼 LinkedIn: [Add your LinkedIn URL]
- 💻 GitHub: [Add your GitHub URL]
- 🌐 Portfolio: [Add your Portfolio URL]
- 📧 Email: [Add your professional email]

---

⭐ If you find my projects interesting, feel free to explore my repositories.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Contact Message Storage

Contact submissions are stored locally in `data/messages.json`. The file is created when needed and is excluded from Git because it can contain personal information.

This filesystem storage is intended for local development only. Vercel serverless functions do not provide reliable persistent or shared local files; use a persistent storage provider before deploying contact storage there.

If an unclean shutdown leaves `data/messages.json.lock`, confirm no application process is writing messages before removing the stale lock.

The admin dashboard is protected by a signed, HTTP-only session cookie. Configure `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `SESSION_SECRET` in the private `.env.local` file before signing in. The password is plain text in that private environment file; never expose it to client code or commit it.

Email replies are unavailable until an email provider is configured.
