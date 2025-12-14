# Parse.bot Strategic Capabilities Integration Spec
## Updated with Vercel, AI-SDK, Earth Tone UI/UX Design

---

## Platform Technology Updates

### Deployment & AI Stack
- **Hosting**: Vercel (Edge Functions, Serverless)
- **AI Integration**: Vercel AI SDK for streaming responses, chat UI
- **Backend**: FastAPI on Vercel Serverless or separate service
- **Local AI**: Ollama for self-hosted, OpenAI/Anthropic via AI SDK for cloud

### Updated Frontend Dependencies
```json
{
  "dependencies": {
    "ai": "^3.0.0",                    // Vercel AI SDK
    "@ai-sdk/openai": "^0.0.40",       // OpenAI provider
    "@ai-sdk/anthropic": "^0.0.30",    // Claude provider
    "next": "14.0.3",
    "react": "18.2.0",
    "@mui/material": "5.14.18",
    "framer-motion": "^10.16.0",       // Animations
    "lucide-react": "^0.294.0",        // Modern icons
    "react-hot-toast": "2.4.1",
    "recharts": "2.8.0",
    "@radix-ui/react-*": "latest"      // Headless UI primitives
  }
}
```

---

## UI/UX Design System

### Earth Tone Color Palette

```css
:root {
  /* Primary Earth Tones */
  --forest-900: #1B4332;      /* Deep forest - primary actions */
  --forest-700: #2D6A4F;      /* Forest green - buttons, links */
  --forest-500: #40916C;      /* Sage green - accents */
  --forest-300: #74C69D;      /* Light sage - highlights */
  --forest-100: #D8F3DC;      /* Mint cream - subtle backgrounds */

  /* Warm Neutrals */
  --earth-900: #3D2817;       /* Rich brown - headings */
  --earth-700: #5C4033;       /* Walnut - secondary text */
  --earth-500: #8B7355;       /* Tan - borders */
  --earth-300: #C4A77D;       /* Sand - accents */
  --earth-100: #F5E6D3;       /* Cream - backgrounds */

  /* Canvas Colors */
  --canvas-white: #FFFEF7;    /* Warm white - main bg */
  --canvas-cream: #FDF6E3;    /* Light cream - cards */
  --canvas-linen: #FAF0E6;    /* Linen - sections */
  --canvas-beige: #F5F5DC;    /* Beige - hover states */

  /* Accent & Feedback */
  --terracotta: #E07A5F;      /* Terracotta - warnings */
  --golden: #D4A373;          /* Golden oak - highlights */
  --moss: #606C38;            /* Moss - success states */
  --clay: #BC6C25;            /* Clay - alerts */

  /* Shadows & Depth */
  --shadow-soft: 0 4px 20px rgba(61, 40, 23, 0.08);
  --shadow-medium: 0 8px 30px rgba(61, 40, 23, 0.12);
  --shadow-glow: 0 0 40px rgba(45, 106, 79, 0.15);
}
```

### Typography System

```css
/* Font Stack */
--font-display: 'Playfair Display', Georgia, serif;    /* Headings */
--font-body: 'Inter', -apple-system, sans-serif;       /* Body text */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace; /* Code */

/* Type Scale */
--text-xs: 0.75rem;     /* 12px - labels */
--text-sm: 0.875rem;    /* 14px - small text */
--text-base: 1rem;      /* 16px - body */
--text-lg: 1.125rem;    /* 18px - lead text */
--text-xl: 1.25rem;     /* 20px - subheadings */
--text-2xl: 1.5rem;     /* 24px - section titles */
--text-3xl: 2rem;       /* 32px - page titles */
--text-4xl: 2.5rem;     /* 40px - hero text */
--text-5xl: 3.5rem;     /* 56px - display */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Example Usage */
h1 {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--earth-900);
  letter-spacing: -0.02em;
}

body {
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--earth-700);
  line-height: 1.6;
}

code {
  font-family: var(--font-mono);
  background: var(--forest-100);
  color: var(--forest-900);
  padding: 0.2em 0.4em;
  border-radius: 4px;
}
```

### Modern Design Trends Implementation

