import { Code2, Cpu, Rocket, Download, MapPin, Briefcase } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    label: "Years Coding",
    value: "5+",
  },
  {
    icon: Rocket,
    label: "Projects Built",
    value: "30+",
  },
  {
    icon: Cpu,
    label: "AI Models Deployed",
    value: "10+",
  },
  {
    icon: Briefcase,
    label: "Happy Clients",
    value: "15+",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">Get to know me</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative group">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-cyan-500/10 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/50 to-cyan-500/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Image container */}
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden bg-secondary border border-border">
                {/* Your actual image */}
                <img 
                  src="/mypic.jpg" 
                  alt="Your Name - Profile Picture" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Location badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-border rounded-full">
                <MapPin size={14} className="text-primary" />
                <span className="text-sm text-foreground">India</span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Crafting Digital Experiences with
                <span className="text-gradient"> AI & Code</span>
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate developer specializing in building intelligent applications 
                that solve real-world problems. With a strong foundation in both 
                <span className="text-foreground font-medium"> full-stack development</span> and 
                <span className="text-foreground font-medium"> artificial intelligence</span>, 
                I bridge the gap between cutting-edge AI research and practical software solutions.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                My journey started with a curiosity for how things work, which evolved into a 
                deep passion for creating technology that makes an impact. I've worked on 
                everything from enterprise-scale web applications to machine learning pipelines, 
                always focusing on clean code, user experience, and performance.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me contributing to open-source projects, 
                exploring the latest AI research papers, or mentoring aspiring developers. 
                I believe in continuous learning and pushing the boundaries of what's possible 
                with technology.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/myResume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 glow-sm hover:scale-[1.02]"
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary hover:border-primary/50 transition-all duration-300"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-24">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-secondary/50 border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
