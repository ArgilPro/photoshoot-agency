// To run this application, you would typically use a framework like Next.js or Create React App.
// For this self-contained example, all components are included within this single file.
// You would need to install the following dependencies:
// npm install react react-dom framer-motion react-intersection-observer tailwindcss-animate class-variance-authority clsx
"use client";
import React, { FC, HTMLAttributes, ReactNode, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// Note: cn, a helper for merging Tailwind classes, would need to be defined in your project.
// Example: import { type ClassValue, clsx } from "clsx"; import { twMerge } from "tailwind-merge";
// export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

// A simplified cn function for this standalone example
const cn = (...classes: (string | undefined | null | boolean)[]) => classes.filter(Boolean).join(' ');


// --- UI COMPONENTS (Normally in a 'components/ui' directory) ---

const Card: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div
    className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}
    {...props}
  />
);

const CardContent: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("p-6 pt-6", className)} {...props} />
);

// Updated Button to handle standard <a> tags for links.
const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, any>(({ className, variant, size, asChild = false, href, ...props }, ref) => {
    const Comp = href ? "a" : "button";
    const variants: any = {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
    };
    const sizes: any = {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
    };
    return (
        <Comp
            className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", variants[variant] || variants.default, sizes[size] || sizes.default, className)}
            href={href}
            ref={ref as any}
            {...props}
        />
    );
});
Button.displayName = "Button";


// --- CUSTOM COMPONENTS (Normally in a 'components' directory) ---

