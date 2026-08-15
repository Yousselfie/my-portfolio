export const EMAIL = "ybahloul77@gmail.com";
export const GITHUB = "https://github.com/Yousselfie";
export const LINKEDIN = "https://www.linkedin.com/in/youssef-bahloul-176a6328b";
export const UMMAH = "https://ummahllc.com";
export const CANNON = "https://cannonprocutz.com";
export const RESUME = "/Youssef-Bahloul-Resume.pdf";

export const SECTIONS = {
  "ai-ml": {
    index: "01",
    title: "AI / ML",
    card: "RAG systems, LLM tooling, YOLO detection",
    blurb:
      "Retrieval-augmented systems and fine-tuned vision models. Built end to end.",
    projects: [
      {
        name: "Discord LLM Clone",
        line: "A Discord persona bot created using RAG + Claude API.",
        tags: ["Python", "ChromaDB", "Claude API", "RAG"],
        problem:
          "Updating team members through Discord messaging is tedious and repetitive, especially when members neglect to search previous answers in chat or read the documentation.",
        approach:
          "A retrieval-augmented generation system over an export of all my Discord messages: ChromaDB retrieves the four most relevant 500-character chunks, the system prompt is built from a style-example doc, and Haiku 4.5 generates the reply the bot sends back through Discord.",
        links: [
          {
            label: "Repository",
            href: "https://github.com/Yousselfie/discord-bot-clone",
          },
        ],
      },
      {
        name: "PCB Component Detection",
        line: "A YOLO26n object detection model fine-tuned to detect electrical components of printed-circuit-boards.",
        tags: ["Python", "YOLO", "Fine-Tuning", "Computer Vision"],
        problem:
          "Identifying components across printed-circuit-board images by hand does not scale, and general-purpose detectors do not know what a capacitor or an IC looks like.",
        approach:
          "Fine-tuned YOLO26n on an annotated PCB dataset, then evaluated detection quality per component class.",
        links: [
          {
            label: "Repository",
            href: "https://github.com/Yousselfie/pcb-component-detection-yolo26",
          },
        ],
      },
      {
        name: "Out-of-core NYC Cab Data Handling",
        line: "An out-of-core data pipeline that analyzes ~100 million NYC taxi trips without loading it all into memory.",
        tags: ["Python", "Out-of-core", "SQL", "DuckDB", "DVC"],
        problem:
          "Yellow-taxi data alone from the publicly available NYC Taxi & Limousine Commission (TLC) trip dataset is ~1.5 billion rows and ~50GB, and just a two years subset of this is ~100 million rows and ~12.9 GB, which still surpasses Google Colab's 12.7 GB of RAM. This makes standard data analysis impossible.",
        approach:
          "Using out-of-core techniques, this project showcases handling data in a way without trying to force the full dataset into memory at once.",
        links: [
          {
            label: "Repository",
            href: "https://github.com/Yousselfie/out-of-core-nyc-cab-data-handling",
          },
        ],
      },
      {
        name: "ONNX PCB Detection API",
        line: "A production-style deployment pipeline that serves the fine-tuned YOLO26 PCB component detector as a REST API.",
        tags: ["ONNX", "Python", "Docker", "FastAPI", "GitHub Actions"],
        problem:
          "Training a model is only half the job. In order for my PCB Component Detector to be useful, it needs to be served.",
        approach:
          "In this project, I wrap my previously fine-tuned YOLO26n PCB Component Detector in a deployable, containerized HTTP API that any client can POST an image to and receive detections, with automatic build-and-test on every change.",
        links: [
          {
            label: "Repository",
            href: "https://github.com/Yousselfie/onnx-pcb-detector-api/",
          },
        ],
      },
    ],
  },
  web: {
    index: "02",
    title: "Web",
    card: "Client work shipped under Ummah LLC",
    blurb:
      "Production web products, including client work shipped under my company, Ummah LLC.",
    projects: [
      {
        name: "Cannon Pro Cutz",
        line: "A haircut appointment booking website created for a real client of my company, Ummah LLC.",
        tags: ["React", "Booking", "Client Work"],
        problem:
          "A barber taking appointments by phone and text loses bookings and time to scheduling back-and-forth.",
        approach:
          "A booking site where clients pick a service and an open slot themselves, designed and delivered for the client under Ummah LLC.",
        links: [{ label: "Cannon Pro Cutz", href: CANNON }],
      },
      {
        name: "Ummah LLC Landing Page",
        line: "A landing page detailing my company's mission, work, and contact information.",
        tags: ["React", "Landing"],
        problem:
          "A company, especially a start-up, needs a web presence to convey what they can offer and how they can be reached.",
        approach:
          "A site where clients and partners alike can view our current projects, services, and reach us for general and business inquiries.",
        links: [{ label: "Ummah LLC", href: UMMAH }],
      },
    ],
  },
  mobile: {
    index: "03",
    title: "Mobile",
    card: "React Native and Expo builds",
    blurb: "React Native and Expo builds.",
    projects: [],
  },
  cyber: {
    index: "04",
    title: "Cybersecurity",
    card: "Security+ certified · lab work",
    blurb: "Security+ certified, with a software development background.",
    projects: [],
  },
};

export const ORDER = ["ai-ml", "web", "mobile", "cyber"];

export const ROUTES = [...ORDER, "about", "contact"];

