/* ES Venture Lab catalogue.
   Pages CMS can later map onto this same shape.
   categories[]: { id, name }
   types[]: { id, name } — course, course-material, ebook, pdf, video, report, toolkit, research
   items[]: {
     id, title, summary, description,
     categories[] (subject ids), type, publisher, access, action, url,
     youtubeId (videos only), licence (open texts only), added (YYYY-MM-DD)
   }
   access is "Free", "Free with registration", or "External resource".
   action is "Read", "Download", "Explore", or "Watch".
   featured[]: item ids, in display order.
   Do not re-host publisher files. url is the original page. */
window.LAB_CONTENT = {
  categories: [
    { id: "technology", name: "Technology" },
    { id: "entrepreneurship", name: "Entrepreneurship" },
    { id: "design", name: "Design & Creativity" }
  ],
  focusAreas: [
    {
      id: "technology",
      title: "Technology and Digital Advancement",
      introduction: "ES VENTURE LAB promotes digital literacy and technology-driven learning by equipping young people with practical technology skills relevant to today's evolving world. Through hands-on training, mentorship and exposure to emerging technologies, we help participants develop digital competence, explore innovation and apply technology to solve real-world problems.",
      focusLabel: "Our focus includes",
      points: [
        { title: "Digital Literacy", description: "Building essential digital skills and confidence to thrive in an increasingly connected world." },
        { title: "Technology Skills Development", description: "Providing practical training in relevant technology fields and digital tools that will shape the future" },
        { title: "Innovation and Problem-Solving", description: "Encouraging participants to use technology to develop creative solutions to real-world challenges." },
        { title: "Digital Entrepreneurship", description: "Helping young people turn technology skills and ideas into products, services and business opportunities." },
        { title: "Technology for Impact", description: "Promoting the use of digital skills to create opportunities, support communities and drive positive change." }
      ],
      conclusion: "At ES VENTURE LAB, we don't just prepare young people for the digital world; we empower them to shape it."
    },
    {
      id: "entrepreneurship",
      title: "Entrepreneurship and Business Development",
      introduction: "ES VENTURE LAB nurtures an entrepreneurial mindset among young people, helping them transform ideas into viable ventures and opportunities. Through practical business training, mentorship and exposure to real-world business experiences, we equip participants with the knowledge, skills and confidence to identify opportunities, develop solutions, build sustainable businesses and create value within their communities.",
      focusLabel: "Our focus includes:",
      points: [
        { title: "Entrepreneurial Mindset", description: "Encouraging creativity, initiative, critical thinking and the confidence to pursue new ideas." },
        { title: "Business Idea Development", description: "Helping young people identify problems, recognize market opportunities and develop practical business ideas." },
        { title: "Business and Financial Management", description: "Equipping young people with foundational skills in business planning, budgeting, saving, investment, financial management and effective decision-making." },
        { title: "Business Mentorship and Growth", description: "Connecting aspiring entrepreneurs with experienced professionals who will provide guidance and practical support to develop, strengthen and grow sustainable businesses." }
      ],
      conclusion: "At ES VENTURE LAB, we don't just inspire young entrepreneurs; we equip them to turn ideas into businesses, challenges into opportunities and businesses into lasting impact."
    },
    {
      id: "design",
      title: "Design and Creativity",
      introduction: "ES VENTURE LAB nurtures creativity and equips young people with practical design skills to transform ideas into meaningful visual experiences, products and solutions. Through hands-on training, creative exploration and mentorship, we help participants discover their creative potential, develop their talents and use design as a tool for communication, innovation, entrepreneurship and problem-solving.",
      focusLabel: "Our focus includes:",
      points: [
        { title: "Creative Thinking", description: "Encouraging imagination, originality and innovative approaches to solving problems." },
        { title: "Branding and Visual Communication", description: "Teaching the principles of brand identity, visual storytelling and effective communication through design." },
        { title: "Digital Content Creation", description: "Equipping participants with skills to create engaging graphics, videos and other digital content." },
        { title: "Product and Creative Design", description: "Encouraging the development of creative concepts, products and solutions that respond to real-world needs." },
        { title: "Creative Entrepreneurship", description: "Helping young creatives turn their talents and ideas into marketable services, businesses and income-generating opportunities." }
      ],
      conclusion: "At ES VENTURE LAB, we don't just develop creative talents; we empower young people to turn imagination into innovation, ideas into reality and creativity into opportunity."
    }
  ],
  types: [
    { id: "course", name: "Course" },
    { id: "course-material", name: "Course material" },
    { id: "ebook", name: "Ebook" },
    { id: "pdf", name: "PDF" },
    { id: "video", name: "Video" },
    { id: "report", name: "Report" },
    { id: "toolkit", name: "Toolkit" },
    { id: "research", name: "Research" }
  ],
  items: [
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      summary: "UI/UX Design teaches participants how to create attractive, functional and user-friendly websites, mobile applications and other digital products. It covers UI (User Interface), which focuses on the visual appearance of a product, and UX (User Experience), which focuses on how users interact with it.",
      courseAbout: "UI/UX Design teaches participants how to create attractive, functional and user-friendly websites, mobile applications and other digital products. It covers UI (User Interface), which focuses on the visual appearance of a product, and UX (User Experience), which focuses on how users interact with it.",
      learningOutcomes: "Participants will learn the basic concepts and principles of UI/UX design, identify users' needs and expectations, and understand the difference between UI and UX design. They will also learn how to create sketches and wireframes for websites and mobile applications, design attractive interfaces, apply appropriate colours, fonts, icons and layouts, and develop interactive prototypes to demonstrate how digital products function. Additionally, they will gain practical experience using design tools such as Figma and learn how to evaluate their designs and improve them based on user feedback.",
      categories: ["design"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "camera-handling",
      title: "Camera Handling",
      summary: "Camera Handling focuses on teaching participants how to operate cameras effectively for photography and videography. It introduces them to different camera types, their functions and the techniques required to capture clear, attractive and meaningful images and videos.",
      courseAbout: "Camera Handling focuses on teaching participants how to operate cameras effectively for photography and videography. It introduces them to different camera types, their functions and the techniques required to capture clear, attractive and meaningful images and videos.",
      learningOutcomes: "The course provides practical knowledge that can be applied in photography, event coverage, media production, content creation and other creative activities. Participants will learn how to handle camera equipment, understand camera settings, work with lighting and capture images from different angles.",
      categories: ["design"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "video-photo-editing",
      title: "Video/Photo Editing",
      summary: "Video/Photo Editing focuses on teaching participants how to transform raw photographs and video recordings into attractive, polished and professional-looking content.",
      courseAbout: "Video/Photo Editing focuses on teaching participants how to transform raw photographs and video recordings into attractive, polished and professional-looking content.",
      learningOutcomes: "The course introduces participants to the tools and techniques used to edit pictures, improve image quality, arrange video clips, add sound, include text and create engaging visual content.",
      categories: ["design"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "graphic-design",
      title: "Graphic Design",
      summary: "The course introduces participants to the principles of visual communication and how to use design tools to create attractive and meaningful graphics for individuals, businesses, organisations and brands.",
      courseAbout: "The course introduces participants to the principles of visual communication and how to use design tools to create attractive and meaningful graphics for individuals, businesses, organisations and brands.",
      learningOutcomes: "Participants will learn how to develop creative designs for both digital and print purposes, including flyers, posters, logos, banners, brochures and social media posts.",
      categories: ["design"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "full-stack-development",
      title: "Full Stack Development",
      summary: "The course introduces participants to the basic programming languages, tools and technologies used in web development. It also teaches them how different parts of a website work together to create a complete digital product.",
      courseAbout: "The course introduces participants to the basic programming languages, tools and technologies used in web development. It also teaches them how different parts of a website work together to create a complete digital product.",
      learningOutcomes: "Participants will learn the basic concepts of web development and how websites and web applications work. They will gain practical skills in using HTML to structure website content, CSS to style web pages and JavaScript to add interactive features. They will also understand the difference between front-end and back-end development, learn basic programming and problem-solving, understand how databases store and organise information, and how websites communicate with servers. Additionally, they will learn basic website testing and debugging, use development tools to build and manage web projects, and understand how to publish websites online.",
      categories: ["technology"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "virtual-assistance",
      title: "Virtual Assistance",
      summary: "The course introduces participants to the responsibilities of a virtual assistant, remote work practices, digital communication, administrative tools and online business support services.It also prepares participants to work with clients, manage assigned tasks and provide professional support in a remote working environment.",
      courseAbout: "The course introduces participants to the responsibilities of a virtual assistant, remote work practices, digital communication, administrative tools and online business support services.It also prepares participants to work with clients, manage assigned tasks and provide professional support in a remote working environment.",
      learningOutcomes: "Participants will learn about the role and responsibilities of a virtual assistant, including how to manage emails and online communication professionally, schedule appointments, manage digital calendars, conduct online research and data entry, and prepare documents, reports and presentations. They will also learn how to organise digital files, use tools such as Microsoft Office and Google Workspace, manage tasks and projects with Trello and Asana, and organise virtual meetings. Additionally, the course will introduce them to customer service, client relationship management, time management, professional conduct in remote work, and how to identify virtual assistance opportunities and present their skills professionally.",
      categories: ["entrepreneurship"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "social-media-management-content-creation",
      title: "Social Media Management/Content Creation",
      summary: "The course introduces participants to the role of social media in communication, marketing, brand development and audience engagement. It teaches participants how to create, publish and manage content across social media platforms. It also explores how individuals, businesses and organisations can use social media to build their online presence and communicate effectively with their target audiences.",
      courseAbout: "The course introduces participants to the role of social media in communication, marketing, brand development and audience engagement. It teaches participants how to create, publish and manage content across social media platforms. It also explores how individuals, businesses and organisations can use social media to build their online presence and communicate effectively with their target audiences.",
      learningOutcomes: "Participants will learn how to create relevant content, manage social media accounts, develop content plans, communicate with online audiences and monitor the performance of social media activities.",
      categories: ["entrepreneurship", "design"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "artificial-intelligence-ai",
      title: "Artificial Intelligence (AI)",
      summary: "The course explores how AI works at a basic level and how individuals can use AI-powered tools in education, business, communication, research and everyday activities. The course introduces participants to the world of intelligent computer systems and how they can be used to solve problems, improve productivity and support creativity.",
      courseAbout: "The course explores how AI works at a basic level and how individuals can use AI-powered tools in education, business, communication, research and everyday activities. The course introduces participants to the world of intelligent computer systems and how they can be used to solve problems, improve productivity and support creativity.",
      additionalAbout: "The course will also introduce responsible AI use, including the importance of checking information, protecting personal data and understanding the limitations of AI-generated content.",
      learningOutcomes: "Participants will be introduced to different AI applications and learn how to give clear instructions (prompts) to AI tools to generate useful responses, create content, organise information and complete tasks.",
      categories: ["technology"],
      type: "course",
      publisher: "ES International",
      developedBy: "ES International"
    },
    {
      id: "ou-leadership-followership",
      title: "Leadership and Followership",
      summary: "A free introductory course on how leadership and followership work, and how to develop your own practice.",
      description: "The Open University’s OpenLearn course looks at leadership styles, the skills leaders use, and why followership matters. You can start it without an account. A free OpenLearn registration is only needed if you want to save progress or earn the statement of participation.",
      categories: [],
      type: "course-material",
      publisher: "The Open University",
      access: "Free",
      action: "Explore",
      url: "https://www.open.edu/openlearn/education-development/learning/leadership-and-followership",
      added: "2026-11-11"
    },
    {
      id: "mdn-learn-web-development",
      title: "Learn Web Development",
      summary: "Mozilla’s free, structured path for learning how the web is built, from a first page to core front-end skills.",
      description: "Learn Web Development on MDN is a set of tutorials, challenges and guides maintained by the MDN community. No payment or account is required to read the material and use the examples.",
      categories: ["technology"],
      type: "course-material",
      publisher: "MDN (Mozilla)",
      access: "Free",
      action: "Explore",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      added: "2026-11-15"
    },
    {
      id: "mit-introductory-programming",
      title: "Introductory Programming",
      summary: "A free MIT OpenCourseWare collection of introductory programming courses and teaching materials.",
      description: "MIT OpenCourseWare gathers introductory programming courses you can study at your own pace. Open an individual course on OCW for its materials, licence and any notes about reuse. This entry links to the collection, not to a single class.",
      categories: ["technology"],
      type: "course-material",
      publisher: "MIT OpenCourseWare",
      access: "Free",
      action: "Explore",
      url: "https://ocw.mit.edu/collections/introductory-programming/",
      added: "2026-11-12"
    },
    {
      id: "openstax-entrepreneurship",
      title: "Entrepreneurship",
      summary: "A free introductory entrepreneurship textbook from OpenStax, to read online and to download as a PDF from the publisher.",
      description: "Entrepreneurship is an open textbook published by OpenStax for a first course in starting and developing a venture. Michael Laverty and Chris Littel are the principal authors. The publisher’s page offers the web edition and a PDF download. ES International does not host the file. Confirm the current Creative Commons licence on that page before reusing the text.",
      categories: ["entrepreneurship"],
      type: "ebook",
      publisher: "OpenStax",
      access: "Free",
      action: "Read",
      url: "https://openstax.org/details/books/entrepreneurship",
      licence: "Open textbook. See the OpenStax page for the current Creative Commons licence and full attribution.",
      added: "2026-11-14"
    },
    {
      id: "entrepreneurship-essentials",
      title: "Entrepreneurship Essentials",
      summary: "A free open textbook for introductory entrepreneurship, with a browser edition you can read online.",
      description: "Entrepreneurship Essentials, by Dr. Greg Watson, is an open educational textbook covering opportunity, customers, business models, experiments, finance and pitching. The online edition is free under a Creative Commons Attribution 4.0 licence. The publisher also offers a PDF. Printed copies sold through retailers are separate and are not free.",
      categories: ["entrepreneurship"],
      type: "ebook",
      publisher: "Entrepreneurship Essentials",
      access: "Free",
      action: "Read",
      url: "https://www.entrepreneurshipessentials.com/read/",
      licence: "CC BY 4.0. Author: Dr. Greg Watson.",
      added: "2026-11-10"
    },
    {
      id: "ted-problem-to-solve",
      title: "Want to Succeed in Business? Find a Problem to Solve",
      summary: "A TED conversation about building a business by starting with a problem people actually need solved.",
      description: "Anthony Tan and Amane Dannouni talk with TED about finding a real problem before trying to grow a business. The film is published by TED on YouTube.",
      categories: ["entrepreneurship"],
      type: "video",
      publisher: "TED",
      access: "Free",
      action: "Watch",
      url: "https://www.youtube.com/watch?v=Im_ghczQEPw",
      youtubeId: "Im_ghczQEPw",
      added: "2026-11-05"
    },
    {
      id: "ou-design-thinking",
      title: "Design Thinking",
      summary: "A free OpenLearn course on using creativity, composition and visual thinking to work through design problems.",
      description: "Design Thinking, from The Open University, is a free course with downloadable material. The course page lists Word and PDF versions. You can open the course without signing up. Registration is optional, for saving progress and a free statement of participation.",
      categories: ["design"],
      type: "course-material",
      publisher: "The Open University",
      access: "Free",
      action: "Explore",
      url: "https://www.open.edu/openlearn/science-maths-technology/design-innovation/design-thinking",
      added: "2026-11-16"
    },
    {
      id: "ideo-design-tools",
      title: "IDEO.org Design Tools",
      summary: "Design-thinking tools from IDEO.org for understanding people, framing a problem and trying ideas.",
      description: "IDEO.org publishes design-thinking tools for studying a problem with the people affected by it and for testing possible responses. Open the tools page on IDEO.org to use what is published there.",
      categories: ["design"],
      type: "toolkit",
      publisher: "IDEO.org",
      access: "External Resource",
      action: "Explore",
      url: "https://www.ideo.org/tools",
      added: "2026-11-13"
    },
    {
      id: "ted-designers-think-big",
      title: "Tim Brown Urges Designers to Think Big",
      summary: "Tim Brown’s TED talk on taking design beyond objects and into larger social and organisational problems.",
      description: "Tim Brown asks designers to apply design thinking to systems and services, not only to products. The talk is published by TED on YouTube.",
      categories: ["design"],
      type: "video",
      publisher: "TED",
      access: "Free",
      action: "Watch",
      url: "https://www.youtube.com/watch?v=UAinLaT42xY",
      youtubeId: "UAinLaT42xY",
      added: "2026-11-03"
    },
  ],
  featured: [
    "ou-leadership-followership",
    "mdn-learn-web-development",
    "openstax-entrepreneurship",
    "ou-design-thinking",
    "mit-introductory-programming",
    "entrepreneurship-essentials",
    "ideo-design-tools"
  ]
};
