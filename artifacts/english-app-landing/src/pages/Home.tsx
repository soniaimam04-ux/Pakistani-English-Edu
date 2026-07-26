import { motion } from "framer-motion";
import { 
  Play, 
  Star, 
  MessageCircle, 
  Briefcase, 
  Mic, 
  CheckCircle2
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="font-display font-bold text-white text-lg leading-none mt-0.5">B</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-primary">Bolly English</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#features" className="text-foreground/80 hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-primary transition-colors">How it works</a>
            <a href="#testimonials" className="text-foreground/80 hover:text-primary transition-colors">Reviews</a>
            <a href="#pricing" className="text-foreground/80 hover:text-primary transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#download" className="hidden sm:flex px-6 py-2.5 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5">
              Download Free
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 overflow-hidden relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-primary font-bold text-sm mb-6 border border-secondary/30">
                <span className="flex h-2 w-2 rounded-full bg-secondary"></span>
                Made for Pakistan
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-foreground font-display">
                Speak English with <span className="text-primary relative inline-block">
                  Confidence
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                  </svg>
                </span>.
              </motion.h1>
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-8 leading-relaxed">
                From answering interview questions to everyday bazaar conversations. Learn practical English in Urdu, designed for your daily life.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center gap-4">
                <a href="#download" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 flex items-center justify-center gap-2">
                  <Play className="w-5 h-5 fill-current" />
                  Start Learning Free
                </a>
                <p className="text-sm font-medium text-muted-foreground px-4">No credit card needed.</p>
              </motion.div>

              <motion.div variants={fadeIn} className="mt-12 flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm">H</div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">A</div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">S</div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-foreground flex items-center justify-center text-background font-bold text-sm">M</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-secondary">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-sm font-semibold mt-0.5">Loved by 500,000+ learners</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative lg:ml-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl -rotate-3 scale-[1.02] -z-10"></div>
              <img 
                src="/assets/hero.jpg" 
                alt="Pakistani student using smartphone" 
                className="rounded-3xl shadow-2xl w-full max-w-lg object-cover aspect-[4/5] border border-border/50"
              />
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-10 bg-background/90 backdrop-blur p-4 rounded-2xl shadow-xl border border-border flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <span className="font-bold text-xl">آ</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Urdu to English</p>
                  <p className="font-bold text-sm">Instant translation</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-12 bg-primary text-primary-foreground border-y border-primary-border/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary-foreground/10 text-center">
              <div>
                <h3 className="text-4xl md:text-5xl font-extrabold font-display mb-2 text-secondary">500k+</h3>
                <p className="font-medium text-primary-foreground/80">Active Learners</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-extrabold font-display mb-2 text-secondary">50+</h3>
                <p className="font-medium text-primary-foreground/80">Cities in Pakistan</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-extrabold font-display mb-2 text-secondary">4.8</h3>
                <p className="font-medium text-primary-foreground/80">App Store Rating</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-extrabold font-display mb-2 text-secondary">10M+</h3>
                <p className="font-medium text-primary-foreground/80">Lessons Completed</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-secondary font-bold tracking-wide uppercase text-sm mb-3">Why Bolly English?</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-6">Not just grammar.<br/>Real-life conversations.</h3>
              <p className="text-lg text-muted-foreground">
                Forget boring textbooks. We teach you exactly what to say at a job interview, in a client meeting, or at the local bazaar.
              </p>
            </div>

            <div className="space-y-24">
              {/* Feature 1 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="order-2 md:order-1"
                >
                  <div className="w-14 h-14 bg-secondary/20 text-secondary rounded-2xl flex items-center justify-center mb-6">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-3xl font-bold mb-4">Learn in Urdu. Speak in English.</h4>
                  <p className="text-lg text-muted-foreground mb-6">
                    We explain complex English concepts in simple, natural Urdu. It feels like learning from a friend over a cup of chai, not a strict teacher.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Bite-sized 5-minute daily lessons
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Audio explanations in native accents
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Focus on meaning, not just rules
                    </li>
                  </ul>
                </motion.div>
                <div className="order-1 md:order-2 relative">
                  <div className="absolute inset-0 bg-secondary/10 rounded-3xl rotate-3"></div>
                  <img src="/assets/feature-chai.jpg" alt="Learning with Chai" className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-square" />
                </div>
              </div>

              {/* Feature 2 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/10 rounded-3xl -rotate-3"></div>
                  <img src="/assets/feature-bazaar.jpg" alt="Pakistani Bazaar" className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-square" />
                </div>
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <h4 className="text-3xl font-bold mb-4">Master job interviews & business.</h4>
                  <p className="text-lg text-muted-foreground mb-6">
                    Unlock new career opportunities. Practice specific scenarios like introducing yourself, asking for a raise, or speaking to international clients.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Resume building vocabulary
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Mock interview simulations
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Professional email templates
                    </li>
                  </ul>
                </motion.div>
              </div>

              {/* Feature 3 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="order-2 md:order-1"
                >
                  <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6">
                    <Mic className="w-7 h-7" />
                  </div>
                  <h4 className="text-3xl font-bold mb-4">Fix your pronunciation without judgment.</h4>
                  <p className="text-lg text-muted-foreground mb-6">
                    Speak into your phone and get instant feedback. Our AI is trained specifically to understand and correct common Pakistani pronunciation mistakes.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Private, stress-free practice
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Syllable-by-syllable feedback
                    </li>
                    <li className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Accent reduction tips
                    </li>
                  </ul>
                </motion.div>
                <div className="order-1 md:order-2 relative">
                  <div className="absolute inset-0 bg-accent/10 rounded-3xl rotate-3"></div>
                  <img src="/assets/feature-voice.jpg" alt="Voice Practice" className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-square" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-24 px-6 bg-muted/50 border-y border-border">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-extrabold mb-4">Your journey to fluency</h2>
              <p className="text-lg text-muted-foreground">Just 10 minutes a day is all it takes to start seeing results.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-3xl shadow-sm border border-border relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 font-display group-hover:scale-110 transition-transform">1</div>
                <h4 className="text-xl font-bold mb-3">Take the placement test</h4>
                <p className="text-muted-foreground">We assess your current level to ensure you start exactly where you need to—no wasting time on what you already know.</p>
              </div>
              
              <div className="bg-background p-8 rounded-3xl shadow-sm border border-border relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center text-2xl font-bold mb-6 font-display group-hover:scale-110 transition-transform">2</div>
                <h4 className="text-xl font-bold mb-3">Learn daily vocabulary</h4>
                <p className="text-muted-foreground">Master words and phrases that you'll actually use. We prioritize high-frequency vocabulary for rapid improvement.</p>
              </div>

              <div className="bg-background p-8 rounded-3xl shadow-sm border border-border relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 font-display group-hover:scale-110 transition-transform">3</div>
                <h4 className="text-xl font-bold mb-3">Practice speaking aloud</h4>
                <p className="text-muted-foreground">Use our AI voice recognition to perfect your pronunciation and build muscle memory for speaking English naturally.</p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 max-w-3xl mx-auto">
              Stories from our proud learners
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:-translate-y-1 transition-transform duration-300">
                <div className="flex gap-1 text-secondary mb-6">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-lg font-medium mb-8 leading-relaxed">
                  "I always felt shy speaking English in my university classes. Bolly English helped me practice alone until I felt confident enough to raise my hand."
                </p>
                <div className="flex items-center gap-4">
                  <img src="/assets/testimonial-1.jpg" alt="Student" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold">Hamza A.</h5>
                    <p className="text-sm text-muted-foreground">Student, Lahore</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:-translate-y-1 transition-transform duration-300">
                <div className="flex gap-1 text-secondary mb-6">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-lg font-medium mb-8 leading-relaxed">
                  "Working in a hospital means dealing with doctors and patients in English. The medical vocabulary module was a game changer for my daily shifts."
                </p>
                <div className="flex items-center gap-4">
                  <img src="/assets/testimonial-2.jpg" alt="Nurse" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold">Ayesha K.</h5>
                    <p className="text-sm text-muted-foreground">Nurse, Karachi</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:-translate-y-1 transition-transform duration-300">
                <div className="flex gap-1 text-secondary mb-6">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-lg font-medium mb-8 leading-relaxed">
                  "I expanded my business and now I talk to suppliers in China. My English is broken but they understand me now. This app gave me courage."
                </p>
                <div className="flex items-center gap-4">
                  <img src="/assets/testimonial-3.jpg" alt="Shopkeeper" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold">Tariq M.</h5>
                    <p className="text-sm text-muted-foreground">Business Owner, Peshawar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="py-24 px-6 bg-primary text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-extrabold mb-4">Simple, honest pricing</h2>
              <p className="text-lg text-primary-foreground/80">Start for free. Upgrade when you're ready to accelerate your learning.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Tier */}
              <div className="bg-white text-foreground rounded-3xl p-8 md:p-10 shadow-xl border border-border">
                <h3 className="text-2xl font-bold mb-2">Basic</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-extrabold">Rs. 0</span>
                  <span className="text-muted-foreground font-medium">/forever</span>
                </div>
                <p className="text-muted-foreground mb-8">Perfect for getting started and learning the basics.</p>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> 1 lesson per day
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Basic vocabulary
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Standard audio quality
                  </li>
                </ul>

                <a href="#download" className="block w-full py-4 text-center rounded-full border-2 border-border font-bold hover:bg-muted transition-colors">
                  Start Free
                </a>
              </div>

              {/* Premium Tier */}
              <div className="bg-secondary text-secondary-foreground rounded-3xl p-8 md:p-10 shadow-xl relative scale-100 md:scale-105 transform border-4 border-white/20">
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-white text-primary px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider shadow-sm">
                  Most Popular
                </div>
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-extrabold">Rs. 499</span>
                  <span className="text-secondary-foreground/70 font-medium">/month</span>
                </div>
                <p className="text-secondary-foreground/80 mb-8">Unlock everything you need to become fluent faster.</p>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 fill-white text-secondary" /> Unlimited lessons
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 fill-white text-secondary" /> AI voice analysis
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 fill-white text-secondary" /> Real-life scenario modules
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 fill-white text-secondary" /> Offline mode
                  </li>
                </ul>

                <a href="#download" className="block w-full py-4 text-center rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-1">
                  Start 7-Day Free Trial
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="download" className="py-32 px-6 relative overflow-hidden">
          {/* Background image overlay */}
          <div className="absolute inset-0 z-0">
            <img src="/assets/cta-bg.jpg" alt="Background pattern" className="w-full h-full object-cover opacity-10" />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">Your future is waiting.</h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join half a million Pakistanis changing their lives, careers, and confidence with Bolly English.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-bold text-lg hover:bg-foreground/90 transition-transform hover:-translate-y-1">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.59-.72 2.11.08 3.5.94 4.41 2.24-1.8.98-2.31 2.94-1.29 4.42 1 1.48 2.76 2.05 3.82 1.63-.52 1.54-1.6 3.14-2.53 4.26a19.78 19.78 0 0 1-3.08 3.34zm-5.06-13.4c-.06-1.52.88-2.92 2.1-3.64 1.12-1.38 3.12-1.29 3.17.2-.07 1.55-.89 2.9-2.08 3.65-1.12 1.34-3.14 1.25-3.19-.21z"/></svg>
                Download for iOS
              </a>
              <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-bold text-lg hover:bg-foreground/90 transition-transform hover:-translate-y-1">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186c-.164-.176-.26-.414-.26-.686V2.5c0-.272.096-.51.26-.686zM14.544 12.752l2.368 2.368-11.455 6.613 9.087-8.981zm.752-.752l3.411-3.411c.42-.42 1.101-.42 1.521 0 .205.205.318.477.318.767v10.368c0 .29-.113.562-.318.767-.42.42-1.101.42-1.521 0l-3.411-3.411zm-.752-.752l-9.087-8.981 11.455 6.613-2.368 2.368z"/></svg>
                Get it on Android
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground font-medium">Free to download. Premium available.</p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-foreground text-background/80 py-16 px-6 border-t border-white/10 relative overflow-hidden">
        {/* Subtle geometric pattern in footer background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="font-display font-bold text-white text-lg leading-none mt-0.5">B</span>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">Bolly English</span>
            </div>
            <p className="max-w-sm mb-6 leading-relaxed">
              Empowering millions of Pakistanis to speak English with confidence. From the bazaar to the boardroom, we're with you.
            </p>
            <div className="flex items-center gap-4 text-white">
              <a href="#" className="hover:text-primary transition-colors">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Product</h5>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Download App</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Company</h5>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Bolly English. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Crafted in Lahore, Pakistan.</p>
        </div>
      </footer>
    </div>
  );
}