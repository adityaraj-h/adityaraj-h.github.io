export const profile = {
  name: "Adityaraj Honraopatil",
  title: "Software Development Engineer II",
  institution: "IBM · Pune, India",
  location: "Pune, India",
  email: "adityarajpatil25@gmail.com",
  github: "https://github.com/adityaraj-h",
  linkedin: "https://www.linkedin.com/in/adityaraj-honraopatil/",
  resume: "/Adityaraj_Honraopatil_Resume.pdf",
  tagline:
    "I build hybrid search systems and the data infrastructure around them, and I want to study how retrieval should work next.",
  interests: [
    "Hybrid search",
    "Vector retrieval",
    "Query intent",
    "Data engineering",
    "Machine learning",
  ],
};

export const bio = [
  "I am a Software Development Engineer II at IBM in Pune, on the team that moved over with Red Hat’s transition to IBM. I am building an enterprise AI assistant that streamlines internal data access with MCP servers, and the pipelines that feed business systems and marketing analytics in Snowflake, dbt, and Fivetran.",
  "The work I want to be known for started at Red Hat. I designed the retrieval systems behind Ask Red Hat, the company’s AI agent for its customers, which Red Hat showcased at its 2025 Summit. The stack pairs Apache Solr lexical retrieval with vector search and an ML reranking microservice. I profiled the pipeline stage by stage and halved median latency for complex queries, from 3.5 seconds to 1.75. I also led the machine-learning work for a query-intent service. With little labeled data, I fine-tuned a compact transformer end to end, and I built evaluation sets from real user queries so relevance could be tracked across model versions.",
  "I completed a B.Tech. in Computer Engineering at Vishwakarma Institute of Technology, Pune, in May 2024. In high school I wrote my first lines of Assembly and noticed that every program, however complex, reduces to a sequence of small choices, each one opening the next. Stuart Kauffman’s idea of the Adjacent Possible became how I understand that path. In my first year we built a detector for drivers using their phones. A YOLOv3 model pretrained on COCO worked on early test images and failed once a camera was mounted in a car: windshield light silhouetted the driver, glare washed out the phone, and the dashboard angle looked nothing like the dataset. Without the data or compute to retrain, we corrected brightness and contrast with OpenCV and retuned the confidence threshold on footage we recorded ourselves. I wanted to understand the model rather than treat it as a fixed box, so I collaborated with a researcher at HCMC University of Technology & Engineering on a baby-monitoring system. An LSTM recognized motion and wake-up, MediaPipe tracked the baby, and Telegram delivered the alerts. We co-authored a manuscript. The model kept reading a sleeping baby’s restless movement as waking, and working out why sent me into the literature on sequence models.",
  "Industry taught me to make retrieval systems work under constraints of scale and latency, and to understand why a large system was built the way it was before changing it. It also left questions that a production schedule did not leave room to pursue: why full fine-tuning held up on so little intent data, and whether weaker supervision could replace manual labels. I am applying for the thesis-option M.S. in Computer Science at the University of Maryland. After that degree I intend to pursue a Ph.D. in information retrieval, and a career in research and teaching.",
];

export const news = [
  {
    date: "October 2026",
    headline:
      "Joined IBM as a Software Development Engineer II, continuing the Red Hat data and AI work through the transition. Building an enterprise AI assistant with MCP servers, and pipelines on Snowflake, dbt, and Fivetran.",
  },
  {
    date: "April 2026",
    headline:
      "Started as a Software Development Engineer II on Red Hat’s Data & AI team. Built Apache Airflow DAGs in Astro to ingest go-to-market data from AWS S3, with quality checks in ValidX, and integrated a Gemini and FastAPI prototype into enterprise workflows.",
  },
  {
    date: "2025",
    headline:
      "Ask Red Hat, whose hybrid search pipeline I designed, was showcased at Red Hat Summit 2025.",
  },
  {
    date: "June 2024",
    headline:
      "Joined Red Hat as a Software Development Engineer in Test, working on the search services behind Ask Red Hat.",
  },
  {
    date: "May 2024",
    headline:
      "Graduated with a B.Tech. in Computer Engineering from Vishwakarma Institute of Technology, Pune.",
  },
];