#### 1. Glassmorphism Cards
```tsx
// Frosted glass effect for main cards
const GlassCard = styled('div')({
  background: 'rgba(255, 254, 247, 0.7)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(139, 115, 85, 0.2)',
  borderRadius: '24px',
  boxShadow: 'var(--shadow-soft)',
});
```

#### 2. Organic Shapes & Blobs
```tsx
// Animated background blobs
<motion.div
  className="blob"
  animate={{
    scale: [1, 1.1, 1],
    rotate: [0, 90, 0],
  }}
  transition={{ duration: 20, repeat: Infinity }}
  style={{
    background: 'linear-gradient(135deg, var(--forest-300) 0%, var(--golden) 100%)',
    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
    filter: 'blur(60px)',
    opacity: 0.3,
  }}
/>
```

#### 3. Micro-Interactions & Animations
```tsx
// Button hover with spring physics
<motion.button
  whileHover={{ scale: 1.02, y: -2 }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: 'spring', stiffness: 400 }}
  className="btn-primary"
>
  Generate Scraper
</motion.button>

// Smooth page transitions
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

#### 4. Gradient Mesh Backgrounds
```css
.hero-gradient {
  background: 
    radial-gradient(at 20% 30%, var(--forest-100) 0%, transparent 50%),
    radial-gradient(at 80% 70%, var(--earth-100) 0%, transparent 50%),
    radial-gradient(at 50% 50%, var(--canvas-cream) 0%, transparent 80%),
    var(--canvas-white);
}
```

#### 5. Neumorphism Elements (Subtle)
```css
.input-field {
  background: var(--canvas-cream);
  border: none;
  border-radius: 12px;
  box-shadow: 
    inset 2px 2px 5px rgba(61, 40, 23, 0.05),
    inset -2px -2px 5px rgba(255, 255, 255, 0.8);
}

.input-field:focus {
  box-shadow: 
    inset 2px 2px 5px rgba(61, 40, 23, 0.08),
    0 0 0 3px var(--forest-300);
}
```

#### 6. Bento Grid Layouts
```tsx
// Modern bento box dashboard
<div className="bento-grid">
  <div className="bento-item bento-large">  {/* Main scraper view */}
  <div className="bento-item bento-tall">   {/* Chat sidebar */}
  <div className="bento-item bento-wide">   {/* Analytics */}
  <div className="bento-item">              {/* Quick actions */}
</div>

.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 200px;
  gap: 16px;
}
```

---

## Key UI Components Design

### 1. Scraper Builder Hero Section
```
┌─────────────────────────────────────────────────────────────┐
│  ░░░░░░░░░░░░░  Animated blob background  ░░░░░░░░░░░░░░░  │
│                                                             │
│     ┌─────────────────────────────────────────────┐        │
│     │  🌿                                         │        │
│     │  Turn Any Website                           │        │
│     │  Into Structured Data                       │        │
│     │                                             │        │
│     │  ┌─────────────────────────────────────┐   │        │
│     │  │ https://example.com/products    🔗  │   │        │
│     │  └─────────────────────────────────────┘   │        │
│     │                                             │        │
│     │  ┌─────────────────────────────────────┐   │        │
│     │  │ Extract all product names,          │   │        │
│     │  │ prices, and customer ratings...     │   │        │
│     │  │                                     │   │        │
│     │  └─────────────────────────────────────┘   │        │
│     │                                             │        │
│     │  ┌──────────────────────┐                  │        │
│     │  │  🌱 Generate Scraper │  ← Green button  │        │
│     │  └──────────────────────┘                  │        │
│     │                                             │        │
│     │  Glassmorphism card                        │        │
│     └─────────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### 2. AI Chat Interface with Streaming
```tsx
// Using Vercel AI SDK for streaming chat
'use client';
import { useChat } from 'ai/react';
import { motion, AnimatePresence } from 'framer-motion';

export function ScraperChat({ scraperId }) {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat/scraper',
    body: { scraperId },
  });

  return (
    <div className="chat-container glass-card">
      <div className="chat-header">
        <span className="status-dot active" />
        <h3>Scraper Assistant</h3>
      </div>
      
      <div className="messages">
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`message ${m.role}`}
            >
              {m.role === 'assistant' && (
                <div className="avatar">
                  <LeafIcon className="text-forest-500" />
                </div>
              )}
              <div className="content">
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && <TypingIndicator />}
      </div>
      
      <form onSubmit={handleSubmit} className="chat-input">
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Describe what you want to extract..."
          className="input-field"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="send-btn"
        >
          <SendIcon />
        </motion.button>
      </form>
    </div>
  );
}
```

