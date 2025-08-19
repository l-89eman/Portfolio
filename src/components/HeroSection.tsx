import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero3D from './Hero3D';
import heroBackground from '@/assets/hero-bg.jpg';
import workspaceImage from '@/assets/workspace-3d.jpg';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate('/projects');
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/CV.pdf'; 
    link.download = 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-muted/30">
        <img 
          src={heroBackground} 
          alt="Hero Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* 3D Elements */}
      <div className="absolute inset-0 opacity-60">
        <Hero3D />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.span
                className="inline-block px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-inter font-medium"
                whileHover={{ scale: 1.05 }}
              >
                ✨ Full-Stack Developer
              </motion.span>
              
              <h1 className="text-6xl lg:text-7xl font-playfair font-bold text-foreground leading-tight">
                Building
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Scalable</span>
                <span className="block">Digital Solutions</span>
              </h1>
              
              <p className="text-xl text-muted-foreground font-inter leading-relaxed max-w-lg">
                I specialize in crafting modern web applications with seamless user 
                experiences and powerful backend systems. From idea to deployment, 
                I deliver clean, efficient, and scalable solutions.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Button 
                onClick={goToProjects}
                className="bg-gradient-to-r from-primary to-secondary text-primary-foreground font-inter font-semibold px-8 py-6 text-lg rounded-2xl"
              >
                Explore My Work
              </Button>
              
              <Button 
                onClick={downloadCV}
                variant="outline"
                className="glass border-primary/30 text-foreground hover:bg-primary/10 px-8 py-6 text-lg rounded-2xl font-inter font-semibold"
              >
                Download Resume
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex space-x-6">
              {[
                { icon: Github, href: 'https://github.com/l-89eman', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/iman-arshad-05b612333', label: 'LinkedIn' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 glass border-primary/30 rounded-xl flex items-center justify-center text-primary hover:bg-primary/10 transition-colors duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Workspace */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative"
          >
            <div className="relative group">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative overflow-hidden rounded-3xl glass border border-primary/20"
              >
                <img 
                  src={workspaceImage}
                  alt="3D Workspace"
                  className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Stats */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-6 left-6 glass bg-surface-elevated/50 backdrop-blur-md rounded-2xl p-4 border border-primary/20"
                >
                  <div className="text-2xl font-playfair font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">100+</div>
                  <div className="text-xs text-muted-foreground font-inter">Projects Delivered</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 }}
                  className="absolute bottom-6 right-6 glass bg-surface-elevated/50 backdrop-blur-md rounded-2xl p-4 border border-secondary/20"
                >
                  <div className="text-2xl font-playfair font-bold text-secondary">5+ Years</div>
                  <div className="text-xs text-muted-foreground font-inter">Full-Stack Experience</div>
                </motion.div>
              </motion.div>

              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500 rounded-3xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={goToProjects}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center space-y-2 text-primary hover:text-primary/80 transition-colors duration-300"
        >
          <span className="text-sm font-inter font-medium">Discover My Projects</span>
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
