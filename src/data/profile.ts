export interface ProjectLink {
  label: string;
  url: string;
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  solution: string;
}

export interface ActionSchemaItem {
  action: string;
  target: string;
  extra: string;
  behavior: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  year: string;
  category: string;
  filterGroup: 'AI & Vision' | 'Systems' | 'Web';
  tagline: string;
  summary: string;
  role: string;
  context?: string;
  status: string;
  featured?: boolean;
  stack: string[];
  metrics?: { label: string; value: string }[];
  bullets: string[];
  architectureImage?: string;
  architectureCaption?: string;
  trustBoundary?: {
    local: string[];
    cloud: string[];
  };
  pipelineSteps?: { step: string; label: string; detail: string }[];
  challenges?: EngineeringChallenge[];
  actionSchema?: ActionSchemaItem[];
  autofillKeys?: string[];
  roadmap?: string[];
  links?: ProjectLink[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

/**
 * Edit `socials` below once you have your exact profile URLs.
 * Empty strings render as muted "Add URL" placeholders only inside code comments —
 * in the live UI, empty URLs remain cleanly disabled until filled in.
 */
export const PROFILE = {
  name: 'Praveen V',
  phone: '+91- 9999073820',
  phoneHref: 'tel:+919999073820',
  email: 'praveen.connects1@gmail.com',
  location: 'Chennai, India',
  roleLine: 'Computer Science (AI & ML) undergraduate in Chennai.',
  headlineLine1: 'Praveen V.',
  headlineLine2: 'Software & AI.',
  focusTags: [
    'Python',
    'Java',
    'React.js',
    'Angular 18',
    'FastAPI',
    'Tailwind CSS',
    'Chrome MV3',
    'Tesseract OCR',
    'Presidio PII',
    'YOLOv8',
    'EfficientNetB0',
    'Local LLMs',
    'LangChain',
    'Ollama',
    'SQL',
    'AWS S3',
  ],
  socials: {
    linkedin: '',
    github: 'https://github.com/Praveen-1503',
    leetcode: 'https://leetcode.com/u/leetcode_prav1503/',
    privacyAgentRepo: '',
  },
  resumePdfUrl: '', // Optional: set to '/Praveen_V_Resume.pdf' after placing your original PDF in public/
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sri Sairam Engineering College',
    location: 'Chennai, India',
    degree: 'Bachelor of Engineering in Computer Science and Engineering (AI & ML)',
    score: 'CGPA: 8.50/10',
    period: '2023 - Present',
  },
  {
    institution: 'Kendriya Vidyalaya',
    location: 'New Delhi, India',
    degree: 'Higher Secondary Certificate',
    score: '81.2%',
    period: '2022 - 2023',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software Developer Intern',
    organization: 'All India Council For Technical Education',
    location: 'New Delhi, India',
    period: 'June 2025 - July 2025',
    bullets: [
      'Revamped user interface of the School Innovation Ambassador Training Program (SIATP) portal using Angular 18, achieving a 60% reduction in page load times and improving overall navigation experience.',
      'Enhanced web portal functionality by implementing UI improvements, fixing defects, and optimizing CSS styling for better responsiveness and performance.',
      'Gained foundational exposure to AWS cloud services by understanding deployment workflows using Amazon S3 and basic hosting concepts, supporting frontend application availability.',
    ],
  },
  {
    role: 'Machine Learning Intern',
    organization: 'National Institute of Technology',
    location: 'Tiruchirappalli, India',
    period: 'June 2024 - July 2024',
    bullets: [
      'Gained practical experience with fundamental machine learning ideas, such as regression and classification, and progressed to deep learning methods for practical uses.',
      'Trained and optimized deep learning and machine learning models with data augmentation, hyperparameter tuning, and model validation to maximize accuracy and performance.',
      'Designed and implemented a YOLOv8-based real-time age detection system, achieving 30 FPS on live video streams and reducing false positives by 1.3% using TensorFlow and OpenCV.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'privacy-browser-agent',
    index: '01',
    title: 'Privacy Browser Vision Agent',
    shortTitle: 'Privacy Browser Agent',
    year: '2026',
    category: 'Agentic AI · Chrome MV3',
    filterGroup: 'Systems',
    tagline:
      'A local-first browser vision agent that redacts sensitive data before any cloud model ever sees the page.',
    summary:
      'Chrome Manifest V3 extension paired with a local FastAPI backend. It captures the active tab, runs DOM sensitivity heuristics plus offline Tesseract.js WASM OCR and Microsoft Presidio PII detection, blacks out sensitive regions on a local canvas, enriches UI context with YOLO v1.5, and asks Vertex AI Gemini for a strictly typed JSON action. Personal profile fields are resolved strictly on-device via chrome.storage.local.',
    role: 'Solo Developer — Extension, Computer Vision, NLP & Backend',
    context: '1M1B × AICTE × IBM SkillsBuild · AI for Sustainability Virtual Internship (Dec 2025 – Jan 2026)',
    status: 'Functional Prototype',
    featured: true,
    stack: [
      'Chrome MV3',
      'JavaScript',
      'Vite',
      'Tesseract.js (WASM)',
      'HTML5 Canvas',
      'Python',
      'FastAPI',
      'Pydantic',
      'Microsoft Presidio',
      'spaCy',
      'YOLO v1.5',
      'Vertex AI Gemini',
    ],
    metrics: [
      { label: 'Execution loop', value: 'Max 15 steps' },
      { label: 'Typed actions', value: '7 schemas' },
      { label: 'Local OCR', value: 'Zero CDN' },
      { label: 'Autofill keys', value: '9 on-device' },
    ],
    bullets: [
      'Runs bundled Tesseract.js v7 WASM OCR locally under strict Manifest V3 CSP with zero external CDN calls.',
      'Merges HiDPI-scaled DOM sensitivity boxes with Presidio NLP entity coordinates and blacks them out on canvas before upload.',
      'Pairs local Ultralytics YOLO v1.5 UI detection with Vertex AI Gemini constrained to a 7-action Pydantic schema at temperature 0.0.',
      'Implements profile_field indirection so personal data (name, email, phone, address, DOB) stays in chrome.storage.local and never enters LLM prompts.',
      'Renders a live sanitized screenshot preview inside the dark 360px popup UI so users inspect exactly what leaves the browser.',
    ],
    architectureImage: '/images/privacy-agent-architecture.png',
    architectureCaption: 'Observe → Protect → Reason → Act → Reassess — full system boundary diagram.',
    trustBoundary: {
      local: [
        'Tab capture (chrome.tabs.captureVisibleTab)',
        'DOM sensitivity & password field scan',
        'Offline Tesseract.js v7 WASM OCR',
        'Local Presidio entity analysis (127.0.0.1)',
        'HTML5 Canvas black-out redaction',
        'YOLO v1.5 UI element detection',
        'personalProfile storage & DOM autofill',
      ],
      cloud: [
        'Sanitized (redacted) viewport PNG only',
        'YOLO bounding-box coordinate metadata',
        'User task instruction string',
      ],
    },
    pipelineSteps: [
      {
        step: '01',
        label: 'Capture',
        detail: 'Snapshots the visible Chrome viewport into a local PNG data URL.',
      },
      {
        step: '02',
        label: 'Detect',
        detail: 'Runs DOM heuristics in parallel with offline WASM OCR + Presidio PII analysis.',
      },
      {
        step: '03',
        label: 'Redact',
        detail: 'Scales HiDPI DOM boxes to physical pixels and blacks out merged regions on canvas.',
      },
      {
        step: '04',
        label: 'Perceive',
        detail: 'Local FastAPI runs YOLO v1.5 (icon_detect_v1_5) to locate inputs and controls.',
      },
      {
        step: '05',
        label: 'Reason',
        detail: 'Vertex AI Gemini receives the redacted PNG and outputs one AgentAction JSON.',
      },
      {
        step: '06',
        label: 'Act',
        detail: 'Content script executes the action and injects local profile fields on-device.',
      },
    ],
    challenges: [
      {
        title: 'Offline OCR under Manifest V3 CSP',
        problem:
          'Standard Tesseract.js fetches workers and models from external CDNs and spawns blob workers, breaking MV3 rules and privacy guarantees.',
        solution:
          'Bundled worker.min.js, WASM cores, and eng.traineddata.gz inside extension/lib/, disabled workerBlobURL, and scoped CSP to wasm-unsafe-eval.',
      },
      {
        title: 'HiDPI (Retina) coordinate drift',
        problem:
          'DOM getBoundingClientRect() reports CSS viewport pixels while captureVisibleTab() returns physical pixels (2× on macOS), misaligning black-out masks.',
        solution:
          'Computed scaleX and scaleY against image dimensions in captureAndRedact() while keeping OCR/Presidio coordinates in native image pixels.',
      },
      {
        title: 'NLP false positives on UI labels',
        problem:
          'NER sometimes tagged Chrome UI text like "Email", "Name", or "LinkedIn" as PERSON entities, masking the labels Gemini needs to navigate.',
        solution:
          'Added label blocklists in main.py and built a stricter two-pass analyzer (presidio_api.py) with en_core_web_lg, allowlists, fuzzy regexes, and spatial IoU deduplication.',
      },
      {
        title: 'Reactive forms & Google Forms DOM',
        problem:
          'React and Google Forms ignore naive element.value writes and wrap inputs inside [role="listitem"] containers.',
        solution:
          'Implemented multi-pass scored matching, native prototype value setters, and bubbling input/change events.',
      },
      {
        title: 'Keeping profile data out of prompts',
        problem:
          'Conventional autofill agents pass user details into LLM prompts, defeating screenshot redaction.',
        solution:
          'Introduced profile_field indirection: Gemini outputs only a key name, and content.js resolves the value locally from chrome.storage.local.',
      },
    ],
    actionSchema: [
      {
        action: 'click',
        target: 'Visible text / aria-label',
        extra: '—',
        behavior: 'Scored DOM match avoiding ambiguous clicks + native click()',
      },
      {
        action: 'fill',
        target: 'Input label / placeholder',
        extra: 'value or profile_field',
        behavior: 'Reads local personalProfile when profile_field is set; uses native setter',
      },
      {
        action: 'select',
        target: 'Dropdown label / name',
        extra: 'value',
        behavior: 'Matches <option> by exact text, value, then partial text',
      },
      {
        action: 'scroll',
        target: 'up | down | top | bottom',
        extra: 'distance (500px)',
        behavior: 'Smooth viewport scroll',
      },
      {
        action: 'submit',
        target: 'Primary submit control',
        extra: '—',
        behavior: 'Locates and triggers form submit button',
      },
      {
        action: 'needs_input',
        target: 'Prompt description',
        extra: 'question',
        behavior: 'Pauses loop cleanly and asks the user',
      },
      {
        action: 'complete',
        target: '""',
        extra: '—',
        behavior: 'Stops loop and reports completion',
      },
    ],
    autofillKeys: [
      'name',
      'email',
      'phone',
      'address',
      'city',
      'state',
      'pincode',
      'country',
      'dateOfBirth',
    ],
    roadmap: [
      'Consolidate the hardened presidio_api.py pipeline (en_core_web_lg + IoU dedup) into main.py and preserve numeric-only OCR tokens.',
      'Tighten DOM heuristics, narrow CVV regex, and fail closed when the local Presidio service errors.',
      'Add a local Profile Manager options page so users manage personalProfile without DevTools.',
      'Add short action-history memory and persistent background execution so closing the popup never interrupts tasks.',
      'Externalize Vertex AI configuration to .env, add local API auth, pin Python deps, and add Playwright E2E tests.',
    ],
    links: PROFILE.socials.privacyAgentRepo
      ? [{ label: 'Source code', url: PROFILE.socials.privacyAgentRepo }]
      : [],
  },
  {
    id: 'ai-image-authenticity',
    index: '02',
    title: 'Detecting the Authenticity of AI-Generated Images',
    shortTitle: 'AI Image Authenticity',
    year: '2025 – 2026',
    category: 'Computer Vision · Deep Learning',
    filterGroup: 'AI & Vision',
    tagline:
      'Transfer-learned EfficientNetB0 classifier distinguishing synthetic imagery from real photographs.',
    summary:
      'Trained and validated a deepfake and AI-generated image authenticity detector using EfficientNetB0 with 5 million pre-trained parameters. Built around careful data integrity checks and conservative top-layer fine-tuning to generalize on unseen images without overfitting. Related ensemble work was filed as an Indian patent in 2026 and won 1st place at the 1M1B–IBM Hypernova Hackathon.',
    role: 'ML Engineer & Frontend Developer',
    status: 'Patent Filed (2026) · 1st Place Hackathon',
    stack: ['Python', 'TensorFlow', 'EfficientNetB0', 'React.js', 'HTML', 'CSS', 'IBM watsonx.ai'],
    metrics: [
      { label: 'Test accuracy', value: '82.6%' },
      { label: 'Pre-trained params', value: '5M' },
      { label: 'Fine-tuned layers', value: 'Top 130+' },
      { label: 'Dataset split', value: '4k / 1k / 1k' },
    ],
    bullets: [
      'Utilized EfficientNetB0 with transfer learning, leveraging 5 million pre-trained parameters. Verified data integrity by analyzing a 1,000-image sample to ensure quality before training.',
      'Built and validated a prototype on a 6,000-image subset (4k train, 1k validation, 1k test). Fine-tuned the top 130+ layers with a low 1e-5 learning rate to reduce overfitting.',
      'Achieved a Test Accuracy of 82.6% on 1,000 unseen images with the prototype model.',
    ],
  },
  {
    id: 'multi-model-llm-chat',
    index: '03',
    title: 'Multi-Model Local LLM Chat System',
    shortTitle: 'Multi-Model Local LLM',
    year: '2025',
    category: 'Local AI · Backend Systems',
    filterGroup: 'Systems',
    tagline:
      'Client–server inference system serving Phi-3 and LLaMA-2 locally behind routed FastAPI endpoints.',
    summary:
      'A local-first LLM chat architecture enabling dynamic switching between Phi-3 and LLaMA-2 via Ollama without sending prompts to third-party APIs. Uses FastAPI REST endpoints for inference routing, LangChain for prompt templating and output parsing, JSON schema validation, and a Streamlit interface for structured responses.',
    role: 'Backend & Systems Developer',
    status: 'Completed Prototype',
    stack: ['Python', 'FastAPI', 'Streamlit', 'LangChain', 'Ollama', 'Phi-3', 'LLaMA-2'],
    metrics: [
      { label: 'Local models', value: 'Phi-3 · LLaMA-2' },
      { label: 'Inference', value: '100% local' },
      { label: 'API layer', value: 'FastAPI REST' },
      { label: 'Validation', value: 'JSON schema' },
    ],
    bullets: [
      'Designed and implemented a client–server architecture to serve multiple local LLMs (Phi-3 and LLaMA-2) using FastAPI REST endpoints.',
      'Configured model-specific system prompts and routing logic to dynamically handle different inference pipelines.',
      'Built an interactive Streamlit frontend to query backend LLM APIs and display structured responses.',
      'Integrated LangChain for prompt templating and output parsing, and handled JSON schema validation and API debugging.',
    ],
  },
];

export const PATENT = {
  status: 'Patent Filed',
  year: '2026',
  country: 'India',
  title: 'AI-Based Deepfake Image Detection Using a Lightweight Heterogeneous Ensemble Framework',
};

export const ACHIEVEMENTS = [
  {
    title: '1st Place Winner, 1M1B–IBM Hypernova Hackathon',
    detail:
      'Trained and optimized the machine learning model for an AI-powered image authenticity detection system using IBM watsonx.ai, enabling real-time deployment through a Chrome Extension.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: 'Java, Python, SQL, JavaScript, HTML5, CSS3, Tailwind CSS',
  },
  {
    label: 'Developer Tools',
    items: 'GitHub, VS Code, PyCharm, IntelliJ IDEA',
  },
  {
    label: 'Cloud',
    items: 'AWS (Amazon S3 — static hosting, deployment concepts)',
  },
];