### 3. Live Preview with Visual Feedback
```tsx
// Real-time scraping preview
export function LivePreview({ data, isLoading }) {
  return (
    <motion.div 
      className="preview-card glass-card"
      layout
    >
      <div className="preview-header">
        <h4>Live Preview</h4>
        {isLoading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <RefreshIcon className="text-forest-500" />
          </motion.div>
        )}
      </div>
      
      <div className="preview-content">
        <AnimatePresence mode="wait">
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.1 }}
              className="preview-item"
            >
              <pre className="code-preview">
                {JSON.stringify(item, null, 2)}
              </pre>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="preview-footer">
        <span className="badge success">
          {data.length} items extracted
        </span>
      </div>
    </motion.div>
  );
}
```

### 4. Dashboard Bento Grid
```tsx
export function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="bento-grid">
        {/* Main scraper creation card */}
        <motion.div 
          className="bento-item bento-large glass-card"
          whileHover={{ boxShadow: 'var(--shadow-glow)' }}
        >
          <QuickCreate />
        </motion.div>
        
        {/* Recent scrapers */}
        <div className="bento-item bento-tall">
          <RecentScrapers />
        </div>
        
        {/* Analytics overview */}
        <div className="bento-item bento-wide">
          <AnalyticsChart />
        </div>
        
        {/* Quick stats */}
        <div className="bento-item">
          <StatCard 
            label="API Calls" 
            value="12,847" 
            trend="+12%"
            icon={<ActivityIcon />}
          />
        </div>
        
        <div className="bento-item">
          <StatCard 
            label="Success Rate" 
            value="98.2%" 
            icon={<CheckCircleIcon />}
          />
        </div>
      </div>
    </div>
  );
}
```

### 5. Scraper Card Component
```tsx
export function ScraperCard({ scraper }) {
  return (
    <motion.div
      className="scraper-card glass-card"
      whileHover={{ y: -4, boxShadow: 'var(--shadow-medium)' }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="card-header">
        <div className="scraper-icon">
          {scraper.strategy === 'playwright' && <BrowserIcon />}
          {scraper.strategy === 'requests' && <ZapIcon />}
          {scraper.strategy === 'ai-agent' && <BrainIcon />}
        </div>
        <div>
          <h4>{scraper.name}</h4>
          <span className="text-sm text-earth-500">{scraper.url}</span>
        </div>
      </div>
      
      <div className="card-stats">
        <div className="stat">
          <span className="stat-value">{scraper.runs}</span>
          <span className="stat-label">Runs</span>
        </div>
        <div className="stat">
          <span className="stat-value">{scraper.successRate}%</span>
          <span className="stat-label">Success</span>
        </div>
      </div>
      
      <div className="card-actions">
        <Button variant="ghost" size="sm">
          <PlayIcon /> Run
        </Button>
        <Button variant="ghost" size="sm">
          <CodeIcon /> API
        </Button>
        <Button variant="ghost" size="sm">
          <EditIcon /> Edit
        </Button>
      </div>
      
      {scraper.scheduled && (
        <div className="schedule-badge">
          <ClockIcon />
          <span>{scraper.schedule}</span>
        </div>
      )}
    </motion.div>
  );
}
```

---

## Vercel AI SDK Integration

### API Routes for Chat
```typescript
// app/api/chat/scraper/route.ts
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { ollama } from '@ai-sdk/ollama'; // For local AI

export async function POST(req: Request) {
  const { messages, scraperId } = await req.json();
  
  // Get scraper context
  const scraper = await getScraperContext(scraperId);
  
  const systemPrompt = `You are an expert web scraping assistant. 
    Current scraper context: ${JSON.stringify(scraper)}
    Help the user refine their scraper by suggesting selector improvements,
    performance optimizations, and handling edge cases.
    Always explain your reasoning and show code changes.`;

  const result = await streamText({
    model: openai('gpt-4-turbo'), // or ollama('llama3:8b') for local
    system: systemPrompt,
    messages,
  });

  return result.toDataStreamResponse();
}
```

