import { useState } from "react";
import { 
  Layers, 
  Server, 
  Brain, 
  Wrench
} from "lucide-react";

const categories = [
  {
    id: "frontend",
    name: "Frontend",
    icon: Layers,
    color: "from-cyan-500 to-blue-500",
    skills: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Vue.js", level: 75 },
      { name: "HTML/CSS", level: 95 },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: Server,
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Python", level: 88 },
      { name: "Express.js", level: 90 },
      { name: "FastAPI", level: 85 },
      { name: "GraphQL", level: 80 },
      { name: "REST APIs", level: 95 },
    ],
  },
  {
    id: "ai",
    name: "AI & ML",
    icon: Brain,
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 82 },
      { name: "LangChain", level: 88 },
      { name: "OpenAI APIs", level: 90 },
      { name: "Hugging Face", level: 80 },
      { name: "Computer Vision", level: 75 },
    ],
  },
  {
    id: "tools",
    name: "Tools & DevOps",
    icon: Wrench,
    color: "from-orange-500 to-amber-500",
    skills: [
      { name: "Git", level: 95 },
      { name: "Docker", level: 85 },
      { name: "AWS", level: 80 },
      { name: "Linux", level: 88 },
      { name: "CI/CD", level: 82 },
      { name: "Kubernetes", level: 70 },
    ],
  },
];

const techLogos = [
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Python", icon: "🐍" },
  { name: "TypeScript", icon: "📘" },
  { name: "TensorFlow", icon: "🧠" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
  { name: "MongoDB", icon: "🍃" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const activeData = categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">What I work with</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit spanning frontend, backend, AI/ML, and DevOps — 
            everything needed to build production-ready intelligent applications.
          </p>
        </div>

        {/* Tech Marquee */}
        <div className="relative mb-16 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          
          <div className="flex gap-8 animate-marquee">
            {[...techLogos, ...techLogos].map((tech, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-6 py-3 bg-secondary/50 border border-border rounded-full whitespace-nowrap"
              >
                <span className="text-2xl">{tech.icon}</span>
                <span className="text-sm font-medium text-foreground">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg glow-sm"
                  : "bg-secondary border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              <category.icon size={18} />
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Display */}
        <div className="grid md:grid-cols-2 gap-6">
          {activeData.skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative p-5 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-foreground">{skill.name}</span>
                <span className="text-sm text-primary font-medium">{skill.level}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${activeData.color} transition-all duration-700 ease-out`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{
                  backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Also experienced with</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "PostgreSQL", "Redis", "Firebase", "Supabase", "Prisma", 
              "Jest", "Cypress", "Figma", "Vercel", "GitHub Actions",
              "Stripe", "WebSockets", "Three.js", "Framer Motion"
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm font-medium bg-secondary/50 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
