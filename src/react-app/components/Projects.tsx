import { useState } from "react";
import { ExternalLink, Github, Star, GitFork, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "GhostWriter",
    description: "Ghost Writer is an AI-powered writing assistant that analyzes your narrative and suggests three possible future story directions using Google’s Gemini AI.",
    image: "ghostwriter.png",
    tags: ["Spring-boot", "API keys","HTML", "CSS", "JavaScript"],
    github: "https://github.com/chatrapathi4/GhostWriter",
    live: "https://ghostwriter-114t.onrender.com",
    stars: 847,
    forks: 124,
    featured: true,
  },
  {
    id: 2,
    title: "AI-Trust-Risk-Analyzer",
    description: "A Chrome extension that evaluates website trustworthiness using AI-driven feature analysis and explainable risk scoring.",
    image: "extension1.png",
    tags: ["HTML", "CSS", "JavaScript", "Chrome Extension", "AI", "Explainable AI"],
    github: "https://github.com/chatrapathi4/AI-Trust-Risk-Analyzer",
    live: "mpdkjaljkmekipgngflokgdibimhbjcl",
    stars: 1243,
    forks: 289,
    featured: true,
  },
  {
    id: 3,
    title: "CollabBoard",
    description: "CollabBoard is a React-based collaborative web app that enables users to interact, share ideas, and work together seamlessly in real time.",
    image: "collabboard.png",
    tags: ["React", "Node.js", "WebSocket", "HTML", "CSS"],
    github: "https://github.com/chatrapathi4/Reactproject",
    live: "https://reactproject-hl5c.onrender.com",
    stars: 562,
    forks: 87,
    featured: true,
  },
  {
    id: 4,
    title: "Colorify",
    description: "Discover, create, and perfect color combinations for your projects with our comprehensive suite of color tools powered by advanced algorithms and AI insights.",
    image: "colorify.png",
    tags: ["React.js", "HTML", "CSS", "Tailwind CSS", "AI"],
    github: "https://github.com/chatrapathi4/Colorify_oops",
    live: "https://colorify-oops.onrender.com",
    stars: 423,
    forks: 56,
    featured: false,
  },
  {
    id: 5,
    title: "CloudBoard",
    description: "Collaborative whiteboard platform with infinite canvas, real-time sync, and AI-powered diagram generation.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop",
    tags: ["TypeScript", "Canvas API", "WebRTC", "Node.js"],
    github: "https://github.com",
    live: "https://example.com",
    stars: 318,
    forks: 42,
    featured: false,
  },
  {
    id: 6,
    title: "MetricsPulse",
    description: "Open-source application monitoring and observability platform with custom dashboards and intelligent alerting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["Go", "React", "ClickHouse", "Grafana", "Docker"],
    github: "https://github.com",
    stars: 891,
    forks: 156,
    featured: false,
  },
];

type Filter = "all" | "featured";

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredProjects = filter === "featured" 
    ? projects.filter(p => p.featured) 
    : projects;

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">Portfolio</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            A selection of projects that showcase my expertise in full-stack development, 
            AI integration, and building products that scale.
          </p>

          {/* Filter Tabs */}
          <div className="inline-flex gap-2 p-1 bg-secondary/50 rounded-xl border border-border">
            <button
              onClick={() => setFilter("all")}
              className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                filter === "all"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setFilter("featured")}
              className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                filter === "featured"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Featured
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden transition-all duration-500 hover:border-primary/30 hover:-translate-y-1"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-semibold rounded-full backdrop-blur-sm">
                  Featured
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                
                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-primary/80 flex items-center justify-center gap-4 transition-all duration-300 ${
                  hoveredId === project.id ? "opacity-100" : "opacity-0"
                }`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background/90 rounded-full text-foreground hover:bg-background transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={20} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-background/90 rounded-full text-foreground hover:bg-background transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs font-medium text-muted-foreground">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-500" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork size={14} />
                    <span>{project.forks}</span>
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 glow" />
            </article>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/chatrapathi4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
          >
            View all projects on GitHub
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
