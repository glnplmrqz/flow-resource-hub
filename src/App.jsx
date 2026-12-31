import React, { useState, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import Navbar from './components/Navbar';
import DirectoryView from './components/DirectoryView';
import CategoriesView from './components/CategoriesView';
import AboutView from './components/AboutView';
import Loader from './components/Loader';
import ScrollToUp from './components/ScrollToUp';

const CATEGORIES = [
  'All',
  'Clips (Video & Audio)',
  'Colors & Fonts',
  'Icons, UI, & Templates',
  'Learning & Practice',
  'AI Tools',
  'Background Modification',
  'Dev Utilities',
  'Flowchart',
  'Image to Text Converter',

].sort((a, b) => {
  if(a === 'All') {
    return -1;
  }else if(b === 'All') {
    return 1;
  }

  return a.localeCompare(b); // Arrange it Alphabetically except the 'All'
}); 

const RESOURCES = [
  {
    id: 'myinstants',
    name: 'myinstants',
    url: 'https://www.myinstants.com',
    domain: 'myinstants.com',
    category: 'Clips (Video & Audio)',
    description: 'Search your free audio clips.',
  },

  {
    id: 'vlipsy',
    name: 'vlipsy',
    url: 'https://vlipsy.com',
    domain: 'vlipsy.com',
    category: 'Clips (Video & Audio)',
    description: 'Search your free video clips.',
  },

  {
    id: 'Coding Game',
    name: 'Coding Game',
    url: 'https://www.codingame.com/start',
    domain: 'www.codingame.com/start',
    category: 'Learning & Practice',
    description: 'Interactive game where you solve puzzles, navigate levels, or build AI bots by writing code or snapping logic blocks together',
  },

  {
    id: 'Discover Researcher',
    name: 'Discover Researcher',
    url: 'https://discovery.researcher.life',
    domain: 'discovery.researcher.life',
    category: 'AI Tools',
    description: 'Search papers, review literature, and get answers from research—all in one place.',
  },

  {
    id: 'Scite',
    name: 'Scite',
    url: 'https://scite.ai',
    domain: 'scite.ai',
    category: 'AI Tools',
    description: 'AI-powered academic research platform that helps you find papers, check whether later studies support or contradict them, and get literature-grounded answers. You can explore it directly on the Scite AI official site',
  },

  {
    id: 'Grok',
    name: 'Grok',
    url: 'https://grok.com',
    domain: 'grok.com',
    category: 'AI Tools',
    description: 'Grok is an AI assistant built by SpaceXSI. Chat, create images, write code, and get real-time answers from the web and X.',
  },

  {
    id: 'SciSpace',
    name: 'SciSpace',
    url: 'https://scispace.com',
    domain: 'scispace.com',
    category: 'AI Tools',
    description: 'SciSpace is the AI research assistant for academics. Run systematic literature reviews on 280M+ papers, and write papers with cited sources.',
  },

  {
    id: 'IIElevenLabs',
    name: 'IIElevenLabs',
    url: 'https://elevenlabs.io',
    domain: 'elevenlabs.io',
    category: 'AI Tools',
    description: 'Powering the best enterprises, creators, and developers. From ElevenAgents for customer experience, ElevenCreative for content creation, to the leading AI voice generator.',
  },

  {
    id: 'Notion AI',
    name: 'Notion AI',
    url: 'https://app.notion.com',
    domain: 'app.notion.com',
    category: 'AI Tools',
    description: 'Built-in workspace assistant and agent layer inside Notion that searches your docs and connected apps, drafts or edits content, builds databases, and automates multi-step workflows using your workspace context',
  },
  
  {
    id: 'Google Labs',
    name: 'Google Labs',
    url: 'https://labs.google',
    domain: 'labs.google',
    category: 'AI Tools',
    description: "Google's hub for early-stage AI experiments, letting you test prototypes and share feedback before features graduate into everyday products.",
  },

  {
    id: 'coolors',
    name: 'coolors',
    url: 'https://coolors.co/',
    domain: 'coolors.co',
    category: 'Colors & Fonts',
    description: 'The super fast color palettes generator!',
  },

  {
    id: 'happycues',
    name: 'happycues',
    url: 'https://www.happyhues.co/',
    domain: 'happycues.co',
    category: 'Colors & Fonts',
    description: 'Not sure what colors to use in your designs or where to use them? Happy Hues is a color palette inspiration site that acts as a real world example as to how the colors could be used in your design projects.',
  },

  {
    id: 'imagetotext.info',
    name: 'imagetotext.info',
    url: 'https://www.imagetotext.info',
    domain: 'imagetotext.info',
    category: 'Image to Text Converter',
    description: 'Convert Image to Text',
  },

  {
    id: 'uicolors',
    name: 'uicolors',
    url: 'https://uicolors.app/generate/',
    domain: 'https://uicolors.app/generate/',
    category: 'Colors & Fonts',
    description: 'Create and visualize Tailwind colors on all sorts of components and designs',
  },

   {
    id: 'logo.dev',
    name: 'logo.dev',
    url: 'https://www.logo.dev/',
    domain: 'https://www.logo.dev/',
    category: 'Dev Utilities',
    description: 'Finding a logo',
  },

  {
    id: 'imagetotext.io',
    name: 'imagetotext.io',
    url: 'https://www.imagetotext.io',
    domain: 'imagetotext.io',
    category: 'Image to Text Converter',
    description: 'Convert Image to Text',
  },

  {
    id: 'clip-cafe',
    name: 'clip-cafe',
    url: 'https://clip.cafe',
    domain: 'clip.cafe',
    category: 'Clips (Video & Audio)',
    description: 'Search your favourite movie scene.',
  },

  {
    id: '10015-tools',
    name: '10015 Tools',
    url: 'https://10015.io/',
    domain: '10015.io',
    category: 'Dev Utilities',
    description: 'All-in-one online toolbox for text, image, CSS, coding, and color tasks.',
  },

  {
    id: 'Glassmorphism',
    name: 'Glassmorphism',
    url: 'https://hype4.academy/tools/glassmorphism-generator',
    domain: 'hype4.academy/tools/glassmorphism-generator',
    category: 'Dev Utilities',
    description: 'Glassmorphism is a design style, coined by Michal Malewicz from Hype4.Academy to connect and combine all of the uses of the “frosted glass” effect in the UI. By categorizing it and giving it a common name, it became easier to find and learn about it from resources all around the web.',
  },

  {
    id: 'google-fonts',
    name: 'Google Fonts',
    url: 'https://fonts.google.com/',
    domain: 'fonts.google.com',
    category: 'Colors & Fonts',
    description: 'Open-source library of web fonts ready to embed or download.',
  },

  {
    id: 'app-diagram',
    name: 'App Diagram',
    url: 'https://app.diagrams.net/',
    domain: 'app.diagrams.net',
    category: 'Flowchart',
    description: 'Create clean flowcharts, process maps, and diagrams online for free. Drag-and-drop shapes, collaborate in real time, and export your work in seconds.',
  },

  {
    id: 'font-awesome-v5',
    name: 'Font Awesome v5 Cheatsheet',
    url: 'https://fontawesome.com/v5/cheatsheet',
    domain: 'fontawesome.com',
    category: 'Icons, UI, & Templates',
    description: 'Searchable reference sheet of Font Awesome 5 icon names and Unicode values.',
  },

  {
    id: 'color-hunt',
    name: 'Color Hunt',
    url: 'https://colorhunt.co/',
    domain: 'colorhunt.co',
    category: 'Colors & Fonts',
    description: 'Curated, hand-picked color palettes for modern web and UI design.',
  },

  {
    id: 'colorspace-gradient',
    name: 'ColorSpace Gradient',
    url: 'https://mycolor.space/gradient',
    domain: 'mycolor.space',
    category: 'Colors & Fonts',
    description: 'Generate smooth CSS gradients from any two or three colors instantly.',
  },

  {
    id: 'uiverse',
    name: 'Uiverse',
    url: 'https://uiverse.io/',
    domain: 'uiverse.io',
    category: 'Icons, UI, & Templates',
    description: 'Community library of copy-paste CSS and Tailwind UI elements.',
  },

  {
    id: 'iconer-ionicons',
    name: 'Iconer Ionicons',
    url: 'https://iconer.app/ionicons/',
    domain: 'iconer.app',
    category: 'Icons, UI, & Templates',
    description: 'Quickly browse, customize, and copy clean Ionicons SVGs.',
  },

  {
    id: 'overapi',
    name: 'OverAPI',
    url: 'https://overapi.com/',
    domain: 'overapi.com',
    category: 'Learning & Practice',
    description: 'Compact cheat sheets covering major programming languages and frameworks.',
  },

  {
    id: 'html5-up',
    name: 'HTML5 UP',
    url: 'https://html5up.net/',
    domain: 'html5up.net',
    category: 'Icons, UI, & Templates',
    description: 'Free, responsive HTML5 and CSS3 site templates licensed under Creative Commons.',
  },

  {
    id: 'layoutit-grid',
    name: 'Layoutit Grid',
    url: 'https://grid.layoutit.com/',
    domain: 'grid.layoutit.com',
    category: 'Dev Utilities',
    description: 'Interactive visual editor for building and exporting CSS Grid layouts.',
  },

  {
    id: 'visualgo',
    name: 'VisuAlgo',
    url: 'https://visualgo.net/en',
    domain: 'visualgo.net',
    category: 'Learning & Practice',
    description: 'Step-by-step animated visualizations of data structures and algorithms.',
  },

  {
    id: 'hype4-glassmorphism',
    name: 'Hype4 Glassmorphism Generator',
    url: 'https://hype4.academy/tools/glassmorphism-generator',
    domain: 'hype4.academy',
    category: 'Dev Utilities',
    description: 'Generate frosted-glass backdrop-filter CSS with live blur and opacity preview.',
  },

  {
    id: 'devresources',
    name: 'DevResourc.es',
    url: 'https://devresourc.es/',
    domain: 'devresourc.es',
    category: 'Dev Utilities',
    description: 'Collaborative directory of free tools and resources for developers.',
  },

  {
    id: 'clippy',
    name: 'Clippy CSS Clip-Path',
    url: 'https://bennettfeely.com/clippy/',
    domain: 'bennettfeely.com',
    category: 'Dev Utilities',
    description: 'Drag-and-drop polygon editor for generating CSS clip-path shapes.',
  },

  {
    id: 'css-scan-shadow',
    name: 'CSS Scan Box Shadow',
    url: 'https://getcssscan.com/css-box-shadow-examples',
    domain: 'getcssscan.com',
    category: 'Dev Utilities',
    description: 'Gallery of 90+ ready-to-copy CSS box-shadow snippets from real sites.',
  },

  {
    id: 'react-bits',
    name: 'React Bits',
    url: 'https://reactbits.dev',
    domain: 'reactbits.dev',
    category: 'Icons, UI, & Templates',
    description: 'Animated and interactive React components ready to drop into projects.',
  },

  {
    id: 'codeimage',
    name: 'CodeImage',
    url: 'https://codeimage.dev/',
    domain: 'codeimage.dev',
    category: 'Dev Utilities',
    description: 'Create clean, shareable code snippet images with custom themes and frames.',
  },

  {
    id: 'codecombat',
    name: 'CodeCombat',
    url: 'https://codecombat.com/',
    domain: 'codecombat.com',
    category: 'Learning & Practice',
    description: 'Learn Python and JavaScript through an interactive strategy game.',
  },

  {
    id: 'codechum',
    name: 'CodeChum',
    url: 'https://codechum.com/',
    domain: 'codechum.com',
    category: 'Learning & Practice',
    description: 'Guided programming practice and automated coding exercises for students.',
  },

  {
    id: 'coddytech',
    name: 'coddytech',
    url: 'https://coddy.tech/',
    domain: 'coddy.tech',
    category: 'Learning & Practice',
    description: 'Learn to code for free',
  },

  {
    id: 'shape-divider',
    name: 'Shape Divider',
    url: 'https://www.shapedivider.app/',
    domain: 'shapedivider.app',
    category: 'Dev Utilities',
    description: 'Generate responsive SVG section dividers with customizable waves and curves.',
  },

  {
    id: 'toolify-ai',
    name: 'Toolify AI',
    url: 'https://www.toolify.ai/',
    domain: 'toolify.ai',
    category: 'AI Tools',
    description: 'Large online directory and discovery platform that catalogs over 26,000 artificial intelligence tools across hundreds of categories.',
  },

  {
    id: 'google-notebooklm',
    name: 'Google NotebookLM',
    url: 'https://notebook.google.com/',
    domain: 'notebook.google.com',
    category: 'AI Tools',
    description: 'AI-powered research and thinking partner that analyzes, summarizes, and generates study or work materials grounded strictly in your uploaded sources',
  },

  {
    id: 'site-shot',
    name: 'Site-Shot',
    url: 'https://www.site-shot.com/',
    domain: 'site-shot.com',
    category: 'Dev Utilities',
    description: 'Capture full-page website screenshots directly from a URL.',
  },

  {
    id: 'gamma',
    name: 'gamma',
    url: 'https://gamma.app',
    domain: 'gamma.app',
    category: 'AI Tools',
    description: 'Web-based software platform that uses artificial intelligence to generate presentations, documents, webpages, and other visual content. The platform allows users to create structured layouts and draft text based on prompts or uploaded material.',
  },

  {
    id: 'nextguro',
    name: 'NextGuro',
    url: 'https://app.nextguro.ph/',
    domain: 'app.nextguro.ph',
    category: 'Learning & Practice',
    description: 'AI teaching studio built specifically for Filipino educators to automate DepEd-aligned lesson planning, assessments, and classroom paperwork. Unlike general-purpose chatbots that require heavy prompt engineering and manual reformatting, it structures outputs directly around Philippine curriculum standards and classroom workflows.',
  },

  {
    id: 'freeCodeCamp',
    name: 'freeCodeCamp',
    url: 'https://freecodecamp.org',
    domain: 'freecodecamp.org/',
    category: 'Learning & Practice',
    description: 'Free, nonprofit online learning platform that teaches coding and software development through interactive lessons and hands-on projects. Learners build real-world applications in web development, Python, databases, and C# to earn free verified certifications at their own pace.',
  },

  {
    id: 'w3schools',
    name: 'w3schools',
    url: 'https://www.w3schools.com/',
    domain: 'www.w3schools.com',
    category: 'Learning & Practice',
    description: 'Freemium online learning platform and reference library for web development and computer programming. Launched in 1998, it is widely used by beginners and developers for bite-sized tutorials, quick syntax lookups, and hands-on coding practice across languages like HTML, CSS, JavaScript, Python, SQL, C#, and PHP.',
  },

  {
    id: 'netacad',
    name: 'Cisco Netacad',
    url: 'https://www.netacad.com/',
    domain: 'netacad.com',
    category: 'Learning & Practice',
    description: "Cisco's global IT skills and career-building program, available both through self-paced online courses and instructor-led classes at partner schools and universities.",
  },

  {
    id: 'hackerrank',
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/',
    domain: 'hackerrank.com',
    category: 'Learning & Practice',
    description: 'Dual-sided technical skill platform used by developers to practice programming and by companies to screen job candidates',
  },

  {
    id: 'roadmap',
    name: 'roadmap',
    url: 'https://roadmap.sh/',
    domain: 'roadmap.sh',
    category: 'Learning & Practice',
    description: 'Skill up with community created roadmaps, guides, and courses.',
  },

  {
    id: 'css-grid-generator',
    name: 'CSS Grid Generator',
    url: 'https://cssgridgenerator.io/',
    domain: 'cssgridgenerator.io',
    category: 'Dev Utilities',
    description: 'Define rows, columns, and gaps visually to export clean CSS Grid code.',
  },

  {
    id: 'lovable.dev',
    name: 'lovable.dev',
    url: 'https://lovable.dev/',
    domain: 'lovable.dev',
    category: 'Dev Utilities',
    description: "AI software creation platform that builds web apps, native iPhone/Android apps, and related assets (like presentations, images, and videos) from natural language prompts, complete with hosting, backend setup, and editable code.",
  },

  {
    id: '21st.dev',
    name: '21st.dev',
    url: 'https://21st.dev',
    domain: '21st.dev',
    category: 'Dev Utilities',
    description: "The Inspiration layer for AI Agents.",
  },

  {
    id: 'reactsbits',
    name: 'reactbits',
    url: 'https://reactbits.dev',
    domain: 'reactbits.dev',
    category: 'Dev Utilities',
    description: "Animated React components for memorable websites.",
  },

  {
    id: 'realfavicongenerator',
    name: 'RealFaviconGenerator',
    url: 'https://realfavicongenerator.net/',
    domain: 'realfavicongenerator.net',
    category: 'Icons, UI, & Templates',
    description: 'Generate cross-platform favicons and manifest icons for every device.',
  },

  {
    id: 'animista',
    name: 'Animista',
    url: 'https://animista.net/',
    domain: 'animista.net',
    category: 'Dev Utilities',
    description: 'On-demand library of customizable CSS keyframe animations.',
  },

  {
    id: 'HTMLrev',
    name: 'HTMLrev',
    url: 'https://htmlrev.com/',
    domain: 'htmlrev.com',
    category: 'Dev Utilities',
    description: 'Free HTML CSS templates & themes.',
  },

  {
    id: 'webcode-og',
    name: 'WebCode Open Graph Generator',
    url: 'https://webcode.tools/open-graph-generator/website/',
    domain: 'webcode.tools',
    category: 'Dev Utilities',
    description: 'Build valid Open Graph meta tags for clean social media link previews.',
  },

  {
    id: 'consensus',
    name: 'Consensus',
    url: 'https://consensus.app/',
    domain: 'consensus.app',
    category: 'AI Tools',
    description: 'AI-powered search engine built for academic research that finds, summarizes, and synthesizes peer-reviewed scientific literature.',
  },

  {
    id: 'chatGPT',
    name: 'ChatGPT',
    url: 'https://chat.openai.com/',
    domain: 'chat.openai.com',
    category: 'AI Tools',
    description: "OpenAI's conversational AI assistant and workspace—available on web, desktop, mobile, and via API—built for writing, coding, live web search, data analysis, image generation, and multi-step agentic work. Originally launched in November 2022, it now pairs frontier GPT models with coding agents, proactive assistants, and interactive outputs.",
  },

  {
    id: 'DeepSeek',
    name: 'DeepSeek',
    url: 'https://chat.deepseek.com/',
    domain: 'chat.deepseek.com',
    category: 'AI Tools',
    description: "Chinese artificial intelligence company and free AI assistant known for high-efficiency reasoning, coding, and open-weight models.",
  },

  {
    id: 'Dola AI',
    name: 'Dola AI',
    url: 'https://www.dola.com/chat/',
    domain: 'dola.com',
    category: 'AI Tools',
    description: "ByteDance-linked, all-in-one AI assistant (formerly known as Cici) for everyday chat, writing, translation, research, voice input, and AI image or video creation.",
  },

  {
    id: 'Meta AI',
    name: 'Meta AI',
    url: 'https://meta.ai/',
    domain: 'meta.ai',
    category: 'AI Tools',
    description: "Meta’s free built-in AI assistant available on the web and integrated directly into Facebook, Messenger, Instagram, WhatsApp, Threads, and Ray-Ban Meta glasses.",
  },

  {
    id: 'claude',
    name: 'Claude',
    url: 'https://claude.ai/',
    domain: 'claude.ai',
    category: 'AI Tools',
    description: "Anthropic's conversational assistant built for writing, coding, analyzing long documents, and running multi-step workflows. It features dedicated workspaces called Projects, live side-by-side previews known as Artifacts, and specialized tools like Claude Code for software development across web, desktop, and mobile apps.",
  },

  {
    id: 'gemini',
    name: 'Google Gemini',
    url: 'https://gemini.google.com/app',
    domain: 'gemini.google.com/app',
    category: 'AI Tools',
    description: 'Google’s multimodal AI assistant and family of foundation models built to understand and generate text, code, images, audio, and video. Rather than existing solely as a standalone chatbot, Gemini serves as the core AI layer across Google Search, Android, Google Workspace, and developer platforms.',
  },

  {
    id: 'transitions.dev',
    name: 'transitions.dev',
    url: 'https://transitions.dev/library.html',
    domain: 'transitions.dev/library.html',
    category: 'Dev Utilities',
    description: 'AI agents for motion and UI craft, a component builder, a library of 66 crafted transitions, and a skill that fits your workflow.',
  },

  {
    id: 'perplexity',
    name: 'Perplexity',
    url: 'https://www.perplexity.ai/',
    domain: 'perplexity.ai',
    category: 'AI Tools',
    description: 'AI-powered answer engine and research assistant that searches the live web to deliver direct, conversational answers backed by numbered source citations',
  },

  {
    id: 'google-stitch',
    name: 'Google Stitch',
    url: 'https://stitch.google.com/',
    domain: 'stitch.google.com',
    category: 'AI Tools',
    description: 'AI-powered UI/UX design tool that turns rough ideas into structured mobile and web interfaces.',
  },

  {
    id: 'google-studio',
    name: 'Google Studio',
    url: 'https://aistudio.google.com/',
    domain: 'aistudio.google.com',
    category: 'AI Tools',
    description: "Google's browser-based development environment for building with Gemini models and turning prompts or designs into functional applications.",
  },

   {
    id: 'Removal AI',
    name: 'Removal AI',
    url: 'https://removal.ai/',
    domain: 'removal.ai',
    category: 'Background Modification',
    description: "Remove background from image instantly, fully automated and FREE.",
  },

   {
    id: 'Watermark Removal',
    name: 'Watermark Removal',
    url: 'https://www.watermarkremover.io/',
    domain: 'watermarkremover.io',
    category: "Background Modification",
    description: "Remove watermarks in seconds using an AI watermark remover while preserving the image quality to elevate your visuals."
  },

].sort((a, b) => a.name.localeCompare(b.name)); // Arrange Alphabetically

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Loading
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [])

  // Inject Bootstrap 5 CDN + Google Fonts once
  useEffect(() => {
    if (!document.getElementById('fh-bootstrap-css')) {
      const bs = document.createElement('link');
      bs.id = 'fh-bootstrap-css';
      bs.rel = 'stylesheet';
      bs.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
      document.head.appendChild(bs);
    }
  }, []);

  // Keyboard shortcut: "/" to focus search in Directory
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        navigate('/');
        requestAnimationFrame(() => {
          searchInputRef.current?.focus();
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  if(loading) {
    return <Loader/>
  }

  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="container py-4 py-md-5 flex-grow-1">
          <Routes>
            
            <Route
              path="/"
              element={
                <DirectoryView
                  resources={RESOURCES}
                  categories={CATEGORIES}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  searchInputRef={searchInputRef}
                />
              }
            />

            <Route
              path="/categories"
              element={
                <CategoriesView
                  resources={RESOURCES}
                  categories={CATEGORIES}
                />
              }
            />

            <Route
              path="/about"
              element={
                <AboutView
                  totalCount={RESOURCES.length}
                  categoryCount={CATEGORIES.length - 1}
                />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          {location.pathname !== '/about' && <ScrollToUp/>}
        </main>

        <footer
          className="fh-footer border-top py-4 mt-auto"
        >
          <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-center gap-2">
            <span className="small fh-muted">
              Developed by Glen Paul Marquez
            </span>
          </div>
        </footer>
      </div>
    </>
  );
}