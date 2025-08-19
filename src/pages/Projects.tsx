import Header from '@/components/Header';
import ProjectCard from '@/components/ProjectCard';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'framer-motion';
import project1 from '@/assets/punjab.png';
import project2 from '@/assets/rlinkup.png';
import project3 from '@/assets/dream.png';
import project4 from '@/assets/coping.png';
import project5 from '@/assets/homehive.png';
import Ani from '@/assets/ani.png';
import code from '@/assets/code.png';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();

  // Background images for different categories (using Unsplash as source)
  const backgroundImages = {
    'All': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'Web Apps': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'Mobile': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'E-commerce': 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'SaaS': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80'
  };

  const categories = ['All', 'Web Apps', 'Mobile', 'SaaS'];

  const projects = [
    {
      title: 'Punjab POS',
      description: 'Manage sales, inventory and other transactions.',
      image: project1,
      technologies: ['React', 'Node.js', 'MongoDB'],
      liveUrl: 'https://punjabpos.com/',
      githubUrl: 'https://github.com',
      category: 'Web Apps'
    },
    {
      title: 'Linkup Storage',
      description: 'Search for a self storage space online - clean, safe and inexpensive storage',
      image: project2,
      technologies: ['React', 'Rails', 'Redux', 'JavaScript'],
      liveUrl: 'https://687b6c236112c15b80f61e09--chic-douhua-ef005a.netlify.app/',
      githubUrl: 'https://github.com',
      category: 'Web Apps'
    },
    {
      title: 'Dream Number',
      description: 'We help you go from wishing to doing with our simple to use tools. Organize your savings, financially secure yourself for the future, and start turning your wildest dreams into reality today!',
      image: project3,
      technologies: ['ROR', 'Rails', 'PostgreSQL'],
      liveUrl: 'https://www.dreamnumber.io/',
      githubUrl: 'https://github.com',
      category: 'Web Apps'
    },
    {
      title: 'Coping Cloud Note',
      description: 'Focus on your clients, not paperwork. Generate high-quality, formatted therapy notes with AI—secure, fast, and therapist-friendly.',
      image: project4,
      technologies: ['React', 'Node js', 'MongoDB', 'Express'],
      liveUrl: 'https://thecopingcloud.com/',
      githubUrl: 'https://github.com',
      category: 'Web Apps'
    },
    {
      title: 'Home Hive',
      description: 'At HomeHIve, we believe that finding the perfect home should be an exciting journey, not a stressful experience',
      image: project5,
      technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe'],
      liveUrl: 'https://task4-snowy-nine.vercel.app/',
      githubUrl: 'https://github.com',
      category: 'Web Apps'
    },
    {
      title: 'Code Hive',
      description: 'Unified platform for development teams to plan, build, and deploy software with end-to-end traceability and AI-powered insights.',
      image: code,
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Redis', 'Rails'],
      liveUrl: 'https://l-89eman.github.io/Task1/',
      githubUrl: 'https://github.com',
      category: 'SaaS'
    },
    {
      title: 'Advance Animations',
      description: 'Explore cutting-edge animation techniques with performance, accessibility, and responsiveness in mind',
      image: Ani,
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Redis'],
      liveUrl: 'https://task9-iota.vercel.app/animations',
      githubUrl: 'https://github.com',
      category: 'SaaS'
    }
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => setIsLoading(false);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader onComplete={handleLoadingComplete} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Header />
            {/* Hero Section with Parallax Background */}
            <section 
              className="pt-24 pb-16 px-4 relative overflow-hidden"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, ${theme === 'dark' ? 0.7 : 0.4}), rgba(0, 0, 0, ${theme === 'dark' ? 0.7 : 0.4})), url(${backgroundImages[selectedCategory]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                transition: 'background-image 0.5s ease-in-out'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent z-0" />
              <div className="max-w-4xl mx-auto text-center relative z-10">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  My <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Projects</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  A collection of projects that showcase my skills and passion for creating 
                  innovative digital solutions.
                </p>
              </div>
            </section>

            {/* Filter Section */}
            <section className="py-16 px-4 bg-background/80 backdrop-blur-sm">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      onClick={() => setSelectedCategory(category)}
                      className={`transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category 
                          ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:shadow-lg shadow-primary/30" 
                          : "hover:bg-primary/10 hover:text-primary border-border"
                      }`}
                    >
                      {category}
                    </Button>
                  ))}
                </div>

                {/* Projects Grid with 3D Animation */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProjects.map((project, index) => (
                    <div 
                      key={`${project.title}-${index}`}
                      className="group perspective-1000 hover:z-10 transition-all duration-300"
                    >
                      <div className="relative h-full transition-all duration-500 transform-style-preserve-3d group-hover:rotate-y-15 group-hover:translate-z-10 hover:!rotate-y-0 hover:!translate-z-20 shadow-lg hover:shadow-xl shadow-primary/20 dark:shadow-primary/10">
                        <ProjectCard
                          {...project}
                          className="backface-hidden"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {filteredProjects.length === 0 && (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground text-lg">
                      No projects found in this category.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Floating decorative elements */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute rounded-full opacity-10 bg-primary"
                  style={{
                    width: `${Math.random() * 200 + 50}px`,
                    height: `${Math.random() * 200 + 50}px`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    filter: 'blur(40px)',
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animation: `float ${Math.random() * 20 + 10}s infinite ease-in-out ${Math.random() * 5}s`,
                  }}
                />
              ))}
            </div>

            {/* Global styles for animations */}
            <style jsx global>{`
              @keyframes float {
                0%, 100% {
                  transform: translateY(0) rotate(0deg);
                }
                50% {
                  transform: translateY(-20px) rotate(5deg);
                }
              }
              .perspective-1000 { perspective: 1000px; }
              .transform-style-preserve-3d { transform-style: preserve-3d; }
              .rotate-y-15 { transform: rotateY(15deg); }
              .translate-z-10 { transform: translateZ(10px); }
              .translate-z-20 { transform: translateZ(20px); }
              .backface-hidden { backface-visibility: hidden; }
            `}</style>
                        <Footer />
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;