/* PYXON AI Labs website content (pyxon.ai).
   All copy, figures and links live here. Keep product names, figures and wording aligned with pyxon.com. */

window.LAB = {
  com: 'https://pyxon.com/',
  ai: 'https://www.pyxon.ai/',
  email: 'info@pyxon.com',
  /* Loops that exist as assets/video/<name>.mp4 (1080p) and assets/video/<name>-m.mp4 (720p, for phones).
     Remove a name to fall back to its still. "bridge" plays once and holds; the others loop. */
  videos: ['hero', 'semantic', 'scale', 'vision', 'voice', 'embeddings', 'governance', 'bridge', 'pyxi'],
  /* The Labs film on Home: assets/video/film.mp4 (+ film-m.mp4), poster assets/img/film-poster.webp. Set to null to hide the section. */
  film: {
    seconds: 43,
    cues: [
      [1.4, 4.2, 'Every answer begins as a question.'],
      [6.2, 11.9, 'At PYXON AI Labs, we ask the hard ones. In Arabic, first.'],
      [12.3, 15.7, 'We build small models, and measure them in public.'],
      [16.7, 21.8, 'We give every source of data one shared meaning, without moving it.'],
      [22.3, 25.9, 'We test AI against the rules it has to live by.'],
      [28.2, 31.5, 'And then, we ship it. Into PYXON-Eye.'],
      [33.9, 37.6, 'PYXON AI Labs. Research that ships.']
    ]
  },
  hr: 'hr@pyxon.com',
  links: {
    platform: 'https://pyxon.com/#platform',
    solutions: 'https://pyxon.com/#solutions',
    shield: 'https://pyxon.com/#pyxon-shield',
    comLabs: 'https://pyxon.com/#labs',
    contact: 'https://pyxon.com/#contact',
    careers: 'https://pyxon.com/#careers',
    partners: 'https://pyxon.com/#partners',
    news: 'https://pyxon.com/#news',
    videos: 'https://pyxon.com/#videos',
    privacy: 'https://pyxon.com/#privacy',
    terms: 'https://pyxon.com/#terms',
    linkedin: 'https://www.linkedin.com/company/pyxon',
    youtube: 'https://www.youtube.com/@pyxonai',
    github: 'https://github.com/pyxon-ai',
    balsam: 'https://benchmarks.ksaa.gov.sa/b/balsam/leaderboard/table-view?version=2',
    paper1: 'https://link.springer.com/chapter/10.1007/978-3-032-23271-7_18',
    paper2: 'https://link.springer.com/chapter/10.1007/978-3-032-23347-9_2',
    pypi: 'https://pypi.org/project/pyxon-governance/',
    npm: 'https://www.npmjs.com/package/@pyxon/governance',
    sllm: 'https://ollama.com/enghamzasalem77/pyxon-sllm-v0',
    minilm: 'https://ollama.com/enghamzasalem77/pyxon-minilm-ar',
    txt2kg: 'https://ollama.com/enghamzasalem77/pyxon-txt2kg',
    gpuLab: 'https://www.pyxon.ai/gpu-lab',
    calc: 'https://www.pyxon.ai/llm-calculator',
    aigp: 'https://www.pyxon.ai/aigp-exam',
    blogs: 'https://www.pyxon.ai/blogs',
    joinLabs: 'https://www.pyxon.ai/labs',
    projects: 'https://www.pyxon.ai/labs/projects',
    blogSearch: 'https://www.pyxon.ai/blogs/embedding-semantic-search-arabic-reasoning',
    blogRag: 'https://www.pyxon.ai/blogs/rag-edge-weak-llm-benchmark',
    blogSllm: 'https://www.pyxon.ai/blogs/pyxon-sllm-v0',
    blogGov: 'https://www.pyxon.ai/blogs/pyxon-governance-country-ai-compliance',
    blogGpu: 'https://www.pyxon.ai/blogs/pyxon-gpu-lab'
  },

  /* The Labs in numbers. */
  numbers: [
    { v: 2, label: 'Papers published', note: 'Peer reviewed, published by Springer at AINA 2026.', go: 'research' },
    { v: 4, label: 'Papers in progress', note: 'Governance, Arabic reasoning search and Arabic poetry among them.', go: 'research' },
    { v: 4, label: 'Language models', note: 'One leads the small Arabic models on the Balsam benchmark.', go: 'models' },
    { v: 1, label: 'Vision model', note: 'Arabic text and handwriting, under 1.5B parameters.', go: 'models' },
    { v: 1, label: 'Text-to-speech model', note: 'Natural Arabic speech across dialects.', go: 'models' },
    { v: 2, label: 'Open-source packages', note: 'PYXON Governance, on PyPI and npm.', go: 'tools' },
    { v: 4, label: 'Applications', note: 'PYXON-Eye, PYXON Notebook, PYXON Agent and PYXON MCP Copilot.', go: 'home', sec: 'apps' }
  ],

  path: [
    { n: '01', k: 'Research', title: 'Ask a hard question.', text: 'Original Arabic-first research, peer reviewed and published. Every claim starts as a paper or a public benchmark.', img: 'assets/img/key-research.webp', alt: 'Cloth-bound journals on an oak shelf, a blue ribbon marking the open one', go: 'research', cta: 'Read the research' },
    { n: '02', k: 'Build', title: 'Turn the answer into a model.', text: 'Small, efficient models for language, vision, speech and embeddings that run on a device or one CPU server.', img: 'assets/img/key-scale.webp', alt: 'A small blue spool outweighing a large stone on a brass balance', go: 'models', cta: 'Meet the models' },
    { n: '03', k: 'Ship', title: 'Put it to work in PYXON-Eye.', text: 'What passes the benchmark moves into PYXON-Eye and its solutions, ready to run inside your environment.', img: 'assets/img/key-bridge.webp', alt: 'A blue ribbon flowing from a lab room into a loom room', href: 'platform', cta: 'See PYXON-Eye on PYXON.com' }
  ],

  /* Models. Names and claims follow pyxon.com (AI Labs page). */
  models: [
    {
      id: 'sllm', tab: 'Small and RAG LLMs', icon: 'cpu', img: 'assets/img/key-scale.webp', alt: 'A small blue spool outweighing a large stone on a brass balance',
      title: 'Smaller models. Better answers.',
      text: 'Arabic-first language models built for retrieval-augmented generation. They run on-device and fully offline, and score ahead of far larger models where it counts: inside your own context.',
      facts: [['PYXON SLLM RAG v3', '1.5B parameters. Leads the small Arabic models on Balsam.'], ['PYXON SLLM v0', 'Open source. About 1.6 GB, 32K context, free on Ollama.'], ['Runs on', 'A device or one CPU server, fully offline.']],
      links: [['PYXON SLLM v0 on Ollama', 'sllm'], ['Balsam leaderboard', 'balsam']]
    },
    {
      id: 'vision', tab: 'Vision', icon: 'scan', img: 'assets/img/key-vision.webp', alt: 'A brass lens reading ink strokes on handmade paper',
      title: 'Reads Arabic the way people write it.',
      text: 'pyxon-vision-ar is a vision model under 1.5B parameters that excels at Arabic text and handwriting, so scanned letters, forms and archives become usable context.',
      facts: [['Model', 'pyxon-vision-ar'], ['Size', 'Under 1.5B parameters'], ['Strength', 'Arabic print and handwriting']],
      links: []
    },
    {
      id: 'voice', tab: 'Text-to-speech', icon: 'wave', img: 'assets/img/key-voice.webp', alt: 'A blue ribbon shaped like a sound wave above an oak plinth',
      title: 'Arabic speech that sounds like home.',
      text: 'PYXON TTS speaks natural Arabic across dialects, including the Saudi dialect. It is lightweight enough to run locally, so voices stay inside the environment.',
      facts: [['Model', 'PYXON TTS'], ['Dialects', 'Multiple, including Saudi'], ['Deployment', 'Local and on-premises']],
      links: []
    },
    {
      id: 'embed', tab: 'Embeddings', icon: 'flow', img: 'assets/img/key-embeddings.webp', alt: 'Porcelain spheres joined by fine blue threads into clusters',
      title: 'Meaning, mapped for Arabic.',
      text: 'General embedding models that outperform the top Arabic embedding models, and custom embedding models built per industry, so search understands intent, not only keywords.',
      facts: [['Open model', 'pyxon-minilm-ar, free on Ollama'], ['Custom', 'One embedding model per industry, in Arabic'], ['Used for', 'Semantic search and retrieval']],
      links: [['pyxon-minilm-ar on Ollama', 'minilm'], ['Arabic reasoning search, the article', 'blogSearch']]
    }
  ],

  /* Balsam: identical figures to pyxon.com. */
  balsam: [
    { cat: 'Machine translation and transliteration', rows: [['PYXON SLLM RAG v3', 0.691, 1], ['GPT-5.2 Reasoning', 0.680], ['Claude Opus 4.5', 0.609], ['Jais 2 70B', 0.569]] },
    { cat: 'Summarisation', rows: [['PYXON SLLM RAG v3', 0.516, 1], ['GPT-5.2 Reasoning', 0.515], ['Claude Opus 4.5', 0.499], ['Jais 2 70B', 0.478]] },
    { cat: 'Program execution', rows: [['PYXON SLLM RAG v3', 0.694, 1], ['Llama 4 Maverick', 0.643], ['Jais 2 70B', 0.632], ['Claude Opus 4.5', 0.565]] }
  ],

  /* RAG evaluation table. Columns: accuracy %, exact match %, contains %, F1, latency s, size GB. */
  ragEval: [
    ['pyxon-sllm-rag-0v1', 55, 32, 60, 0.531, 0.37, 1.6, 1],
    ['command-r7b-arabic:7b', 55, 31, 65, 0.604, 3.33, 5.1],
    ['pyxon-sllm-rag-0v0', 51, 30, 61, 0.504, 0.62, 1.6, 1],
    ['SILMA-Kashif-2B', 49, 25, 60, 0.511, 1.18, 5.2],
    ['iKhalid/ALLaM:7b', 48, 26, 54, 0.566, 0.81, 4.0],
    ['qwen2.5-coder:7b', 39, 20, 47, 0.444, 2.04, 4.7],
    ['qwen2.5:1.5b-instruct', 33, 22, 40, 0.401, 0.39, 1.0],
    ['pyxon-sllm-v0 (base)', 29, 15, 53, 0.367, 0.68, 1.6, 1],
    ['qwen3.5:2b', 26, 8, 51, 0.375, 0.92, 2.7],
    ['qwen3:0.6b', 19, 5, 31, 0.250, 0.35, 0.5]
  ],

  apps: [
    { id: 'eye', name: 'PYXON-Eye', tag: 'The platform', text: 'The platform to build context for agentic AI, from your own data. Everything the Labs builds ships here first.', img: 'assets/img/key-semantic.webp', alt: 'Fine threads from many objects passing through a glass pane into one blue ribbon', href: 'platform', cta: 'PYXON-Eye on PYXON.com' },
    { id: 'notebook', name: 'PYXON Notebook', tag: 'Offline AI notebook', text: 'Research and reason over your own documents, fully private and fully offline. Built on PYXON SLLM and the PYXON vision model.', img: 'assets/img/key-notebook.webp', alt: 'An open notebook gathering fine blue threads from a stack of documents' },
    { id: 'agent', name: 'PYXON Agent', tag: 'QA and security agent', text: 'A web agent for quality assurance and web penetration testing. It runs 100% locally, so the system under test never leaves your environment.', img: 'assets/img/key-agent.webp', alt: 'A blue thread testing the door and windows of a model building under a glass dome' },
    { id: 'mcp', name: 'PYXON MCP Copilot', tag: 'In the Labs', text: 'Listed among the four applications of the Labs. Details will be published here soon.', img: 'assets/img/labs-flask.webp', alt: 'A blue ribbon rising from a glass flask on an oak table', soon: 1 }
  ],

  demos: [
    { icon: 'context', title: 'Arabic reasoning search', text: 'Embeddings paired with a PYXON reasoning model, so Arabic search understands intent and can explain its ranking.', link: 'blogSearch', cta: 'Read the article' },
    { icon: 'cpu', title: 'On-device RAG', text: 'Retrieval lifted small on-device models from as low as 20% to 100% accuracy on domain questions, without a bigger model.', link: 'blogRag', cta: 'Read the article' },
    { icon: 'shield', title: 'Arabic AI detector', text: 'Detects AI-generated Arabic text with 98.4% accuracy in PYXON evaluation. A guard for the web and for original writing.', link: 'ai', cta: 'Try the demos on pyxon.ai' },
    { icon: 'note', title: 'Arabic poetry benchmark', text: 'Where general LLMs fail on Arabic poetry: meter, rhyme and rhetoric. A benchmark for a 1,500-year tradition.', link: 'ai', cta: 'Try the demos on pyxon.ai' }
  ],

  /* Research. Titles, venues and notes match pyxon.com. */
  papers: [
    { status: 'Published', title: 'Enhancing Weak LLM Performance on Edge Devices Through Retrieval-Augmented Generation: A Benchmark Study', venue: 'AINA 2026, Springer, pp. 214 to 222', key: 'paper1', note: 'Small on-device models paired with RAG rose from as low as 20% to 100% accuracy on domain questions, without a bigger model.' },
    { status: 'Published', title: 'Adversarial Attacks on Large Language Model Applications: Prompt Injection and Token Drain Exploitation', venue: 'AINA 2026, Springer, pp. 16 to 27', key: 'paper2', note: 'How prompt injection and token drain work against LLM applications, and how to defend them.' },
    { status: 'In review', title: 'Policy to Controls: Scoring LLMs and RAG Systems for Country-Aware AI Governance', venue: 'PYXON AI Department with Innopolis University', note: 'Turns national AI policy into measurable controls for LLM and RAG deployments.' },
    { status: 'In review', title: "Improving Embedding Models' Semantic Search Using a PYXON Reasoning Model in Arabic", venue: 'PYXON AI Department with Innopolis University', note: 'A PYXON reasoning model that lifts the quality of Arabic semantic search.' },
    { status: 'In review', title: 'LLMs Do Not Get It: PYXON Benchmark for Arabic Poems', venue: 'PYXON AI Department with Kafrelsheikh University and Innopolis University', note: 'Where general LLMs fail on Arabic poetry: meter, rhyme and rhetoric.' }
  ],
  articles: [
    { date: 'July 2026', title: 'PYXON SLLM v0: Arabic-first small language model for edge and on-device AI', link: 'blogSllm' },
    { date: 'July 2026', title: 'PYXON Governance: country-aware AI compliance scoring for LLMs and RAG', link: 'blogGov' },
    { date: 'March 2026', title: 'Enhancing weak LLM performance on edge devices through retrieval-augmented generation', link: 'blogRag' },
    { date: 'March 2026', title: "Improving embedding models' semantic search using a PYXON reasoning model in Arabic", link: 'blogSearch' },
    { date: 'pyxon.ai', title: 'PYXON GPU Lab: which GPU runs which model', link: 'blogGpu' }
  ],
  moments: [
    { date: '6 to 7 October 2026', place: 'ADNEC, Abu Dhabi', title: 'AI Everything, Abu Dhabi', text: 'The team presented PYXON-Eye and the work of the Labs.' },
    { date: '31 August to 3 September 2026', place: 'Riyadh', title: 'LEAP 2026 and DeepFest', text: 'Four days with government and enterprise visitors, showing PYXON-Eye, the solution families and the Labs.' },
    { date: 'July 2026', place: 'Khalifa University, Abu Dhabi', title: 'NotebookLM as Co-Researcher', text: 'Dr. Hamza Salem led a workshop on source-grounded AI: RAG versus traditional LLMs, and citations for every claim.' }
  ],

  /* Open source and free tools. */
  tools: [
    { icon: 'cpu', title: 'PYXON SLLM v0', kind: 'Open model', text: 'An Arabic-first small language model that runs entirely on edge devices. About 1.5B parameters, a 32K context window, free on Ollama.', cmd: 'ollama run enghamzasalem77/pyxon-sllm-v0', link: 'sllm', cta: 'Open on Ollama' },
    { icon: 'flow', title: 'pyxon-minilm-ar', kind: 'Open model', text: 'A compact Arabic embedding model for semantic search and retrieval, free on Ollama.', cmd: 'ollama pull enghamzasalem77/pyxon-minilm-ar', link: 'minilm', cta: 'Open on Ollama' },
    { icon: 'stack', title: 'PYXON txt2KG', kind: 'Open model', text: 'An edge model that turns document text into a structured Mermaid knowledge graph, ready for RAG pipelines and legal document workflows.', cmd: 'ollama run enghamzasalem77/pyxon-txt2kg', link: 'txt2kg', cta: 'Open on Ollama' }
  ],
  free: [
    { icon: 'cpu', title: 'GPU Lab', text: 'More than 120 GPUs mapped to the model sizes they can run, for inference and for QLoRA fine-tuning.', link: 'gpuLab', cta: 'Open GPU Lab' },
    { icon: 'leaf', title: 'LLM Cost and Latency Calculator', text: 'Estimate the monthly cost of a model through a cloud API, or the GPU and latency you need to host it yourself.', link: 'calc', cta: 'Open the calculator' },
    { icon: 'doc', title: 'AIGP practice exam', text: '75 randomised questions for the IAPP AI Governance Professional certification. No account, no payment.', link: 'aigp', cta: 'Take the practice exam' }
  ],

  /* Semantic layer. */
  slWhy: [
    { icon: 'shield', title: 'No data copies', text: 'Queries stay in place, fully governed and masked at the source. Nothing is moved, nothing is retained.' },
    { icon: 'flow', title: 'Not just a graph', text: 'It goes beyond rigid ontologies and standalone knowledge graphs.' },
    { icon: 'leaf', title: 'No agentic token waste', text: 'Direct retrieval removes the costly LLM reasoning loops that other approaches spend just to locate the data.' },
    { icon: 'swap', title: 'Algorithmic routing', text: 'Proprietary mathematics matches each data source to its optimal structure, dynamically.' }
  ],
  slMarket: [
    { title: 'Heavy, closed ecosystems', text: 'Powerful, but everything has to live inside one vendor’s world.' },
    { title: 'Stack lock-in', text: 'Tied to a single cloud stack, and updates arrive at that vendor’s pace.' },
    { title: 'Cloud only', text: 'No true on-premises deployment for data that cannot leave.' },
    { title: 'AI without the layer', text: 'Broad business AI, but no native, vendor-agnostic semantic layer underneath.' }
  ],
  layers: [
    { n: 'L4', name: 'AI Solutions', sub: 'Domain intelligence solutions', chips: ['Government', 'Enterprises', 'Education', 'Smart Solutions', 'Cyber Security', 'Logistics', 'Industry-specific'] },
    { n: 'L3', name: 'Decision Agentic Interface', sub: 'Agents that plan, reason and execute, with human approval for sensitive actions', chips: ['Orchestration', 'Automated actions', 'Tools and integrations', 'AI agents'] },
    { n: 'L2', name: 'Data Understanding', sub: 'PYXON-CORE, the Contextual Intelligence and Reasoning Engine', chips: ['The native semantic layer'], core: 1 },
    { n: 'L1', name: 'Data Connectivity', sub: 'Secured, governed and predefined connectors', chips: ['Data lakes', 'Files', 'MCPs and APIs', 'Systems', 'Databases', 'Smart devices', 'Public websites', 'National DBs'] }
  ],
  deploy: [
    { icon: 'cpu', title: 'On-premises', text: 'Open-weight models on your own GPUs, inside your own walls, including air-gapped environments.' },
    { icon: 'globe', title: 'Private cloud', text: 'Azure private cloud, with language models served through Microsoft Foundry.' },
    { icon: 'swap', title: 'Hybrid', text: 'A cloud LLM works without seeing any sensitive information, while a local small LLM answers the sensitive questions under your guardrails and policies.' }
  ],

  /* Lab to Loom: where each piece of research ships on pyxon.com. */
  bridge: [
    { lab: 'Small and RAG LLMs', loom: 'PYXON-Eye', note: 'On-device RAG and Arabic reasoning inside the platform.', href: 'platform' },
    { lab: 'Semantic layer research', loom: 'PYXON-CORE', note: 'The Contextual Intelligence and Reasoning Engine.', href: 'platform' },
    { lab: 'Text-to-speech and Arabic reasoning', loom: 'PYXON Studio', note: 'Ask in Arabic or English, by voice or text.', href: 'platform' },
    { lab: 'PYXON Governance', loom: 'PYXON-Shield and Governance', note: 'Score AI systems against national policy before they go live.', href: 'shield' },
    { lab: 'Benchmarks and papers', loom: 'AI Labs on PYXON.com', note: 'The same results, in the company story.', href: 'comLabs' }
  ],

  /* People. */
  lead: { name: 'Dr. Hamza Salem', role: 'Leads PYXON AI Labs', text: 'Head of the Arabic-first research programme and corresponding author on the Labs papers.' },
  engineers: ['Almuhanad Al-Nihmy', 'Sirojiddin Komolov', 'Salah Backash', 'Abdelrhman Abo Najm', 'Yousef Misbah'],
  collaborators: [
    { name: 'Manuel Mazzara', role: 'Advisor', url: 'https://scholar.google.com/citations?user=th6g2bgAAAAJ&hl=en' },
    { name: 'Giancarlo Succi', role: 'Advisor', url: 'https://scholar.google.com/citations?user=PdMO57sAAAAJ&hl=en' },
    { name: 'Marko Pezer', role: 'Scientist', url: 'https://scholar.google.com/citations?user=i_vKUJMAAAAJ&hl=en' },
    { name: 'Nursultan Askarbekuly', role: 'Scientist', url: 'https://scholar.google.com/citations?user=niXzkP8AAAAJ&hl=en' },
    { name: 'Hadi Salloum', role: 'Collaborator', url: 'https://scholar.google.com/citations?user=cVLAxlkAAAAJ&hl=en' },
    { name: 'Radek Burget', role: 'Collaborator', url: 'https://scholar.google.com/citations?hl=en&user=4CcLR1cAAAAJ' }
  ],
  joinPaths: [
    { title: 'Join as a scientist', text: 'Propose a research question, co-author with the team and publish under your own name.', link: 'joinLabs', cta: 'Apply on pyxon.ai' },
    { title: 'Join as an engineer', text: 'Turn research into the models and products that ship in PYXON-Eye.', link: 'careers', cta: 'Careers on PYXON.com' },
    { title: 'Contribute in the open', text: 'Use the packages, open an issue, improve a benchmark. Good work gets noticed.', link: 'github', cta: 'PYXON AI on GitHub' }
  ]
};