### Scraper Generation with AI SDK
```typescript
// app/api/generate-scraper/route.ts
import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

const ScraperConfigSchema = z.object({
  strategy: z.enum(['playwright', 'requests', 'scrapy', 'ai-agent']),
  selectors: z.record(z.string()),
  pagination: z.object({
    type: z.enum(['none', 'next-button', 'infinite-scroll', 'url-param']),
    selector: z.string().optional(),
  }),
  variables: z.record(z.object({
    type: z.enum(['string', 'number', 'boolean']),
    required: z.boolean(),
    default: z.any().optional(),
  })),
});

export async function POST(req: Request) {
  const { url, goal, htmlSample } = await req.json();

  const result = await generateObject({
    model: openai('gpt-4-turbo'),
    schema: ScraperConfigSchema,
    prompt: `Analyze this website and generate a scraper configuration.
      URL: ${url}
      User Goal: ${goal}
      HTML Sample: ${htmlSample}
      
      Generate optimal selectors and recommend the best scraping strategy.`,
  });

  return Response.json(result.object);
}
```

---

## Droid Agent Integration

### Leveraging Droid for Implementation Tasks

**Phase 1 Tasks for Droid Agents**:

```markdown
## Task 1: UI Component Library
Droid: fullstack-coordinator

Create the complete UI component library with earth tone design system:
- Button variants (primary, secondary, ghost, danger)
- Input fields with neumorphism
- Glass cards with proper backdrop-filter
- Animated badges and status indicators
- Loading skeletons
- Toast notifications

Use: Material UI as base, Framer Motion for animations
Colors: Earth tone palette defined above
```

```markdown
## Task 2: AI Chat Interface
Droid: api-development

Implement the AI chat interface using Vercel AI SDK:
- Streaming responses with useChat hook
- Message history persistence
- Code block rendering with syntax highlighting
- Scraper modification suggestions
- Real-time preview updates

Integration: Connect to both OpenAI (cloud) and Ollama (local)
```

```markdown
## Task 3: Scraper Generation Pipeline
Droid: fullstack-coordinator

Build the NL to scraper generation pipeline:
- Website analyzer service
- Strategy recommendation engine
- Selector generation with AI
- Code validation and testing
- Instant API deployment

Backend: FastAPI services
AI: Vercel AI SDK generateObject for structured output
```

```markdown
## Task 4: Dashboard & Analytics
Droid: frontend-ui-integration

Create the bento grid dashboard with:
- Quick scraper creation widget
- Recent scrapers list with cards
- Analytics charts (Recharts)
- Real-time stats with WebSocket
- Responsive layout

Design: Glassmorphism cards, micro-interactions, organic shapes
```

```markdown
## Task 5: Performance Optimization
Droid: performance-optimizer

Optimize the platform for:
- Vercel Edge Function deployment
- Image optimization with next/image
- Code splitting and lazy loading
- API route caching strategies
- Real-time updates efficiency
```

---

## File Structure Update

```
src/
├── app/                          # Next.js App Router
│   ├── (marketing)/
│   │   └── page.tsx              # Landing page
│   ├── (dashboard)/
│   │   ├── layout.tsx            # Dashboard layout
│   │   ├── page.tsx              # Main dashboard
│   │   ├── scrapers/
│   │   │   ├── page.tsx          # Scraper list
│   │   │   ├── new/page.tsx      # Create scraper
│   │   │   └── [id]/page.tsx     # Scraper detail
│   │   └── analytics/page.tsx    # Analytics
│   └── api/
│       ├── chat/
│       │   └── scraper/route.ts  # AI chat endpoint
│       ├── scrapers/
│       │   ├── generate/route.ts # Generate scraper
│       │   └── [id]/
│       │       ├── run/route.ts  # Run scraper
│       │       └── route.ts      # CRUD
│       └── webhooks/route.ts     # Webhook handler
├── components/
│   ├── ui/                       # Base components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── GlassCard.tsx
│   │   └── Badge.tsx
│   ├── chat/
│   │   ├── ChatInterface.tsx
│   │   ├── MessageList.tsx
│   │   └── TypingIndicator.tsx
│   ├── dashboard/
│   │   ├── BentoGrid.tsx
│   │   ├── ScraperCard.tsx
│   │   ├── QuickCreate.tsx
│   │   └── StatsCard.tsx
│   ├── preview/
│   │   ├── LivePreview.tsx
│   │   └── CodePreview.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── AnimatedBackground.tsx
├── lib/
│   ├── ai/
│   │   ├── prompts.ts            # System prompts
│   │   └── schema.ts             # Zod schemas
│   ├── scraper/
│   │   ├── analyzer.ts
│   │   ├── generator.ts
│   │   └── validator.ts
│   └── utils/
│       ├── cn.ts                 # Class name utility
│       └── api.ts                # API helpers
├── styles/
│   ├── globals.css               # Design tokens
│   ├── typography.css            # Font styles
│   └── animations.css            # Keyframes
└── hooks/
    ├── useScraperChat.ts
    ├── useWebSocket.ts
    └── useScraperRun.ts
```

