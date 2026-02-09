import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    // Mock submission - no backend call needed as per requirements
    console.log("Form submitted:", data);
    toast({
      title: "Message Sent",
      description: "Thank you for contacting us. We will get back to you shortly.",
      duration: 5000,
    });
    form.reset();
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />

      <main className="flex-grow">
        {/* Header */}
        <div className="bg-secondary/30 py-20 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-medium mb-4">Contact Us</h1>
          <p className="text-muted-foreground">We are at your service for any inquiries.</p>
        </div>

        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl font-medium mb-8">Get in Touch</h2>
              <p className="text-muted-foreground mb-10 leading-relaxed">
                Whether you're looking for a custom piece, have questions about our collections, or simply want to say hello, our concierge team is ready to assist you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Visit Our Boutique</h4>
                    <p className="text-muted-foreground">123 Luxury Avenue<br/>Beverly Hills, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0 text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Call Us</h4>
                    <p className="text-muted-foreground mb-2">Mon-Sat, 10am - 7pm</p>
                    <a href="tel:+15551234567" className="text-lg text-primary hover:underline font-medium">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shrink-0 text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Email Us</h4>
                    <p className="text-muted-foreground mb-2">For general inquiries and appointments</p>
                    <a href="mailto:concierge@lumiere.com" className="text-lg text-primary hover:underline font-medium">
                      concierge@lumiere.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full sm:w-auto gap-2 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700 h-12 px-6">
                    <MessageCircle className="w-5 h-5" />
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card p-8 md:p-10 shadow-lg border border-border/50 rounded-sm"
            >
              <h3 className="font-heading text-2xl mb-6">Send a Message</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="h-12 bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="h-12 bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="I'm interested in..." 
                            className="min-h-[150px] bg-background resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground uppercase tracking-widest font-bold hover:bg-primary/90">
                    Send Message
                  </Button>
                </form>
              </Form>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
