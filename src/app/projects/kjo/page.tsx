import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
export const metadata: Metadata = {"title":"KJO Prints Website Frontend Prototype","description":"A responsive frontend prototype for a printing and advertising company.","alternates":{"canonical":"/projects/kjo"},"openGraph":{"title":"KJO Prints Website Frontend Prototype","description":"A responsive frontend prototype for a printing and advertising company.","url":"/projects/kjo"}};
const study = {
  "title": "KJO Prints Website Frontend Prototype",
  "eyebrow": "INTERNSHIP / FRONTEND",
  "description": "A responsive frontend prototype for a printing and advertising company.",
  "role": "IT intern contributing frontend development and creative production.",
  "process": [
    "Organize the company's services into a responsive web interface.",
    "Build reusable components using React, Vite, and Tailwind CSS.",
    "Refine layout and content presentation for desktop and mobile."
  ],
  "result": "A frontend prototype developed during the internship; not presented as a deployed production website.",
  "tools": [
    "React",
    "Vite",
    "Tailwind CSS",
    "JavaScript"
  ],
  "image": "/images/Kjo.jpg"
};
export default function Page(){return <CaseStudy study={study}/>;}
