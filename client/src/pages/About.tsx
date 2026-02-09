import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />

      <main className="flex-grow">
        {/* Header */}
        <div className="bg-secondary/30 py-24 text-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-heading text-5xl md:text-6xl font-medium mb-6">Our Legacy</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Nearly four decades of passion, craftsmanship, and the pursuit of perfection.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Story Section */}
        <div className="py-24 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80" 
                alt="Artisan at work" 
                className="w-full rounded-sm shadow-xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block">
                Since 1985
              </span>
              <h2 className="font-heading text-4xl mb-6 leading-tight">
                Where Art Meets <br />
                <span className="text-primary italic">Craftsmanship</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Founded in a small atelier in Paris, Lumière Joaillerie began with a simple vision: to create jewellery that captures the light of the soul. Our founder, Pierre Dubois, believed that every gemstone tells a story waiting to be revealed.
                </p>
                <p>
                  Today, we continue this tradition of excellence. Each piece is sketched by hand, modeled in 3D, and then brought to life by master goldsmiths and stone setters who have dedicated their lives to the art of jewellery making.
                </p>
                <p>
                  We source our materials responsibly, ensuring that every diamond is conflict-free and every gram of gold is traceable. Luxury, for us, means integrity as much as it means beauty.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Quote */}
        <div className="bg-foreground text-background py-24 text-center">
          <div className="container mx-auto px-4 max-w-4xl">
            <h3 className="font-heading text-3xl md:text-5xl italic leading-tight mb-8">
              "Jewellery is not just an accessory. It is a memory, a feeling, a moment frozen in gold and light."
            </h3>
            <span className="text-primary font-bold tracking-widest text-sm uppercase">
              — Pierre Dubois, Founder
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