export const manuscripts = [
  {
    id: "baby-manuscript",
    badge: "Manuscript",
    citation:
      "Honraopatil, A. Wake-up detection for remote baby monitoring. Co-authored manuscript with a researcher at HCMC University of Technology & Engineering.",
    details:
      "We trained models to detect when a baby was awake, adapting the model itself rather than only the pipeline around it. An LSTM in Keras recognized motion, MediaPipe tracked the baby, and the Telegram Bot API sent real-time alerts. The model kept mistaking a sleeping baby’s restless movements for waking. Understanding that error is what pulled me into the literature on how sequence models learn from motion, and the collaboration is where I learned to frame a research question, place it in existing work, and write the findings down.",
    tags: ["LSTM", "MediaPipe", "OpenCV", "TensorFlow", "Keras"],
  },
];

export const systems = [
  {
    id: "ask-redhat",
    badge: "2024–2026",
    citation:
      "Ask Red Hat hybrid search. Solr lexical retrieval, vector search, and ML reranking in production.",
    details:
      "I designed the hybrid retrieval pipeline behind Ask Red Hat and enabled vector search plus an ML reranking microservice on the existing Solr stack. Profiling the pipeline stage by stage cut median latency for complex queries from 3.5s to 1.75s. I also built a Locust suite for latency and throughput under production-scale traffic, and a REST Assured API automation suite in Java 17/20 for the search services. Red Hat showcased Ask Red Hat at its 2025 Summit.",
    tags: ["Apache Solr", "Vector search", "Java", "Locust", "REST Assured"],
  },
  {
    id: "intent",
    badge: "2024–2026",
    citation:
      "Query intent detection. Fine-tuning a compact transformer on limited labels, evaluated on real queries.",
    details:
      "I led the machine-learning work for our query-intent service. Labeled data was scarce, so I proposed fine-tuning a compact transformer end to end. Remembering how the in-car detector had failed outside its benchmark, I built evaluation sets from real user queries and tracked relevance across model versions. The classifier improved measurably. I still want to know why full fine-tuning held up on so little data, and whether weaker forms of supervision could replace manual labels.",
    tags: ["Transformers", "Evaluation", "Intent detection"],
  },
  {
    id: "search-service",
    badge: "Undergraduate",
    citation:
      "Data management and retrieval service. A Spring Boot search service indexed with Apache Solr.",
    details:
      "I integrated Apache Solr so the service could index and retrieve data about 100 times faster than the traditional database path it replaced. The Spring Boot application handles bulk CRUD through REST endpoints, following MVC and inversion of control, with MySQL underneath and raw SQL through MyBatis so the data access is not tied to one engine.",
    tags: ["Java", "Spring Boot", "MySQL", "Apache Solr", "MyBatis"],
  },
  {
    id: "driver",
    badge: "Undergraduate",
    citation:
      "In-car phone-use detection. YOLOv3 and face recognition, adapted to a windshield camera.",
    details:
      "We paired a YOLOv3 model pretrained on COCO, to detect phones, with the face_recognition library, to identify the driver. It held up on early test images and fell apart in the car: backlight from the windshield, glare on the phone, and a steep dashboard angle that looks nothing like COCO. We corrected brightness and contrast with OpenCV before each frame reached the detector, and retuned the confidence threshold on footage we recorded in different light. The lesson I kept is that a benchmark says little about the environment a model is actually deployed in.",
    tags: ["YOLOv3", "OpenCV", "face_recognition"],
  },
  {
    id: "appointments",
    badge: "Freelance",
    citation:
      "Appointment system for a school for neurodivergent students. Built during college and still in use.",
    details:
      "Alongside coursework I built web applications for freelance clients, starting in my first year. One of them is an appointment system for a school for neurodivergent students. It is still in use. Questions from that work are what led me to Prof. Jaybhaye, who later recommended me to Sangam India.",
    tags: ["Web applications"],
  },
];

export const reading = [
  {
    title: "Filtered nearest-neighbor search",
    text: "I keep returning to vector search that has to honor filters. The Joint Attribute Graph index is a single graph-based index that stays robust for filtered nearest-neighbor search across filter types and selectivities. The open problem I want to work on is supporting different filters inside one index. This is the line of work I associate with Prof. Laxman Dhulipala.",
  },
  {
    title: "Judging answers to underspecified queries",
    text: "On the language side, the intent classifier left me with a question production did not answer: how should a system be judged when the query itself is underspecified? That is the part of Prof. Mohit Iyyer’s research on evaluating language-model outputs that I want to study.",
  },
];

