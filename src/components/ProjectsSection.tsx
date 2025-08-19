import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { Button } from '@/components/ui/button';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "NeuroFlow Dashboard",
    description: "AI-powered analytics platform with real-time data visualization",
    longDescription:
      "A sophisticated dashboard built with React and D3.js, featuring advanced data visualization, real-time updates, and AI-driven insights.",
    image: project1,
    technologies: ["React", "TypeScript", "D3.js", "Node.js", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Quantum Commerce",
    description: "Next-generation e-commerce platform with 3D product visualization",
    longDescription:
      "Revolutionary e-commerce experience featuring Three.js 3D product views, AR integration, and seamless checkout flow.",
    image: project2,
    technologies: ["Next.js", "Three.js", "Stripe", "MongoDB", "AWS"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Stellar Mobile App",
    description: "Cross-platform mobile app for space exploration enthusiasts",
    longDescription:
      "Interactive mobile application providing real-time space data, satellite tracking, and educational content.",
    image: project3,
    technologies: ["React Native", "Redux", "Firebase", "WebGL", "REST APIs"],
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ y: project.featured ? y : 0, opacity }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`group relative ${project.featured ? "lg:col-span-2" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-3xl glass border border-border bg-background transition-colors">
        {/* Project Image */}
        <div className="relative overflow-hidden aspect-video">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />

          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent"
          />

          {/* Floating Actions */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="absolute top-4 right-4 flex space-x-2"
          >
            <Button
              size="icon"
              className="glass bg-background/70 border-border text-foreground hover:bg-primary/20"
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              className="glass bg-background/70 border-border text-foreground hover:bg-primary/20"
            >
              <Github className="w-4 h-4" />
            </Button>
          </motion.div> */}
        </div>

        {/* Project Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
          <p className="text-muted-foreground">{project.description}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, techIndex) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: techIndex * 0.1 + 0.8 }}
                className="px-3 py-1 bg-muted text-xs rounded-full text-foreground/80"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action Button */}
          {/* <Button
            variant="ghost"
            className="group/btn text-primary hover:text-primary/80 p-0 h-auto font-semibold"
          >
            Explore Project
            <motion.div animate={{ x: isHovered ? 5 : 0 }} transition={{ duration: 0.2 }}>
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.div>
          </Button> */}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section id="projects" className="relative py-24 overflow-hidden" ref={containerRef}>
      {/* Parallax Background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium">
            💫 Portfolio Showcase
          </span>
          <h2 className="text-5xl font-bold text-foreground">
            Featured <span className="block text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover my latest work featuring cutting-edge technologies, innovative solutions, and
            exceptional user experiences.
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-16">
          <Button
            onClick={() => navigate("/projects")}
            className="bg-primary text-primary-foreground px-8 py-6 text-lg rounded-2xl hover:bg-primary/90"
          >
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
