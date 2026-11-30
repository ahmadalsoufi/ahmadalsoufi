"use client";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ahmad Alsoufi | Resume",
  description: `Full-Stack Developer building web applications with Next.js,
            TypeScript, React, PostgreSQL, and Prisma ORM. Experienced
            implementing stateless JWT authentication, role-based access control
            (RBAC), server actions, and route caching, deployed via Git, GitHub,
            and Vercel. Bilingual in Arabic and English. Based in Abu Dhabi, UAE
            with a valid visa.`,
  authors: {
    name: "Ahmad Alsoufi",
    url: "https://GitHub.com/ahmadalsoufi",
  },
};

const myInfo = [
  {
    label: "+971 58 126 4691",
    href: "tel:+971581264691",
  },
  {
    label: "ahmad.s.alsoufi@gmail.com",
    href: "mailto:ahmad.s.alsoufi@gmail.com",
  },
  {
    label: "linkedin.com/in/ahmadalsoufi",
    href: "https://www.linkedin.com/in/ahmadalsoufi/",
  },
  {
    label: "github.com/ahmadalsoufi",
    href: "https://github.com/ahmadalsoufi",
  },
];

const coursework = [];

const skills = {
  Frontend: [
    "HTML",
    "CSS",
    "Tailwind CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
  ],
  "Backend & Databases": [
    "PostgreSQL",
    "Prisma ORM",
    "JWT Authentication",
    "Role-Based Access Control (RBAC)",
    "REST APIs",
    "Server Actions",
    "Neon",
  ],
  "Tools & Deployment": [
    "Git",
    "GitHub",
    "Strapi (CMS)",
    "Cloudinary",
    "Vercel",
  ],
};

const languages = ["Arabic (Native)", "English (Professional)"];

const projects = [
  {
    title: "Multi-user Blogging Web App",
    texts: [
      "Developed a multi-user blogging web app where users register, log in, and send, edit, read, and delete posts.",
      "Applied stateless JWT authentication & authorization using bcrypt and jose.",
      "Implemented Role-Based Access Control (User, Admin, Super Admin)",
      "Applied security best practices using data access layers (DAL) & data transfer objects (DTO).",
      "Added account statuses (Active, Banned) with protective rules enforced at DAL.",
      "Created Context API for active-user state, which is used for UI-only checks.",
      "Made an Admin panel with search filtering via query parameters to search for a user.",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Neon",
    ],
    fullstack: true,
    url: "https://soyorek.com",
  },
  {
    title: "Personal Portfolio",
    texts: [
      "A living project that continuously updates with my latest work, tech stack, and my current status.",
      "Integrated Prisma ORM for content management and Neon for persistent database storage.",
      "Built a contact form using Next.js server actions and Resend to process and store submissions.",
      "Applied route caching strategies to deliver instant page loads.",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Neon",
      "Resend",
    ],
    fullstack: true,
    url: "https://ahmadalsoufi.com",
    github: "https://GitHub.com/ahmadalsoufi/my-portfolio-fullstack",
  },

  {
    title: "Custom Landing Page",
    texts: [
      "Responsive design layouts with HTML and CSS.",
      "Appealing and smooth behavior with features such as custom lazy loading added via Vanilla JavaScript.",
    ],
    fullstack: false,
    url: null,
    github: "https://GitHub.com/ahmadalsoufi/landing-page",
    tools: ["HTML", "CSS", "JavaScript"],
  },
];