export const roles = [
  {
    title: "Software Development Engineer II",
    org: "IBM (Red Hat transition to IBM)",
    place: "Pune, India",
    dates: "Oct. 2026 – Present",
    points: [
      "Developing an enterprise AI assistant that streamlines internal data access with MCP servers.",
      "Engineered data pipelines for key business systems and marketing analytics using Snowflake, dbt, and Fivetran.",
    ],
  },
  {
    title: "Software Development Engineer II",
    org: "Red Hat, Data & AI",
    place: "Pune, India",
    dates: "Apr. 2026 – Sep. 2026",
    points: [
      "Built Apache Airflow DAGs in Astro to ingest go-to-market data from AWS S3, with quality checks in ValidX.",
      "Designed and built full-stack AI applications and data infrastructure for Red Hat’s data initiatives.",
      "Integrated a prototype built with Gemini and FastAPI into core enterprise workflows.",
    ],
  },
  {
    title: "Software Development Engineer in Test I",
    org: "Red Hat",
    place: "Pune, India",
    dates: "Jun. 2024 – Mar. 2026",
    points: [
      "Designed Ask Red Hat’s hybrid search pipeline: Solr lexical retrieval with ML vector reranking.",
      "Profiled the retrieval pipeline stage by stage and halved median latency for complex queries, from 3.5s to 1.75s.",
      "Enabled vector search and an ML reranking microservice in production, on the existing Solr stack.",
      "Led the machine-learning work for a query-intent service, fine-tuning a compact transformer and evaluating it on real user queries.",
      "Built a Locust performance and load testing suite for latency and throughput under production-scale traffic.",
      "Developed a REST Assured API test automation suite in Java 17/20 for search services.",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    org: "Sangam India",
    place: "Pune, India",
    dates: "Sep. 2023 – May 2024",
    points: [
      "Improved web application response time by 85% by reducing critical request chain length.",
      "Built and deployed full-stack websites end to end for micro and small businesses on Hostinger.",
      "Built the company website and connected web apps to cloud databases with Google Apps Script.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Engineering",
  school: "Vishwakarma Institute of Technology",
  place: "Pune, India",
  dates: "May 2024",
};

export const skillGroups = [
  {
    label: "Programming & development",
    items: ["Python", "JavaScript", "Java", "C++", "SQL", "Node", "Postman"],
  },
  {
    label: "Data engineering & analytics",
    items: [
      "ELT pipelines",
      "Snowflake",
      "dbt",
      "Fivetran",
      "Starburst",
      "AWS S3",
      "pandas",
      "PyArrow",
      "Parquet",
      "Apache Airflow",
    ],
  },
  {
    label: "Databases & search",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Apache Solr",
      "Lucidworks Fusion",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "GitLab CI/CD",
      "Git",
      "Linux CLI",
      "Fedora",
      "Docker",
      "Kubernetes",
      "OpenShift",
    ],
  },
  {
    label: "Data science & ML",
    items: ["TensorFlow", "Keras", "scikit-learn", "OpenCV", "FastAPI"],
  },
];

export const courses = {
  fundamentals: [
    "Design and Analysis of Algorithms",
    "Data Structures and Algorithms",
    "Operating Systems",
    "Object-Oriented Programming",
    "Databases",
    "Computer Architecture",
    "Computer Networks",
  ],
  further: [
    "Machine Learning and Neural Networks",
    "Cloud Computing",
    "Compiler Design",
    "Theory of Computation",
    "Internet of Things",
    "Python programming",
    "C/C++ programming",
  ],
};

export const teaching = [
  {
    title: "Algorithms",
    meta: "Vishwakarma Institute of Technology, Pune · Guest lecture",
    text: "After I took Prof. Pushkar Joglekar’s Algorithms course, I was invited to give an introductory lecture on the subject to the following batch.",
  },
  {
    title: "Interns I trained",
    meta: "Mentoring during college",
    text: "Prof. Joglekar and Prof. Jaybhaye widened what I could reach by opening doors rather than handing me a path. With the interns I trained, I tried to do the same. I asked questions that pointed toward a solution, so each person could find their own next step.",
  },
];

export const pages = [
  { path: "/", label: "Home" },
  { path: "/research", label: "Research" },
  { path: "/experience", label: "Experience" },
  { path: "/teaching", label: "Teaching" },
];
