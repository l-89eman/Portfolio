import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import { Award, Calendar, Code, Coffee, Heart, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { motion, useMotionValue, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

/* -------------------- Floating 3D Image -------------------- */
function FloatingImage({ src, alt }) {
  return (
    <motion.div
      initial={{ rotate: 0, scale: 0.9 }}
      animate={{ rotate: [0, 2, -2, 0], scale: [0.95, 1.05, 0.95] }}
      transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
      className="relative"
    >
      <motion.img
        src={src}
        alt={alt}
        className="rounded-2xl shadow-2xl border border-white/20"
        draggable={false}
      />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/30 to-secondary/30 blur-2xl -z-10" />
    </motion.div>
  );
}

/* -------------------- Tilt Wrapper -------------------- */
function Tilt({ children, max = 10, glow = true }) {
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
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`transition-all duration-300 ${
        glow ? 'hover:shadow-[0_25px_80px_-20px_rgba(139,92,246,0.45)]' : ''
      }`}
    >
      <div style={{ transform: 'translateZ(35px)' }}>{children}</div>
    </motion.div>
  );
}

/* ========================= About Page ========================= */
const About = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('journey');

  const stats = [
    { icon: Code, label: 'Projects Completed', value: '15+' },
    { icon: Users, label: 'Happy Clients', value: '3+' },
    { icon: Coffee, label: 'Cups of Coffee', value: '10+' },
    { icon: Award, label: 'Awards Won', value: '2' },
  ];

const timeline = [
  { skill: 'HTML, CSS, JavaScript', title: 'Learning the fundamentals', company: 'Self Learning', description: 'Built strong foundation in web structure, styling, and interactivity.' },
  { skill: 'Bootstrap, Tailwind', title: 'Frontend Styling', company: 'Projects & Practice', description: 'Created responsive UIs with modern styling frameworks.' },
  { skill: 'React, React Native', title: 'Frontend Development', company: 'Personal & Team Projects', description: 'Developed dynamic web apps and experimented with mobile apps.' },
  { skill: 'Ruby on Rails', title: 'Backend Development', company: 'Practice & Projects', description: 'Worked with MVC, APIs, and databases for full-stack apps.' },
  { skill: 'Laravel, PHP', title: 'Web Development', company: 'Freelance & Practice', description: 'Explored PHP and Laravel for scalable backend systems.' },
  { skill: 'TypeScript, Vue', title: 'Expanding Stack', company: 'Side Projects', description: 'Improved typing safety with TypeScript and learned Vue for versatility.' },
  { skill: 'Junior Full-Stack Developer', title: 'Current Role', company: 'Still Growing 🚀', description: 'Continuously learning and building full-stack applications.' },
];


  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background */}
            <div className="fixed inset-0 -z-10">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=2000&q=80"
                alt="bg"
                className="w-full h-full object-cover opacity-40 dark:opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
            </div>

            <Header />

            {/* Hero */}
            <section className="pt-24 pb-16 px-4 relative">
              <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow">
                    About{' '}
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Me
                    </span>
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    I'm a passionate full-stack developer with 1+ year of experience. I love turning
                    complex problems into simple, beautiful, and intuitive designs.
                  </p>
                </div>
                <FloatingImage
                  src="https://images.unsplash.com/photo-1592609931041-40265b692757?auto=format&fit=crop&w=800&q=80"
                  alt="profile"
                />
              </div>
            </section>

            {/* Stats */}
            <section className="py-16 px-4 relative">
              <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <Tilt key={stat.label}>
                      <Card className="border backdrop-blur bg-background/70 hover:bg-background/80 transition-colors">
                        <CardContent className="p-6 text-center">
                          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 shadow-lg">
                            <Icon className="w-8 h-8 text-primary-foreground" />
                          </div>
                          <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                          <div className="text-muted-foreground">{stat.label}</div>
                        </CardContent>
                      </Card>
                    </Tilt>
                  );
                })}
              </div>
            </section>

            {/* Tabs Section */}
            <section className="py-16 px-4 relative">
              <div className="max-w-5xl mx-auto">
                <div className="flex justify-center mb-8">
                  <div className="inline-flex bg-muted rounded-full p-1">
                    {['journey', 'skills', 'passion'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full transition-all ${
                          activeTab === tab
                            ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {tab === 'journey' && 'My Journey'}
                        {tab === 'skills' && 'My Skills'}
                        {tab === 'passion' && 'My Passion'}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-background/80 backdrop-blur-sm rounded-xl border shadow-lg p-8"
                  >
                    {activeTab === 'journey' && (
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold mb-4">My Development Journey</h3>
                        <p className="text-muted-foreground">
                          My passion for technology began during college, where I discovered the power of
                          code to solve real-world problems. Curiosity evolved into a deep love for
                          building digital experiences.
                        </p>
                        <p className="text-muted-foreground">
                          I specialize in React, TypeScript, Node.js, and cloud platforms. I care about
                          clean, maintainable code and experiences that delight and inspire.
                        </p>
                        <p className="text-muted-foreground">
                          When I'm not coding, I'm exploring new tech, contributing to OSS, or sharing
                          knowledge with the community.
                        </p>
                      </div>
                    )}

                    {activeTab === 'skills' && (
                      <div>
                        <h3 className="text-2xl font-bold mb-4">Technical Skills</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {['React', 'TypeScript', 'Node.js', 'Next.js', 'Ruby on Rails', 'React Native', 'PostgreSQL','SQL Lite', 'MY SQL','PHP','Laravel', 'MongoDB','Next js', 'Vue js'].map((skill) => (
                            <div key={skill} className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                              <span className="text-muted-foreground">{skill}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'passion' && (
                      <div>
                        <h3 className="text-2xl font-bold mb-4">What Drives Me</h3>
                        <ul className="space-y-3 text-muted-foreground">
                          {["Building scalable web applications that solve real problems",
                            "Learning new technologies and pushing creative boundaries",
                            "Collaborating with talented teams to create amazing products",
                            "Mentoring junior developers and sharing knowledge"].map((p, i) => (
                            <li key={i} className="flex items-start">
                              <Heart className="w-5 h-5 mr-2 text-primary flex-shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>

            {/* Timeline */}
            <section className="py-16 px-4 relative">
  <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">
      My{' '}
      <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        Timeline
      </span>
    </h2>
    <div className="relative">
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary animate-pulse transform md:-translate-x-0.5" />
      <div className="space-y-8">
        {timeline.map((item, index) => (
          <div
            key={item.skill}
            className={`relative flex items-center ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            <div className="absolute left-8 md:left-1/2 w-5 h-5 bg-gradient-to-r from-primary to-secondary rounded-full transform -translate-x-2 md:-translate-x-2 border-4 border-background shadow-lg animate-pulse" />
            <div
              className={`ml-16 md:ml-0 md:w-1/2 ${
                index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
              }`}
            >
              <Tilt max={8} glow={false}>
                <Card className="border hover:shadow-2xl transition-all backdrop-blur bg-background/75">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-2">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      <span className="text-primary font-semibold">{item.skill}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-muted-foreground font-medium mb-2">{item.company}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </Tilt>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default About;
