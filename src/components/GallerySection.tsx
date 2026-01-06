import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
    title: 'Modern Classrooms',
    category: 'Infrastructure',
  },
  {
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    title: 'Library',
    category: 'Academics',
  },
  {
    url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800',
    title: 'Science Lab',
    category: 'Labs',
  },
  {
    url: 'https://scontent.flhe44-1.fna.fbcdn.net/v/t39.30808-6/585898831_122152159214740262_8771486845781529298_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Mf7x0Ug3b3oQ7kNvwERKfAe&_nc_oc=AdkcCYLkDCl4WBX0OqdbgqvdsIKACPfehCnYtilSbb-_66MVk3z6tWs_uf2CKjc8Hdw&_nc_zt=23&_nc_ht=scontent.flhe44-1.fna&_nc_gid=cCRggfDqvpqLjnRDS64h1A&oh=00_AfpNg4Ks_sWNvEpVjPeNHbna3GWKm1BMe9FO2TTo0Pf_Pw&oe=6962EFEF',
    title: 'Sports Ground',
    category: 'Sports',
  },
  {
    url: 'https://scontent.flhe44-1.fna.fbcdn.net/v/t39.30808-6/591737045_122153076848740262_4486741284277925704_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=29-9BR-JPZIQ7kNvwE2D5Vp&_nc_oc=Adni_uo3R7f7vsZ7tz6XzIwCh5jow__mLimIBLnujHZLMbM3pFCpgVT3GRpYG2WBIE0&_nc_zt=23&_nc_ht=scontent.flhe44-1.fna&_nc_gid=mlLF6rrpEvdJEa-XghQspA&oh=00_AfrVbx1cb0Ww_yzfXVgIz9lRnKbs1wkxw4o8QmvOnxxI7g&oe=6962EC21',
    title: 'Annual Day',
    category: 'Events',
  },
  {
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800',
    title: 'Computer Lab',
    category: 'Labs',
  },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section id="gallery" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium mb-4 block">Our Campus</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Photo <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a visual tour of our beautiful campus and facilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.title}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(index)}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={image.url}
                alt={image.title}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  index === 0 ? 'h-64 md:h-full' : 'h-48 md:h-64'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-primary text-xs font-medium">{image.category}</span>
                <h3 className="text-foreground font-display font-bold">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            className="absolute top-6 right-6 text-foreground/60 hover:text-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
            onClick={prevImage}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
            onClick={nextImage}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl max-h-[80vh] mx-4"
          >
            <img
              src={galleryImages[selectedImage].url}
              alt={galleryImages[selectedImage].title}
              className="w-full h-full object-contain rounded-2xl"
            />
            <div className="text-center mt-4">
              <span className="text-primary text-sm">{galleryImages[selectedImage].category}</span>
              <h3 className="text-foreground font-display text-xl font-bold">
                {galleryImages[selectedImage].title}
              </h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
