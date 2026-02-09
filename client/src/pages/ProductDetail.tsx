import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRODUCTS } from "@/lib/data";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle, Truck, ShieldCheck, Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import NotFound from "@/pages/not-found";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  
  if (!match || !params) return <NotFound />;

  const productId = parseInt(params.id);
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) return <NotFound />;

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in the ${product.name} (Ref: #${product.id}). Could you please provide more information?`
  );
  const whatsappLink = `https://wa.me/15551234567?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />

      <main className="flex-grow pt-10 pb-24">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Link href="/collections">
              <Button variant="ghost" className="pl-0 hover:pl-2 transition-all text-muted-foreground hover:text-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Collections
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Image */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-secondary/30 p-8 rounded-sm"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm relative group">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover shadow-xl transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </motion.div>

            {/* Right: Details */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col h-full py-4"
            >
              <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4">
                {product.category} Collection
              </span>
              
              <h1 className="font-heading text-4xl md:text-5xl font-medium mb-4 text-foreground leading-tight">
                {product.name}
              </h1>
              
              <div className="text-2xl font-light text-foreground/80 mb-8">
                ${product.price.toLocaleString()}
              </div>

              <div className="prose prose-stone text-muted-foreground mb-10 leading-relaxed">
                <p>{product.description}</p>
                <p>
                  Each piece is meticulously crafted by our master artisans, ensuring the highest standard of quality and brilliance. Comes with a certificate of authenticity.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white rounded-none h-14 uppercase tracking-widest text-xs font-bold shadow-lg shadow-green-500/20">
                    <MessageCircle className="w-5 h-5 mr-3" />
                    Enquire on WhatsApp
                  </Button>
                </a>
              </div>

              <Separator className="mb-8" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Free Shipping</h4>
                    <p className="text-xs text-muted-foreground">Complimentary insured delivery on all orders worldwide.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Lifetime Warranty</h4>
                    <p className="text-xs text-muted-foreground">Comprehensive coverage for manufacturing defects.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-secondary/50 rounded-sm">
                <h4 className="font-heading text-lg mb-3">Product Specifications</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <Check className="w-4 h-4 mr-2 text-primary" />
                    <span>Material: {product.category === 'Gold' ? '18k Solid Gold' : product.category === 'Silver' ? '925 Sterling Silver' : 'Platinum'}</span>
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <Check className="w-4 h-4 mr-2 text-primary" />
                    <span>Gemstone: {product.category === 'Diamond' ? 'VS1 Clarity Diamonds' : 'None'}</span>
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <Check className="w-4 h-4 mr-2 text-primary" />
                    <span>Craftsmanship: Handmade</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
