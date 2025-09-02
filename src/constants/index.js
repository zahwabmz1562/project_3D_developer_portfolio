import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

import halawa_icon from "../assets/logo_halawa.png";
import mitratex_icon from "../assets/cropped-Logo-Mitratex-Your-Compliance-Partner-2023.png.webp";
import esq_icon from "../assets/logo_esq.png";
import portoAMD from "../assets/porto_AMD.png";
import portoEEC from "../assets/porto_EEC.png";
import portoMRAZA from "../assets/porto_MRAZA.png";
import logo from "../assets/logo.png"; // sesuaikan path relatif dari file komponen




export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Machine Learning",
    icon: creator,
  },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
  { name: "figma", icon: figma },
  { name: "docker", icon: docker },
];

const experiences = [
  {
    title: "Web Developer",
    company_name: "Halawa Tech",
    icon: halawa_icon,
    iconBg: "#383E56",
    date: "Desember 2024 - September 2025",
    points: [
      "Developed modern, responsive, and high-performance websites tailored to client needs.",
      "Implemented front-end and back-end technologies such as React.js, Laravel, and PostgreSQL/MySQL.",
      "Built content management systems, admin dashboards, and integrated payment APIs.",
      "Optimized website performance using Google PageSpeed Insights and best SEO practices.",
      "Collaborated with UI/UX and marketing teams to ensure excellent user experience.",
    ],
  },
  {
    title: "AI Engineer",
    company_name: "Mitratex",
    icon: mitratex_icon,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Maret 2023",
    points: [
      "Developed and implemented AI-driven Chat DB system to enhance customer interactions.",
      "Designed and trained machine learning models for natural language understanding and response generation.",
      "Integrated AI solutions with backend systems to provide real-time, accurate chat responses.",
      "Collaborated with product and engineering teams to optimize model performance and scalability.",
      "Conducted testing, evaluation, and fine-tuning of AI models to ensure high accuracy and reliability.",
    ],
  },
  {
    title: "Data Entry",
    company_name: "ESQ Corp",
    icon: esq_icon,
    iconBg: "#383E56",
    date: "Mei 2025 - September 2025",
    points: [
      "Managed and maintained accurate records of company data using Excel and internal databases.",
      "Performed data validation, cleaning, and entry to ensure data integrity and reliability.",
      "Assisted team members in preparing reports and summaries for business analysis.",
      "Streamlined data entry processes, reducing errors and improving efficiency.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Saya sangat terkesan dengan kecepatan pengerjaan dan kualitas desain yang ditawarkan. Halawa.tech benar-benar mitra yang bisa diandalkan",
    name: "Yuyun Yuliyani ",
    designation: "Coach",
    company: "ESQ Corp",
    //image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Website kami sayalebih responsif dan menarik, pelanggan kami pun memberikan feedback yang positif. Terima kasih, Halawa.tech!",
    name: "Nun Asti Putri Bunyamin",
    designation: "Coach",
    company: "ESQ Corp",
    //image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Saya sangat puas dengan pelayanan dan hasil yang di hasilkan Website-nya modern, responsif, dan sesuai dengan yang kami harapkan",
    name: "Abdurahman",
    designation: "CTO MRAZA",
    company: "456 Enterprises",
    //image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Web MRAZA",
    description:
      "Web MRAZA is a modern, responsive website designed to showcase products and services efficiently. It integrates intuitive navigation, fast-loading pages, and user-friendly interfaces, ensuring a seamless experience for visitors while supporting business growth through optimized web performance and SEO best practices",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: portoMRAZA,
    source_code_link: "https://github.com/",
  },
  {
    name: "EEC ESQ",
    description:
      "EEC is a comprehensive web platform designed to facilitate online learning and course management. It allows users to browse courses, track progress, and interact with instructors seamlessly. The platform integrates secure payment gateways, responsive design, and an intuitive dashboard for both students and administrators",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "restapi", color: "green-text-gradient" },
      { name: "scss", color: "pink-text-gradient" },
    ],
    image: portoEEC,
    source_code_link: "https://github.com/",
  },
  {
  name: "WEB Alfatih Mattiro Deceng",
  description:
    "Web Alfatih Mattiro Deceng is a modern and responsive website designed to represent the organization professionally. It features intuitive navigation, clear presentation of programs and activities, and an engaging user interface to provide visitors with seamless access to information while supporting community engagement and outreach.",
  tags: [
    { name: "nextjs", color: "blue-text-gradient" },
    { name: "supabase", color: "green-text-gradient" },
    { name: "css", color: "pink-text-gradient" },
  ],
  image: portoAMD, // ganti dari tripguide ke portoAMD
  source_code_link: "https://alfatihmattirodeceng.com",
}
];

export { services, technologies, experiences, testimonials, projects };
