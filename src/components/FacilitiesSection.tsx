import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Monitor, 
  FlaskConical, 
  Library, 
  Dumbbell, 
  Bus, 
  Utensils,
  Music,
  Palette
} from 'lucide-react';

const facilities = [
  {
    icon: Monitor,
    title: 'Computer Lab',
    description: 'State-of-the-art computer labs with latest technology',
  },
  {
    icon: FlaskConical,
    title: 'Science Labs',
    description: 'Fully equipped Physics, Chemistry & Biology labs',
  },
  {
    icon: Library,
    title: 'Library',
    description: 'Extensive collection of books and digital resources',
  },
  {
    icon: Dumbbell,
    title: 'Sports Complex',
    description: 'Indoor and outdoor sports facilities',
  },
  {
    icon: Bus,
    title: 'Transport',
    description: 'Safe and comfortable school bus service',
  },
  {
    icon: Utensils,
    title: 'Cafeteria',
    description: 'Hygienic and nutritious meals for students',
  },
  {
    icon: Music,
    title: 'Music Room',
    description: 'Professional music training and instruments',
  },
  {
    icon: Palette,
    title: 'Art Studio',
    description: 'Creative space for artistic expression',
  },
];

const FacilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="facilities" className="section-padding bg-secondary/20 relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium mb-4 block">What We Offer</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            World-Class <span className="text-gradient-gold">Facilities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our campus is equipped with modern facilities to provide the best learning environment for our students.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="glass-card p-8 rounded-2xl h-full relative overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-gold">
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/10 transition-all duration-500" />
                
                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <facility.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                  
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {facility.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
