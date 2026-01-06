import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Globe, Heart, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    description: 'We strive for the highest standards in education, nurturing intellectual curiosity and critical thinking.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Preparing students to be global citizens with international exposure and multicultural understanding.',
  },
  {
    icon: Heart,
    title: 'Character Building',
    description: 'Developing strong moral values, integrity, and compassion in every student.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Embracing modern teaching methods and technology to prepare for the future.',
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium mb-4 block">About Us</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Our <span className="text-gradient-gold">Vision</span> & Mission
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Soul International is committed to providing world-class education that empowers 
            students to achieve their full potential and become responsible global citizens.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="glass-card p-8 rounded-2xl text-center group hover:border-primary/50 transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl bg-gradient-gold mx-auto mb-6 flex items-center justify-center shadow-gold"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <value.icon className="w-8 h-8 text-primary-foreground" />
              </motion.div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          className="mt-20 glass-card p-10 md:p-16 rounded-3xl text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="absolute inset-0 animate-shimmer opacity-30" />
          <span className="text-primary font-medium mb-4 block">Our Philosophy</span>
          <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground italic leading-relaxed relative z-10">
            "Education is not the filling of a pail, but the lighting of a fire."
          </blockquote>
          <p className="mt-6 text-muted-foreground">— Soul International Motto</p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
