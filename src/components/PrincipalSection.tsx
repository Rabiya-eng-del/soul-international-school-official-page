import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';
import principalImage from '@/assets/principal.jpg';

const PrincipalSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="principal" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-secondary/30 blur-3xl" />

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium mb-4 block">Leadership</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Principal's <span className="text-gradient-gold">Message</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Principal Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-primary/30 rounded-3xl" />
              <div className="absolute -inset-8 border border-primary/10 rounded-3xl" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img 
                  src={principalImage} 
                  alt="Principal Saddam Yousaf" 
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-6 -right-6 glass-card px-6 py-4 rounded-2xl shadow-gold"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.8, type: 'spring' }}
              >
                <p className="font-display text-lg font-bold text-foreground">Saddam Yousaf</p>
                <p className="text-sm text-primary">Principal</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Message Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Quote className="w-16 h-16 text-primary/30 mb-6" />
            
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p className="text-lg">
                Dear Parents and Students,
              </p>
              <p>
                Welcome to Soul International! As the Principal, I am honored to lead an institution 
                that is dedicated to shaping the minds and hearts of tomorrow's leaders.
              </p>
              <p>
                At Soul International, we believe that every child is unique and possesses unlimited 
                potential. Our mission is to unlock this potential through innovative teaching methods, 
                a nurturing environment, and a curriculum that balances academic rigor with character 
                development.
              </p>
              <p>
                We are committed to providing an education that prepares our students not just for 
                examinations, but for life. Our focus extends beyond textbooks to include critical 
                thinking, creativity, collaboration, and compassion.
              </p>
              <p className="font-medium text-foreground">
                Together, let us embark on this beautiful journey of learning and growth.
              </p>
            </div>

            <motion.div
              className="mt-8 pt-8 border-t border-border"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
            >
              <p className="font-display text-2xl text-gradient-gold font-bold">Saddam Yousaf</p>
              <p className="text-muted-foreground">Principal, Soul International</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalSection;