const ScrollAnimation: FC<{ children: ReactNode }> = ({ children }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const Header: FC = () => (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-sm md:px-6 shadow-md">
        <a href="/" className="flex items-center gap-3">
            <img src="/Logo.jpg" alt="Visje Pictures Logo" width={45} height={45} className="rounded-full" />
            <span className="text-xl font-bold text-gray-800">Premiums Pictures</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-gray-600">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">Gallery</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
        </nav>
        <Button href="#contact" className="hidden md:flex bg-slate-800 text-white hover:bg-slate-700">
            Book Now
        </Button>
    </header>
);

const Footer: FC = () => (
    <footer className="bg-gray-100 border-t">
        <div className="container mx-auto flex flex-col sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6">
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Premiums Pictures. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
            <a href="#" className="text-xs hover:underline underline-offset-4 text-gray-600">Terms of Service</a>
            <a href="#" className="text-xs hover:underline underline-offset-4 text-gray-600">Privacy Policy</a>
          </nav>
        </div>
    </footer>
);

const TestimonialCard: FC<{ quote: string; author: string; role: string }> = ({ quote, author, role }) => (
    <Card className="border-none shadow-none">
      <CardContent className="p-6 text-center">
        <blockquote className="text-lg md:text-xl italic text-gray-700 mb-4">"{quote}"</blockquote>
        <p className="font-semibold text-gray-800">{author}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </CardContent>
    </Card>
);

// --- MAIN PAGE COMPONENT (app/page.tsx) ---

const PhotoshootLandingPage: FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative h-[95vh] w-full flex items-center justify-center text-white">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
            poster="https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          >
            <source src="https://videos.pexels.com/video-files/853874/853874-hd_1920_1080_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute top-0 left-0 w-full h-full bg-black/60" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}>
                  <img
                    src="/Logo.jpg"
                    alt="Premiums Pictures Logo"
                    width={160}
                    height={160}
                    className="mb-6 rounded-full shadow-2xl border-4 border-white/50"
                  />
              </motion.div>
              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-shadow-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
                Capturing Life's Fleeting Moments.
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl max-w-3xl mb-8 font-light text-gray-200"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
                From fairytale weddings and intimate engagements to joyous birthdays and powerful corporate events, we immortalize the memories you'll cherish forever.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}>
                <Button size="lg" href="#gallery" className="bg-white text-black hover:bg-gray-200 shadow-lg transform hover:scale-105 transition-transform">
                  Explore Our Gallery
                </Button>
                <Button size="lg" variant="outline" href="#contact" className="border-white text-white hover:bg-white hover:text-black shadow-lg transform hover:scale-105 transition-transform">
                  Book a Consultation
                </Button>
              </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-slate-800 text-white">
            <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <ScrollAnimation>
                <div className="p-4">
                    <h3 className="text-5xl font-bold">500+</h3>
                    <p className="text-xl text-slate-300 mt-2">Satisfied Clients</p>
                </div>
                </ScrollAnimation>
                <ScrollAnimation>
                <div className="p-4">
                    <h3 className="text-5xl font-bold">50,000+</h3>
                    <p className="text-xl text-slate-300 mt-2">Photos Delivered</p>
                </div>
                </ScrollAnimation>
                <ScrollAnimation>
                <div className="p-4">
                    <h3 className="text-5xl font-bold">15+</h3>
                    <p className="text-xl text-slate-300 mt-2">Cities Served</p>
                </div>
                </ScrollAnimation>
            </div>
            </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24 px-4 md:px-6">
          <div className="container mx-auto">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Expertise</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[{
                    title: "Weddings",
                    img: "/wedding.jpg"
                }, {
                    title: "Engagements",
                    img: "/engagement.jpg"
                }, {
                    title: "Holidays",
                    img: "/holiday.jpg"
                }, {
                    title: "National Events",
                    img: "https://images.pexels.com/photos/1181317/pexels-photo-1181317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                }].map((service, index) => (
                    <ScrollAnimation key={index}>
                        <div className="text-center group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-lg">
                                <img src={service.img} alt={service.title} width={400} height={300} className="rounded-lg w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <h3 className="text-2xl font-semibold mt-6 text-gray-700">{service.title}</h3>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
          </div>
        </section>

        {/* Birthday Section */}
        <section id="gallery" className="py-16 md:py-24 px-4 md:px-6 bg-gray-50 overflow-hidden">
          <div className="container mx-auto">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Unforgettable Birthdays</h2>
              <p className="text-center max-w-2xl mx-auto text-gray-600 mb-12">Celebrating another year of life is special. We're here to capture the laughter, joy, and cake-filled moments.</p>
            </ScrollAnimation>
            <div className="flex justify-center items-start flex-wrap -mx-4">
                <ScrollAnimation>
                    <div className="w-full md:w-auto p-4">
                        <img src="/birthday1.jpg" alt="Birthday celebration with a bouquet" width={400} height={500} className="rounded-xl object-cover shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                    </div>
                </ScrollAnimation>
                <ScrollAnimation>
                    <div className="w-full md:w-auto p-4 mt-0 md:mt-16">
                        <img src="/birthday2.jpg" alt="Woman enjoying a birthday cake" width={400} height={500} className="rounded-xl object-cover shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                    </div>
                </ScrollAnimation>
                <ScrollAnimation>
                    <div className="w-full md:w-auto p-4">
                        <img src="/birthday3.jpg" alt="Happy woman with a large bouquet of pink roses" width={400} height={500} className="rounded-xl object-cover shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                    </div>
                </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 md:py-24 px-4 md:px-6">
          <div className="container mx-auto">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Clients Say</h2>
            </ScrollAnimation>
            <ScrollAnimation>
              <div className="w-full max-w-4xl mx-auto">
                <TestimonialCard
                    quote="The moments they captured were magical. We couldn't be happier with our wedding photos! The team was so professional and made us feel at ease throughout the day."
                    author="The Smiths"
                    role="Wedding Client"
                  />
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 px-4 md:px-6 bg-slate-800 text-white">
          <div className="container mx-auto max-w-3xl text-center">
              <ScrollAnimation>
                <h2 className="text-4xl font-bold mb-4">Ready to Capture Your Memories?</h2>
                <p className="text-lg mb-8 text-slate-300">We'd love to hear about your special occasion. Contact us today to book your session or to ask any questions you may have. Let's create something beautiful together.</p>
                <Button size="lg" className="bg-white text-slate-800 hover:bg-gray-200 transform hover:scale-105 transition-transform">Contact Us Now</Button>
              </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PhotoshootLandingPage;
