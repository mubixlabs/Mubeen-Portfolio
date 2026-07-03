// Replace the `link` value of each project with your real URL.
// app -> OneDrive shared link, websites -> live URL, SaaS -> VS Code / repo redirect link.

export const projects = [
  {
    id: "bahria-lms",
    tag: "Mobile App",
    title: "Bahria University LMS App",
    description:
      "A mobile companion app for Bahria University's Learning Management System, built to let students check coursework, grades, and announcements on the go. Not yet on the Play Store distributed directly as an installable file.",
    stack: ["Flutter", "REST API", "Firebase"],
    link: "https://appdistribution.firebase.dev/i/e1a09a18999e0e35",
    linkLabel: "Download APK",
  },
  {
    id: "luxora",
    tag: "E-Commerce",
    title: "Luxora",
    description:
      "A multi-vendor seller platform built for merchants to list, manage, and sell products online covering storefronts, listings, and order handling end to end.",
    stack: ["React", "Node.js", "MongoDB"],
    link: "https://main.d2lt1ew6n4l6qs.amplifyapp.com/",
    linkLabel: "View Live",
  },
  {
    id: "mubix-labs",
    tag: "Software House",
    title: "Mubix Labs",
    description:
      "The official site for Mubix Labs, the software house I founded showcasing the studio's services, work, and the team building cross-platform apps, SaaS tools, and websites for clients.",
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    link: "https://mubixlabs.studio",
    linkLabel: "Visit Website",
  },

{
    id: "simode-consultant",
    tag: "Website",
    title: "Simode Consultant",
    description:
      "Official website for SIMODE Consulting Pvt Ltd, an engineering consultancy firm based in F-11 Markaz, Islamabad. They specialize in HVAC, building services, and project consulting for commercial and residential developments.",
    stack: ["JavaScript", "CSS", "HTML"], // ya jo bhi stack use kiya ho
    link: "http://mrmu10v-cmyk.github.io/ICT-Lab_Project_01-134252-152_Muhammad.Mubeen./", // Currently "Coming Soon" page
    linkLabel: "Visit Website",
  },
  {
    id: "mubix-labs-hub",
    tag: "Software House",
    title: "Mubix Labs Hub",
    description:
      "Central hub / portfolio site for Mubix Labs showcasing all products and services offered by the software house web & mobile apps, AI solutions, SaaS tools, e-commerce platforms, WordPress development, game development, cloud & DevOps, UI/UX, and enterprise software.",
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    link: "https://products.mubixlabs.studio", // ya agar alag hub URL hai to woh daal dena
    linkLabel: "Explore Hub",
  },
  // =====================================================
];
export const saasTool = {
  name: "SEO Insight Engine",
  description:
    "A micro SaaS tool that automatically runs SEO optimization and performance optimization on websites surfacing fixes that move a site closer to a perfect Lighthouse score.",
  stack: ["Node.js", "Lighthouse API", "React"],
  pricingLink: "https://REPLACE_WITH_LICENSE_PURCHASE_LINK",
  getStartedLink: "https://REPLACE_WITH_VSCODE_REDIRECT_LINK",
};