---

## Implementation Phases (Updated)

### Phase 1: Design System & Core UI (Week 1)
**Droid**: fullstack-coordinator

- Set up design tokens (colors, typography, spacing)
- Create base UI component library
- Implement glassmorphism cards
- Add Framer Motion animations
- Build animated background blobs
- Create responsive bento grid

### Phase 2: AI Chat with Vercel AI SDK (Week 2)
**Droid**: api-development

- Integrate Vercel AI SDK
- Build streaming chat interface
- Implement message persistence
- Add code syntax highlighting
- Create typing indicators
- Connect to Ollama (local) and OpenAI (cloud)

### Phase 3: Scraper Generation Pipeline (Week 3-4)
**Droid**: fullstack-coordinator

- Build website analyzer
- Implement strategy selector
- Create AI-powered selector generation
- Add scraper validation and testing
- Deploy instant API endpoints
- Implement variable substitution

### Phase 4: Dashboard & Analytics (Week 5)
**Droid**: frontend-ui-integration

- Build bento grid dashboard
- Create scraper cards with animations
- Implement real-time stats
- Add analytics charts
- Build quick-create widget
- Add schedule management

### Phase 5: Self-Healing & Advanced Features (Week 6-7)
**Droid**: performance-optimizer + api-development

- Implement failure detection
- Build selector regeneration
- Add confidence scoring
- Create notification system
- Optimize for Vercel Edge
- Performance testing and tuning

### Phase 6: Polish & Launch (Week 8)
**All Droids**

- Final UI/UX polish
- Accessibility audit
- Performance optimization
- Documentation
- Demo video creation
- Launch preparation

---

## Visual Design Examples

### Landing Page Hero
- Large serif headline "Turn Any Website Into Structured Data"
- Animated gradient mesh background with earth tones
- Floating glassmorphism input card
- Organic blob shapes in forest green and golden
- Micro-interaction on CTA button with leaf icon

### Dashboard
- Warm cream background (#FFFEF7)
- Bento grid with varying card sizes
- Subtle shadows and glass effects
- Green accent for active states
- Chart colors: forest-500, golden, terracotta

### Chat Interface
- Split view: chat left, preview right
- Messages with avatar (leaf icon for AI)
- Code blocks with moss green background
- Streaming text animation
- Send button with spring animation

### Scraper Cards
- Glass effect with warm white background
- Strategy icon (browser/lightning/brain)
- Green success badges
- Hover lift effect with glow shadow
- Schedule indicator with clock icon

---

## Success Metrics

### UX Goals
- Time to first scraper: < 90 seconds
- Chat response latency: < 500ms (streaming)
- Page load (LCP): < 2.5s
- First Input Delay: < 100ms
- Cumulative Layout Shift: < 0.1

### Visual Goals
- Consistent earth tone palette throughout
- Smooth 60fps animations
- Accessible color contrast (WCAG AA)
- Responsive on all devices
- Delightful micro-interactions

### Platform Goals
- 70%+ first-run success rate
- 60%+ self-healing success
- 99.9% API uptime
- < 5 chat exchanges to perfection

---

## Next Steps

1. **Approve spec and exit spec mode**
2. **Phase 1**: Set up design system with Droid fullstack-coordinator
3. **Phase 2**: Implement AI chat with Vercel AI SDK
4. **Iterate**: Test with real websites, refine UX
5. **Launch**: Deploy to Vercel, create demo

Ready to begin implementation with Droid agents!