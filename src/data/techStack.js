/* The tools worth showing, in groups. Small helpers (linters, formatters, editors, build tools) are left out on purpose.
   `repos` says where each is used; `use` says what for, when there is no repository to name. */
export const TECH_STACK = [
  {
    name: 'Languages',
    items: [
      { name: 'Python', repos: ['Adept', 'Gold Forecast', 'Heart Disease', 'IndoLegal-LLM', 'KerjaCerdas', 'MNIST Digits', 'Movie Recommender', 'NLP Corpus', 'NeuralVoid', 'Orion', 'RADAR', 'dPickleBall'] },
      { name: 'TypeScript', repos: ['Adept', 'Orion', 'RADAR'] },
      { name: 'JavaScript', repos: ['KerjaCerdas', 'NeuralVoid', 'This portfolio'] },
      { name: 'SQL', repos: ['Adept', 'KerjaCerdas'] },
      { name: 'C', repos: ['Hotel System'] },
      { name: 'C++', repos: ['Hospital System'] },
      { name: 'HTML and CSS', repos: ['KerjaCerdas', 'Orion', 'This portfolio'] },
    ],
  },
  {
    name: 'Applications',
    items: [
      { name: 'Wireshark', repos: [], use: 'packet capture and analysis' },
      { name: 'eNSP', repos: [], use: 'building and testing networks with VLANs' },
      { name: 'Cloudera', repos: [], use: 'running a Hadoop environment' },
      { name: 'Weka', repos: [], use: 'data mining and trying out classifiers' },
      { name: 'Blender', repos: ['RADAR'] },
      { name: 'Figma', repos: [], use: 'interface design' },
    ],
  },
  {
    name: 'Web',
    items: [
      { name: 'React', repos: ['Adept', 'KerjaCerdas', 'NeuralVoid', 'Orion', 'RADAR', 'This portfolio'] },
      { name: 'Next.js', repos: ['Adept'] },
      { name: 'Tailwind CSS', repos: ['Adept', 'KerjaCerdas', 'NeuralVoid', 'Orion', 'RADAR', 'This portfolio'] },
      { name: 'three.js', repos: ['Adept', 'RADAR', 'This portfolio'] },
      { name: 'FastAPI', repos: ['Adept', 'KerjaCerdas', 'NeuralVoid', 'Orion', 'RADAR'] },
      { name: 'Node.js', repos: ['KerjaCerdas', 'Adept', 'RADAR', 'Orion', 'NeuralVoid', 'This portfolio'] },
    ],
  },
  {
    name: 'Data and AI',
    items: [
      { name: 'PostgreSQL', repos: ['Adept', 'KerjaCerdas', 'RADAR'] },
      { name: 'Supabase', repos: ['KerjaCerdas'] },
      { name: 'pgvector', repos: ['Adept', 'KerjaCerdas'] },
      { name: 'Redis', repos: ['KerjaCerdas'] },
      { name: 'pandas', repos: ['Gold Forecast', 'Movie Recommender', 'NLP Corpus', 'NeuralVoid', 'RADAR'] },
      { name: 'Apache Spark', repos: [], use: 'large-scale data analysis' },
      { name: 'Hadoop MapReduce', repos: [], use: 'batch processing of large files' },
      { name: 'Apache Pig', repos: [], use: 'cleaning and counting data on Hadoop' },
      { name: 'PyTorch', repos: ['Adept', 'Gold Forecast', 'IndoLegal-LLM', 'Movie Recommender'] },
      { name: 'TensorFlow', repos: ['Face Mask', 'MNIST Digits'] },
      { name: 'scikit-learn', repos: ['Gold Forecast', 'Movie Recommender', 'NeuralVoid'] },
      { name: 'XGBoost', repos: ['Gold Forecast', 'NeuralVoid'] },
      { name: 'LangGraph', repos: ['Orion'] },
      { name: 'LangChain', repos: ['IndoLegal-LLM', 'Orion'] },
      { name: 'Hugging Face', repos: ['Adept', 'IndoLegal-LLM', 'dPickleBall'] },
      { name: 'Gemini API', repos: ['NeuralVoid', 'Orion'] },
      { name: 'OpenAI API', repos: ['Orion'] },
      { name: 'FAISS', repos: ['IndoLegal-LLM'] },
    ],
  },
  {
    name: 'Delivery',
    items: [
      { name: 'Docker', repos: ['Adept', 'KerjaCerdas', 'RADAR'] },
      { name: 'Git and GitHub', repos: ['All repositories'] },
      { name: 'GitHub Actions', repos: ['Adept', 'KerjaCerdas', 'Orion'] },
      { name: 'Google Cloud', repos: ['KerjaCerdas'] },
      { name: 'Vercel', repos: ['NeuralVoid', 'This portfolio'] },
      { name: 'Replit', repos: ['Adept', 'KerjaCerdas'] },
      { name: 'Playwright', repos: ['Adept', 'KerjaCerdas', 'Orion'] },
    ],
  },
];
