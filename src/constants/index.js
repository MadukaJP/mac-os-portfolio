const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder"
    }, {
        id: 3,
        name: "Contact",
        type: "contact"
    }, {
        id: 4,
        name: "Resume",
        type: "resume"
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg"
    }, {
        id: 2,
        img: "/icons/search.svg"
    }, {
        id: 3,
        img: "/icons/user.svg"
    }, {
        id: 4,
        img: "/icons/mode.svg"
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true
    },
    {
        id: "safari",
        name: "Articles", // was "Safari"
        icon: "safari.png",
        canOpen: true
    },
    {
        id: "photos",
        name: "Gallery", // was "Photos"
        icon: "photos.png",
        canOpen: true
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true
    }, {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true
    }, {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "trash.png",
        canOpen: false
    },
];

const blogPosts = [
    {
        id: 1,
        date: "Sep 2, 2025",
        title: "TypeScript Explained: What It Is, Why It Matters, and How to Master It",
        image: "/images/blog1.png",
        link: "https://jsmastery.com/blog/typescript-explained-what-it-is-why-it-matters-and-how-to-master-it"
    }, {
        id: 2,
        date: "Aug 28, 2025",
        title: "The Ultimate Guide to Mastering Three.js for 3D Development",
        image: "/images/blog2.png",
        link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-three-js-for-3d-development"
    }, {
        id: 3,
        date: "Aug 15, 2025",
        title: "The Ultimate Guide to Mastering GSAP Animations",
        image: "/images/blog3.png",
        link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations"
    },
];

const techStack = [
    {
      category: "Programming",
      items: ["JavaScript", "TypeScript", "Python", "HTML/CSS", "SQL"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Vue.js", "Nuxt.js"]
    },
    {
      category: "Mobile",
      items: ["Flutter"]
    },
    {
      category: "Styling",
      items: ["Tailwind CSS", "CSS"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Django"]
    },
    {
      category: "Database",
      items: ["MongoDB", "PostgreSQL"]
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "Figma"]
    }
  ];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/JavaScript-Mastery-Pro"
    }, {
        id: 2,
        text: "Platform",
        icon: "/icons/atom.svg",
        bg: "#4bcb63",
        link: "https://jsmastery.com/"
    }, {
        id: 3,
        text: "Twitter/X",
        icon: "/icons/twitter.svg",
        bg: "#ff866b",
        link: "https://x.com/jsmasterypro"
    }, {
        id: 4,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://www.linkedin.com/company/javascriptmastery/posts/?feedView=all"
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library"
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories"
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places"
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People"
    }, {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites"
    },
];

const gallery = [
    {
        id: 1,
        img: "/images/gal1.png"
    }, {
        id: 2,
        img: "/images/gal2.png"
    }, {
        id: 3,
        img: "/images/gal3.png"
    }, {
        id: 4,
        img: "/images/gal4.png"
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        {
            id: 5,
            name: "Stayfinds Hotel Booking Platform",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-10",
            windowPosition: "top-[30px] left-10",
            children: [
                {
                    id: 1,
                    name: "Stayfinds Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Stayfinds is a full-stack hotel booking platform built to make finding and booking hotels seamless and reliable.",
                        "Instead of jumping between multiple sites, users can search, book rooms, read reviews, and manage reservations all in one place.",
                        "It supports secure authentication (Google OAuth and email login), multi-room bookings, and real-time booking management.",
                        "Hotel owners can list properties, upload images, manage bookings, and handle approvals through a dedicated admin workflow.",
                        "Built with Next.js, Django, and Tailwind, with Cloudinary for media and deployed on Render and Vercel for performance and scalability."
                    ]
                }, {
                    id: 2,
                    name: "stayfinds.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://your-demo-link.com",
                    position: "top-10 right-20"
                }, {
                    id: 3,
                    name: "stayfinds.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-4.png"
                },
            ]
        }, {
            id: 6,
            name: "KuhstomDataDPT",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-60 left-60",
            windowPosition: "top-[160px] left-10",
            children: [
                {
                    id: 1,
                    name: "KuhstomDataGPT.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "KuhstomDataGPT is an AI-powered data analytics platform that lets users chat with their datasets and generate insights instantly.",
                        "Instead of manually analyzing data, users can upload files, connect data sources, and interact with AI to get structured responses, charts, and summaries.",
                        "I built scalable, component-based UIs using React, Next.js, and TypeScript, focusing on performance and smooth user experience.",
                        "I also implemented real-time AI chat streaming with message chunking, loading states, error handling, and rich markdown rendering for better readability.",
                        "The platform includes advanced features like file uploads, graph generation, scheduling, and seamless integration with multiple AI providers using RAG workflows."
                    ]
                }, {
                    id: 2,
                    name: "kuhstomdatagpt.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://your-demo-link.com",
                    position: "top-10 right-20"
                }, {
                    id: 3,
                    name: "datagpt.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-5.png"
                }
            ]
        }, {
            id: 7,
            name: "KuhstomLMS",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-20 right-40",
            windowPosition: "top-[280px] left-10",
            children: [
                {
                    id: 1,
                    name: "KuhstomLMS Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "KuhstomLMS is a full-featured learning management system designed to manage courses, students, and instructors efficiently.",
                        "I led the frontend development using Next.js and TypeScript, focusing on building a scalable and maintainable architecture.",
                        "The platform includes dashboards for students, mentors, and admins, with features like course management, chapters, progress tracking, and class organization.",
                        "I implemented role-based interfaces, dynamic routing, and URL-driven state management to handle complex user flows.",
                        "Beyond coding, I guided the team through code reviews, task planning, and collaboration with backend engineers to deliver a reliable and user-friendly product."
                    ]
                }, {
                    id: 2,
                    name: "kuhstomlms.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://your-demo-link.com",
                    position: "top-10 right-20"
                }, {
                    id: 3,
                    name: "lms.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-6.png"
                }
            ]
        }
    ]
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/adrian.jpg"
        }, {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/adrian-2.jpg"
        }, {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/adrian-3.jpeg"
        }, {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Meet the Developer Behind the Code",
            image: "/images/adrian.jpg",
            description: [
                "Hey! I’m a frontend developer with 3+ years of experience building scalable, high-performance web apps.",
                "I work mainly with React, Next.js, Vue, and TypeScript—focused on creating fast, smooth, and reliable user experiences.",
                "I care a lot about clean architecture, performance, and writing code that’s easy to maintain (and easy to debug 😄).",
                "I’ve led frontend teams, worked across the stack with Django/Flask, and built real-time features like AI chat streaming.",
                "When I’m not coding, I’m probably refining a UI, exploring new tools, or figuring out better ways to build and ship products."
            ]
        },
    ]
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ]
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png"
        }, {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png"
        },
    ]
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    contact: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    resume: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    safari: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    photos: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    terminal: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    txtfile: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    },
    imgfile: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null
    }
};

export {
    INITIAL_Z_INDEX,
    WINDOW_CONFIG
};
