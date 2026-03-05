import { 
  Trophy, 
  Award, 
  Medal, 
  Star, 
  Users, 
  Globe,
  Code2,
  Sparkles
} from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Hackathon Champion",
    description: "Won 3 national-level hackathons including ETHIndia and HackTheNorth",
    highlight: "1st Place",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Star,
    title: "GitHub Star",
    description: "Open source projects with 5,000+ combined stars across repositories",
    highlight: "5K+ Stars",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Users,
    title: "Community Impact",
    description: "Technical mentor for 500+ developers through workshops and online courses",
    highlight: "500+ Mentees",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "Featured in top tech publications including Dev.to and Hashnode",
    highlight: "100K+ Readers",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Code2,
    title: "Open Source Contributor",
    description: "Contributed to major open source projects including React and TensorFlow",
    highlight: "50+ PRs Merged",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: Award,
    title: "Certifications",
    description: "AWS Solutions Architect, Google Cloud Professional, TensorFlow Developer",
    highlight: "5 Certs",
    color: "from-orange-500 to-amber-500",
  },
];

const stats = [
  { value: "50+", label: "Projects Shipped" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "10K+", label: "Lines of Code/Week" },
  { value: "24/7", label: "Problem Solver" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">Recognition</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Achievements & Awards
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Milestones and recognition that reflect my dedication to excellence 
            in software development and the tech community.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-secondary/30 border border-border text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 glow-sm pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Icon with gradient background */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <achievement.icon size={24} className="text-white" />
              </div>
              
              {/* Highlight badge */}
              <div className="absolute top-6 right-6">
                <span className={`px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${achievement.color} text-white shadow-md`}>
                  {achievement.highlight}
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {achievement.title}
              </h3>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {achievement.description}
              </p>

              {/* Decorative sparkle */}
              <Sparkles 
                size={16} 
                className="absolute bottom-6 right-6 text-primary/20 group-hover:text-primary/40 transition-colors" 
              />
            </div>
          ))}
        </div>

        {/* Featured Achievement Banner */}
        <div className="mt-16 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-cyan-500 to-teal-500" />
          <div className="absolute inset-0 noise" />
          
          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Medal size={40} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                  Top 1% Developer
                </h3>
                <p className="text-white/80">
                  Recognized as a top contributor on Stack Overflow & GitHub
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center px-6 py-3 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-white">10K+</div>
                <div className="text-xs text-white/70">Reputation</div>
              </div>
              <div className="text-center px-6 py-3 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-xs text-white/70">Answers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