const Resume = () => {
  return (
    <>
      <button
        onClick={() => window.print()}
        className="print:box-decoration-clone my-3 cursor-pointer rounded-lg bg-blue-500 px-5 py-1 text-sm font-medium text-slate-100 capitalize underline-offset-2 shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-slate-100 sm:text-lg dark:text-slate-100 print:hidden"
      >
        print resume
      </button>
      <main className="print:box-decoration-clone max-w-[210mm] bg-slate-50 p-[10mm] sm:p-[15mm] text-sm shadow-md sm:rounded-lg print:m-0 print:w-full print:overflow-hidden print:rounded-none print:p-[12mm] print:shadow-none">
        <div className="mb-3">
          <div className="border-b-md mx-auto mb-2 w-fit py-[1mm] text-center">
            <h1 className="text-3xl/tight font-bold capitalize min-[500px]:text-4xl/tight sm:text-5xl/tight print:text-5xl/tight">
              Ahmad Alsoufi
            </h1>
            <h2 className="text-xl/relaxed font-semibold capitalize sm:text-2xl/relaxed print:text-2xl/relaxed">
              Full-Stack Web Developer
            </h2>
            <h3 className="text-base/relaxed font-medium sm:text-lg/relaxed print:text-lg/relaxed text-slate-600">
              Abu Dhabi, UAE -{" "}
              <span className="text-green-800">Valid Visa</span>
            </h3>
          </div>

          <ul className="mb-3 flex flex-col gap-x-1 items-center justify-center space-y-2 md:flex-row md:space-y-0 print:flex-row print:space-y-0">
            {myInfo.map((info, index) => (
              <li key={info.label} className="shrink-0 space-x-1">
                <a
                  title={info.label}
                  href={info.href}
                  className="text-sm text-blue-500 hover:underline"
                  aria-label={info.label}
                  target={`${info.href.startsWith("mailto") ? "_self" : "_blank"}`}
                >
                  {info.label}
                </a>
                {index < myInfo.length - 1 && (
                  <span className="hidden md:inline print:inline">-</span>
                )}
              </li>
            ))}
          </ul>

          <p className="text-center text-sm sm:text-start print:text-start">
            Full-Stack Developer building web applications with{" "}
            <span className="font-medium">
              Next.js, TypeScript, React, PostgreSQL, and Prisma ORM
            </span>
            {". "}
            Experienced implementing{" "}
            <span className="font-medium">
              stateless JWT authentication, role-based access control (RBAC),
              server actions, and route caching
            </span>
            {", "}
            deployed via Git, GitHub, and Vercel. Bilingual in Arabic and
            English. Based in{" "}
            <span className="font-medium">Abu Dhabi, UAE</span> with a valid
            visa.
          </p>
        </div>

        {/* skills section */}
        <section className="mb-2 text-sm break-inside-avoid">
          <h2 className="border-b-sm text-3xl/normal font-medium text-blue-500">
            Skills
          </h2>

          <div className="grid space-y-1 sm:space-y-0 print:space-y-0">
            {Object.entries(skills).map((skillsPairs) => (
              <div key={skillsPairs[0][0]}>
                <h3 className="mt-1 text-lg/relaxed font-medium">
                  {skillsPairs[0]}
                </h3>

                <ul className="flex flex-wrap gap-x-2">
                  {skillsPairs[1].map((skill, index) => (
                    <li key={skill} className="text-sm">
                      {skill}
                      {index < skillsPairs[1].length - 1 ? ", " : "."}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects section */}
        <section className="mb-2 text-sm break-inside-avoid">
          <h2 className="border-b-sm text-3xl/normal font-medium text-blue-500 capitalize">
            Projects
          </h2>

          <ul className="space-y-2 sm:space-y-1 print:space-y-1">
            {projects.map((project) => (
              <li key={project.title}>
                <h3 className="mt-1 text-xl/normal font-medium capitalize flex flex-col sm:flex-row sm:justify-between sm:items-center print:flex-row print:justify-between print:items-center">
                  {project.title}{" "}
                  <div className="text-blue-500 text-base mb-2 sm:mb-0 print:mb-0">
                    {project.url && (
                      <>
                        <a target="_blank" href={project.url}>
                          View live
                        </a>
                        {project.github && (
                          <span className="text-slate-500"> | </span>
                        )}
                      </>
                    )}
                    {project.github && (
                      <a target="_blank" href={project.github}>
                        GitHub
                      </a>
                    )}
                  </div>
                </h3>
                <ul className="flex gap-2 text-sm/tight mb-2.5 flex-wrap">
                  {project.tools.map((tool, i) => (
                    <li key={tool} className="font-medium tracking-wider">
                      {tool}
                      {i + 1 < project.tools.length ? "," : "."}
                    </li>
                  ))}
                </ul>

                <ul>
                  {project.texts.map((text) => (
                    <li key={text} className="ml-5 list-disc text-sm/relaxed">
                      {text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* Education section */}
        <section className="mb-2 text-sm break-inside-avoid">
          <h2 className="border-b-sm text-3xl/normal font-medium text-blue-500 capitalize">
            Education
          </h2>

          <div>
            <h3 className="mt-1 text-lg/normal font-medium  ">
              Associate Degree in <span>Computer Programming</span>
            </h3>

            <div>
              <h4 className="text-sm">
                Istanbul Aydin University - Istanbul, Türkiye
              </h4>
              <p className="text-sm">2024-2026</p>
              <p className="text-sm">
                GPA: <span className="font-bold">3.22/4</span>
              </p>
            </div>
          </div>
        </section>

        {/* Languages section */}
        <section className="text-sm break-inside-avoid space-y-2">
          <h2 className="border-b-sm text-3xl/normal font-medium text-blue-500 capitalize">
            languages
          </h2>

          <ul className="flex flex-col space-y-1 space-x-2">
            {languages.map((language, index) => (
              <li key={language} className="text-sm ml-5 list-disc capitalize">
                {language}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
};

export default Resume;
