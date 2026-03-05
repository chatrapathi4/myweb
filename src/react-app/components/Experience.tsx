import { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Calendar,
  ExternalLink,
  ChevronRight
} from "lucide-react";

type TabType = "experience" | "education";

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "TechCorp AI",
    location: "San Francisco, CA (Remote)",
    period: "2023 - Present",
    description: "Leading development of AI-powered products serving 1M+ users. Architected microservices infrastructure reducing latency by 40%.",
    highlights: ["React", "Node.js", "Python", "AWS", "Kubernetes"],
    link: "https://example.com",
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Bangalore, India",
    period: "2021 - 2023",
    description: "Built end-to-end features for a fintech platform processing $10M+ monthly transactions. Led a team of 4 developers.",
    highlights: ["TypeScript", "Next.js", "PostgreSQL", "Redis"],
    link: "https://example.com",
  },
  {
    title: "Software Developer Intern",
    company: "Google",
    location: "Hyderabad, India",
    period: "Summer 2020",
    description: "Contributed to Google Cloud Platform tooling. Improved CI/CD pipeline efficiency by 25% through automation.",
    highlights: ["Go", "GCP", "Terraform", "Docker"],
    link: "https://google.com",
  },
  {
    title: "Open Source Contributor",
    company: "Various Projects",
    location: "Remote",
    period: "2019 - Present",
    description: "Active contributor to React, TensorFlow, and various open source projects. Maintaining 5+ popular npm packages.",
    highlights: ["JavaScript", "Python", "Open Source"],
  },
];

const education = [
  {
    title: "Master of Science in Computer Science",
    company: "Stanford University",
    location: "Stanford, CA",
    period: "2024 - 2026 (Expected)",
    description: "Specialization in Artificial Intelligence and Machine Learning. Research focus on Large Language Models and their applications.",
    highlights: ["AI/ML", "Deep Learning", "NLP", "Research"],
    link: "https://stanford.edu",
  },
  {
    title: "Bachelor of Technology in Computer Science",
    company: "IIT Delhi",
    location: "New Delhi, India",
    period: "2017 - 2021",
    description: "Graduated with Honors (CGPA: 9.2/10). Published 2 research papers on distributed systems. Led the college coding club.",
    highlights: ["Algorithms", "Systems", "Networks", "Math"],
    link: "https://iitd.ac.in",
  },
  {
    title: "Machine Learning Specialization",
    company: "DeepLearning.AI (Coursera)",
    location: "Online",
    period: "2022",
    description: "Completed Andrew Ng's comprehensive ML specialization covering supervised learning, neural networks, and best practices.",
    highlights: ["TensorFlow", "Neural Networks", "ML Ops"],
    link: "https://coursera.org",
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<TabType>("experience");
  
  const data = activeTab === "experience" ? experiences : education;
  const Icon = activeTab === "experience" ? Briefcase : GraduationCap;

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">My Journey</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Experience & Education
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A timeline of my professional career and academic achievements that shaped me as a developer.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 rounded-2xl bg-secondary/50 border border-border">
            <button
              onClick={() => setActiveTab("experience")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === "experience"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase size={18} />
              Work Experience
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === "education"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap size={18} />
              Education
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent md:-translate-x-px" />

          {/* Timeline items */}
          <div className="space-y-12">
            {data.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-primary rounded-full md:-translate-x-1.5 ring-4 ring-background shadow-lg shadow-primary/30 z-10" />

                {/* Content */}
                <div className={`flex-1 ml-14 md:ml-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div 
                    className={`group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 ${
                      index % 2 === 0 ? "md:ml-auto" : ""
                    } max-w-lg`}
                  >
                    {/* Icon badge */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300`}>
                      <Icon size={22} />
                    </div>

                    {/* Title & Company */}
                    <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      <span className="text-primary font-medium">{item.company}</span>
                      {item.link && (
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>

                    {/* Meta */}
                    <div className={`flex items-center gap-4 text-xs text-muted-foreground mb-4 flex-wrap ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {item.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {item.highlights.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2.5 py-1 text-xs font-medium rounded-lg bg-secondary/50 text-foreground/80 border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="/myResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary/50 border border-border text-foreground font-medium hover:border-primary/50 hover:text-primary transition-all duration-300 group"
          >
            View Full Resume
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
