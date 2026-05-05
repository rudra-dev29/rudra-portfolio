import { faBriefcase, faGraduationCap, faSchool } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const workIcon = {
    icon: <FontAwesomeIcon icon={faBriefcase} />,
    iconStyle: { background: 'rgb(33, 150, 243)', color: '#fff' },
};
const schoolIcon = {
    icon: <FontAwesomeIcon icon={faSchool} />,
    iconStyle: { background: 'rgb(233, 30, 99)', color: '#fff' },
};
const starIcon = {
    icon: <FontAwesomeIcon icon={faGraduationCap} />,
    iconStyle: { background: 'rgb(16, 204, 82)', color: '#fff' },
};

export const details={
    fullName:'Rudra Bhaskar',
    myName :'Rudra Bhaskar',
    cv:'https://drive.google.com/file/d/1XsWCHLJh4ta5Wp-yjbINbcAGEPznlEjZ/view?usp=sharing',
    role:'Frontend Developer | React | Angular | TypeScript | Node.js | Freelancer | 3+ Years | Open to Work',
    expYear: '3.6+',
    linkedin:"https://www.linkedin.com/in/rudra-bhaskar-gubbala-a53571158",
    naukri:"https://www.naukri.com/mnjuser/profile?id=",
    github:"https://github.com/rudra-dev29",
    aboutMe:[`Hi, I'm Rudra Bhaskar Gubbala, a Frontend Developer with 3+ years of experience building scalable, user-friendly web applications using React and Angular.`,
`I started my career as a Web Designer and quickly transitioned into frontend development, where I discovered my passion for creating intuitive and high-performance user interfaces. Over time, I've worked on real-world applications including dashboards, enterprise tools, and data-driven systems.`,
`Along with my professional experience, I have also worked on freelance and contract-based projects, which helped me adapt to different business requirements and deliver solutions independently.`,
`Recently, I've been expanding my expertise towards full-stack development using Node.js and MongoDB, and I'm open to opportunities where I can contribute as a Full Stack Developer.`,
`I enjoy turning complex problems into simple, elegant solutions using clean and maintainable code.`],


}

export const education =[
    {
        icon: starIcon,
        date: '2013-2017',
        title: 'Bachelor of Technology(B.Tech)',
        subtitle: 'Computer Science and Engineering',
        desc: 'CMR Engineering Collage',
    },
    {
        icon: workIcon,
        date: '2011 - 2013',
        title: 'Intermediate',
        subtitle: 'MPC',
        desc: 'Sri Chaitanya Junior College',
    },
    {
        icon: schoolIcon,
        date: '20010-2011',
        title: 'Secondary Schoool',
        subtitle: 'SSC',
        desc: 'Sri Data Talent High School',
    },
];
export const experience = [
    {
      icon: workIcon,
      date: "Mar 2022 - Mar 2024",
      title: "FRONTEND DEVELOPER",
      subtitle: "Innostes Solution",
      desc: "MERN stack developer, UI(User Interface) design, Javascript, Postman API , MSSQL, Git/GitHub, AWS, S3 Bucket",
    },
    {
      icon: workIcon,
      date: "Apr 2021 - Oct 2021",
      title: "UI DEVELOPER",
      subtitle: "Alight Pro",
      desc: "JavaScript, MERN stack developer, UI(User Interface) design, Postman API, MySQL, Git/GitHub, Docker, HighCharts",
    },
    {
      icon: workIcon,
      date: "Apr 2018 - Nov 2019",
      title: "TECHNICAL SUPPORT EXECUTIVE",
      subtitle: "Shivam Medisoft",
      desc: "JavaScript, MERN stack developer, UI(User Interface) design, Postman API, MySQL, Git/GitHub, Docker, HighCharts",
    },
  ];



export const projects = [{
    name:'HenryHomes Dashboard',
    desc:`The HenryHomes Dashboard is a comprehensive platform designed to streamline property assessment processes by connecting field assessors, property owners, and administrative staff. 
Developed and maintained a multi-app monorepo architecture, enabling shared logic, unified authentication, and role-based access control across Admin, Assessor, and Customer applications.
Implemented API integration with Supabase, including data fetching, updates, and real-time syncing for assessments, users, and property records.
Built modern, responsive UIs using React, TypeScript, and Material-UI, improving user experience and accessibility across devices.
Utilized Vite for fast development and build workflows, and Vitest for writing robust unit tests across the codebase.`,
    env:['React', 'TypeScript', 'Supabase', 'Material-UI', 'Vite', 'Vitest']
},
{
    name:'Hospital Management System ',
    desc:`This Hospital Management Application is developed for hospital staff to easily handle patient and pharmacy data. It 
allows adding, updating, and listing patients effortlessly.  
Additionally, it efficiently organizes and maintains medication processes within pharmacies. 
Develop user interface components using React.js and associated libraries based on provided wireframes. 
Collaborate backend developers to integrate frontend with backend APIs. 
Resolving bugs reported by testers in the application. `,
    env:['React JS', 'React-redux', 'React-hook-form', 'Material-UI' ]
},
{
    name:'AI Data Dashboard',
    desc:` 
The AI Data Dashboard is a powerful tool designed to empower users in managing extensive datasets by querying 
various OpenAI datasets and presenting them in intuitive dashboards. It facilitates data visualization through charts, 
tables, maps, and data counts, regardless of the dataset's nature. 
Spearheaded UI development utilizing React, enriched with the robust styling capabilities of Bootstrap, to deliver a 
seamless and visually appealing user experience.
Collaborated with AWS services to ensure scalability, security, and reliability of the application infrastructure.`,
    env:['React JS', 'Typescript', 'React-Bootstrap', 'AWS' ]
},
{
    name:'HR Management System  ',
    desc: `Designed and developed frontend features using Angular framework to streamline HR processes. Implemented user
friendly interfaces for employee management, payroll, and attendance tracking. 
Develop and implement user interface components using Angular. 
Optimize application performance for speed and responsiveness. 
Collaborate with QA engineers to identify and fix bugs, ensuring the stability and reliability of the application.`,
    env:['Angular', 'Bootstrap' ]
},
]