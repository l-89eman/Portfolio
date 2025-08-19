import Header from '@/components/Header';
import Loader from '@/components/Loader';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleLoadingComplete = () => setIsLoading(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xdkdrngq", {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: new FormData(e.target as HTMLFormElement)
      });

      if (response.ok) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error("Oops! Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'emanarshad233@gmail.com', href: 'mailto:emanarshad233@gmail.com' },
{ icon: Phone, title: 'Phone', value: '+92 307 4688568', href: 'tel:+923074688568' },
     { icon: MapPin, title: 'Location', value: 'Sheikhupura Ghang Road', href: 'https://www.google.com/maps/place/Ghang+Road,+Sheikhupura,+Punjab,+Pakistan' }

  ];

  const socialLinks = [
    { icon: Github, title: 'GitHub', href: 'https://github.com/l-89eman', username: '@l-89eman' },
    { icon: Linkedin, title: 'LinkedIn', href: 'https://www.linkedin.com/in/iman-arshad-05b612333', username: 'Iman Arshad' },
  ];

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
            <div
              className="min-h-screen bg-cover bg-fixed bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1920&q=80')",
              }}
            >
              <div className="min-h-screen backdrop-blur-md bg-background/70">
                <Header />

                {/* Hero Section */}
                <section className="pt-24 pb-16 px-4">
                  <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
                      Get In{' '}
                      <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Touch
                      </span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                      Have a project in mind or just want to chat? I'd love to hear from you.  
                      Let's create something amazing together!
                    </p>
                  </div>
                </section>

                {/* Contact Section */}
                <section className="pb-16 px-4">
                  <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                      {/* Contact Form */}
                      <motion.div
                        whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="transform-gpu"
                      >
                        <Card className="border hover:shadow-2xl transition-all">
                          <CardHeader>
                            <CardTitle className="text-2xl">Send me a message</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <form 
                              onSubmit={handleSubmit} 
                              method="POST" 
                              action="https://formspree.io/f/xdkdrngq"
                              className="space-y-6"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="name">Name</Label>
                                  <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder=""
                                    required
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="email">Email</Label>
                                  <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder=""
                                    required
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="subject">Subject</Label>
                                <Input
                                  id="subject"
                                  name="subject"
                                  value={formData.subject}
                                  onChange={handleChange}
                                  placeholder="What's this about?"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                  id="message"
                                  name="message"
                                  value={formData.message}
                                  onChange={handleChange}
                                  placeholder="Tell me about your project..."
                                  rows={6}
                                  required
                                />
                              </div>

                              <Button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-xl text-primary-foreground"
                              >
                                <Send className="w-4 h-4 mr-2" />
                                {submitting ? "Sending..." : "Send Message"}
                              </Button>
                            </form>
                          </CardContent>
                        </Card>
                      </motion.div>

                      {/* Contact Info + Socials */}
                      <motion.div
                        whileHover={{ rotateY: -5, rotateX: 5, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="transform-gpu space-y-8"
                      >
                        {/* Contact Details */}
                        <div>
                          <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                          <div className="space-y-4">
                            {contactInfo.map((info) => {
                              const Icon = info.icon;
                              return (
                                <a
                                  key={info.title}
                                  href={info.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center space-x-4 p-4 rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-colors group"
                                >
                                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                                    <Icon className="w-6 h-6 text-primary-foreground" />
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                      {info.title}
                                    </h4>
                                    <p className="text-muted-foreground">{info.value}</p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>

                        {/* Social Links */}
                        <div>
                          <h3 className="text-2xl font-semibold mb-6">Follow Me</h3>
                          <div className="space-y-4">
                            {socialLinks.map((social) => {
                              const Icon = social.icon;
                              return (
                                <a
                                  key={social.title}
                                  href={social.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center space-x-4 p-4 rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-colors group"
                                >
                                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                                    <Icon className="w-6 h-6 text-primary-foreground" />
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                      {social.title}
                                    </h4>
                                    <p className="text-muted-foreground">{social.username}</p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Contact;