export const STACK = [
  { label: "Languages", items: ["Python", "JavaScript", "Java"] },
  {
    label: "AI",
    items: ["RAG", "LLM API", "Agentic Engineering", "Fine-Tuning"],
  },
  { label: "Web / Mobile", items: ["React", "React Native", "Expo"] },
  {
    label: "Tools",
    items: ["Linux", "Git", "Poetry", "Docker", "Supabase", "Appwrite"],
  },
];

export const READOUT = {
  "ai-ml": "Accessing archive 01 — AI / ML",
  web: "Accessing archive 02 — Web",
  mobile: "Accessing archive 03 — Mobile",
  cyber: "Accessing archive 04 — Cybersecurity",
  about: "Accessing personnel file",
  contact: "Opening comms channel",
  home: "Returning to index",
};

// Parallax skyline behind the hero. Declaration order matters: `backgroundImage`
// intentionally overrides the shorthand so striped towers read as bare stripes.
export const SKYLINE_FAR = [
  {
    flex: "0 0 64px",
    height: 210,
    background: "linear-gradient(180deg,#191228,#0b0814)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,150,170,.09) 0 2px,transparent 2px 10px)",
  },
  {
    flex: "0 0 38px",
    height: 320,
    background: "linear-gradient(180deg,#1c1430,#0b0814)",
  },
  {
    flex: "0 0 92px",
    height: 150,
    background: "linear-gradient(180deg,#171025,#0b0814)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,150,170,.08) 0 2px,transparent 2px 12px)",
  },
  {
    flex: "0 0 46px",
    height: 400,
    background: "linear-gradient(180deg,#20163a,#0b0814)",
    borderTop: "1px solid rgba(255,90,110,.3)",
  },
  {
    flex: "1 1 120px",
    height: 236,
    background: "linear-gradient(180deg,#191228,#0b0814)",
    backgroundImage:
      "repeating-linear-gradient(90deg,rgba(255,150,170,.07) 0 3px,transparent 3px 14px)",
  },
  {
    flex: "0 0 34px",
    height: 290,
    background: "linear-gradient(180deg,#1b1330,#0b0814)",
  },
  {
    flex: "0 0 78px",
    height: 180,
    background: "linear-gradient(180deg,#171025,#0b0814)",
  },
  {
    flex: "0 0 56px",
    height: 460,
    background: "linear-gradient(180deg,#241a42,#0b0814)",
    borderTop: "1px solid rgba(255,90,110,.35)",
  },
  {
    flex: "1 1 104px",
    height: 260,
    background: "linear-gradient(180deg,#191228,#0b0814)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,150,170,.08) 0 2px,transparent 2px 11px)",
  },
  {
    flex: "0 0 40px",
    height: 340,
    background: "linear-gradient(180deg,#1c1533,#0b0814)",
  },
  {
    flex: "1 1 130px",
    height: 196,
    background: "linear-gradient(180deg,#181127,#0b0814)",
  },
  {
    flex: "0 0 50px",
    height: 390,
    background: "linear-gradient(180deg,#20173a,#0b0814)",
    borderTop: "1px solid rgba(255,90,110,.28)",
  },
  {
    flex: "1 1 86px",
    height: 240,
    background: "linear-gradient(180deg,#191228,#0b0814)",
    backgroundImage:
      "repeating-linear-gradient(90deg,rgba(255,150,170,.06) 0 3px,transparent 3px 13px)",
  },
  {
    flex: "0 0 60px",
    height: 300,
    background: "linear-gradient(180deg,#1b1330,#0b0814)",
  },
];

export const SKYLINE_NEAR = [
  {
    flex: "1 1 110px",
    height: 250,
    background: "linear-gradient(180deg,#0e0a18,#050309)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,120,145,.16) 0 2px,transparent 2px 13px)",
  },
  {
    flex: "0 0 58px",
    height: 410,
    background: "linear-gradient(180deg,#100b1c,#050309)",
    borderTop: "2px solid rgba(255,59,83,.5)",
  },
  {
    flex: "1 1 150px",
    height: 190,
    background: "linear-gradient(180deg,#0d0916,#050309)",
    backgroundImage:
      "repeating-linear-gradient(90deg,rgba(180,140,255,.14) 0 4px,transparent 4px 18px)",
  },
  {
    flex: "0 0 72px",
    height: 330,
    background: "linear-gradient(180deg,#110c1e,#050309)",
  },
  {
    flex: "1 1 200px",
    height: 150,
    background: "linear-gradient(180deg,#0d0916,#050309)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,120,145,.12) 0 2px,transparent 2px 15px)",
  },
  {
    beacon: true,
    flex: "0 0 64px",
    height: 470,
    background: "linear-gradient(180deg,#120d20,#050309)",
    borderTop: "2px solid rgba(255,59,83,.55)",
  },
  {
    flex: "1 1 170px",
    height: 215,
    background: "linear-gradient(180deg,#0d0916,#050309)",
    backgroundImage:
      "repeating-linear-gradient(90deg,rgba(180,140,255,.1) 0 4px,transparent 4px 20px)",
  },
  {
    flex: "0 0 48px",
    height: 360,
    background: "linear-gradient(180deg,#110c1e,#050309)",
  },
  {
    flex: "1 1 140px",
    height: 170,
    background: "linear-gradient(180deg,#0d0916,#050309)",
    backgroundImage:
      "repeating-linear-gradient(0deg,rgba(255,120,145,.1) 0 2px,transparent 2px 14px)",
  },
  {
    flex: "0 0 90px",
    height: 280,
    background: "linear-gradient(180deg,#100b1c,#050309)",
  },
];
