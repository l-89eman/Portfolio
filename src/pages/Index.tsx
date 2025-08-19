import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import Loader from '@/components/Loader';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import CircularProgress from '@/components/CircularProgress';
import { useTheme } from '@/components/ThemeProvider';
import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';

/* -------------------- Tilt Component -------------------- */
const Tilt = ({ children, max = 10 }) => {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set(-(py - 0.5) * max * 2);
    ry.set((px - 0.5) * max * 2);
  }

  return (
    <div
      onMouseMove={onMove}
      style={{ transform: `rotateX(${rx.get()}deg) rotateY(${ry.get()}deg)` }}
      className="transition-transform duration-200"
    >
      {children}
    </div>
  );
};

/* -------------------- Main Page -------------------- */
const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { theme, setTheme } = useTheme();

  const experiences = [
    { title: 'React', percentage: 75, years: '1+ years' },
    { title: 'TypeScript', percentage: 65, years: '1+ years' },
    { title: 'Node.js', percentage: 80, years: '2+ years' },
    { title: 'UI/UX Design', percentage: 85, years: '2+ years' },
  ];

  const handleLoadingComplete = () => setIsLoading(false);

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
            <main>
              <HeroSection />
              <ProjectsSection />

              {/* ---------------- About Section ---------------- */}
              <section id="about" className="py-24 bg-secondary/10">
                <div className="container mx-auto px-6 text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-8"
                  >
                    About{' '}
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Me
                    </span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-muted-foreground font-inter max-w-3xl mx-auto leading-relaxed"
                  >
                    I'm a passionate front-end developer with 1+ years of
                    experience creating exceptional digital experiences. I
                    specialize in modern React development, 3D web technologies,
                    and performance optimization.
                  </motion.p>
                </div>

                {/* Journey + Tilted Card */}
                <section className="py-16 px-4 relative">
                  <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-3xl font-bold mb-6">My Journey</h2>
                      <p className="mb-4 text-muted-foreground">
                        My passion for technology began in college, where I
                        discovered the power of code to solve real-world
                        problems. Curiosity evolved into a deep love for
                        building digital experiences.
                      </p>
                      <p className="mb-4 text-muted-foreground">
                        I specialize in React, TypeScript, Node.js, and cloud
                        platforms. I care about clean, maintainable code and
                        experiences that delight and inspire.
                      </p>
                    </div>

                    <Tilt max={12}>
                      <Card className="border shadow-lg hover:shadow-2xl transition-all backdrop-blur bg-background/75">
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold mb-4 flex items-center">
                            <Heart className="w-5 h-5 mr-2 text-primary" /> What
                            I Love
                          </h3>
                          <ul className="space-y-3 text-muted-foreground">
                            <li>• Building scalable apps</li>
                            <li>• Learning new technologies</li>
                            <li>• Collaborating with teams</li>
                            <li>• Solving complex challenges</li>
                            <li>• Contributing to open-source</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </Tilt>
                  </div>
                </section>
              </section>

              {/* ---------------- Skills Section ---------------- */}
              <section id="skills" className="py-24">
                <div className="container mx-auto px-6 text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-8"
                  >
                    Skills &{' '}
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Expertise
                    </span>
                  </motion.h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {[
                      'React',
                      'TypeScript',
                      'React NAtive',
                      'Next.js',
                      'Node.js',
                      'PHP',
                      'Ruby on Rails',
                      'Vue js',
                      'Laravel',
                      'My SQL',
                      'SQL Lite',
                    ].map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all"
                      >
                        <span className="font-inter font-semibold text-lg">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ---------------- Experience Section ---------------- */}
              <section className="py-20 px-4 bg-secondary/10">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-16">
                    <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="text-4xl md:text-5xl font-bold mb-4"
                    >
                      My{' '}
                      <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Experience
                      </span>
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                      Years of dedication and continuous learning in modern web
                      technologies
                    </motion.p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {experiences.map((exp, index) => (
                      <CircularProgress
                        key={exp.title}
                        title={exp.title}
                        percentage={exp.percentage}
                        years={exp.years}
                        delay={index * 200}
                      />
                    ))}
                  </div>
                </div>
              </section>

              <Testimonials />

              {/* ---------------- Contact Section ---------------- */}
              <section
                id="contact"
                className="py-24 bg-gradient-to-b from-background to-secondary/10"
              >
                <div className="container mx-auto px-6 text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-8"
                  >
                    Let's{' '}
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Work Together
                    </span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-muted-foreground font-inter max-w-2xl mx-auto mb-8 leading-relaxed"
                  >
                    Ready to bring your vision to life? Let's discuss your next
                    project and create something extraordinary together.
                  </motion.p>
                  <motion.a
                    href="/contact"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="inline-block bg-gradient-to-r from-primary to-secondary text-primary-foreground font-inter font-semibold px-8 py-4 text-lg rounded-2xl hover:shadow-lg transition-all"
                  >
                    Get In Touch
                  </motion.a>
                </div>
              </section>
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
