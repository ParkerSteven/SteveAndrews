import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import TypewriterText from "../components/TypewriterText";
import bookCover from "@/assets/book-cover.png";
import heroImage from "@/assets/hero-helicopter.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/70" />
        {/* Vignette */}
        <div className="absolute inset-0 vignette" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-stencil text-5xl sm:text-7xl lg:text-8xl text-primary text-shadow-war leading-none mb-4"
          >
            See The Light,
            <br />
            Kiss The Ground
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-stencil text-xl sm:text-2xl text-khaki tracking-widest mb-8"
          >
            A Docu-Novel of the Vietnam War
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="font-stencil text-lg text-dust tracking-wider mb-12"
          >
            By Steve Andrews
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#order"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground font-stencil text-lg tracking-wider hover:bg-rust-light transition-colors duration-300"
            >
              Order The Book
            </a>
            <Link
              to="/about-book"
              className="inline-block px-8 py-3 border border-primary text-primary font-stencil text-lg tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              Read More
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-5 h-8 border border-primary/50 rounded-full flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-primary/70 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <blockquote className="font-typewriter text-lg sm:text-xl text-secondary-foreground italic leading-relaxed">
              <TypewriterText
                text={`"A young American goes to war. Authentic. Extraordinary. Compelling. Different from any war story I've ever read."`}
                speed={30}
                startDelay={500}
              />
            </blockquote>
            <p className="mt-6 text-dust text-sm font-mono">
              — Morton Dean, CBS News correspondent who reported from Vietnam during the war
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Book Preview Section */}
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="flex justify-center">
                <img
                  src={bookCover}
                  alt="See The Light, Kiss The Ground - Book Cover"
                  className="w-72 sm:w-80 shadow-2xl shadow-background/50"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h2 className="font-stencil text-3xl sm:text-4xl text-primary mb-6">
                The Story
              </h2>
              <div className="space-y-4 text-foreground/80 font-mono text-sm leading-relaxed">
                <p>
                  Staff Sergeant Mike Mitchell arrives in Vietnam on March 4, 1970, with 355 days left on his tour and raw terror in his gut. He's 21 years old and completely unprepared for what awaits in the triple-canopy jungle.
                </p>
                <p>
                  Through Mitchell's eyes, readers experience the brutal reality of infantry life: humping 70-pound packs through suffocating heat, setting ambushes in pitch-black darkness, and counting down every excruciating day until going home.
                </p>
                <p>
                  This innovative docu-novel alternates between Mitchell's combat narrative and real historical events—Nixon's Cambodia invasion, the Kent State massacre, the My Lai trial—showing the devastating disconnect between war zone and home front.
                </p>
              </div>
              <Link
                to="/about-book"
                className="inline-block mt-6 text-accent font-stencil tracking-wider hover:text-rust-light transition-colors"
              >
                Learn More →
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-24 bg-muted grain-overlay">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl sm:text-4xl text-primary text-center mb-16">
              Core Themes
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Brotherhood Under Fire", desc: "The unbreakable bonds forged in combat—the only certainty in chaos is the soldier beside you." },
              { title: "Moral Injury", desc: "Beyond PTSD—the spiritual wound of killing, surviving, and questioning everything you've done." },
              { title: "The Randomness of Death", desc: "Survival depended on luck, not skill. The soldier next to you catches the bullet. You don't." },
              { title: "Youth Stolen", desc: "At 21, Mitchell should be in college. Instead, he's fighting in jungles 8,000 miles from home." },
              { title: "The Disconnect", desc: "While soldiers fight for survival, America protests, watches movies, and celebrates Earth Day." },
              { title: "The Futility", desc: "By 1970, most soldiers knew the war was lost. They fought anyway, knowing each death was more pointless." },
            ].map((theme, i) => (
              <ScrollReveal key={theme.title} delay={i * 0.1}>
                <div className="p-6 bg-card border border-border hover:border-olive-light transition-colors duration-300">
                  <h3 className="font-stencil text-xl text-accent mb-3">{theme.title}</h3>
                  <p className="text-muted-foreground text-sm font-mono leading-relaxed">{theme.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="order" className="py-24 bg-secondary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl sm:text-4xl text-primary mb-6">
              355 Days and a Wake-Up
            </h2>
            <p className="text-secondary-foreground/80 font-mono text-sm leading-relaxed mb-8">
              Available in trade paperback, eBook, and audiobook. 
              57 chapters. 650 pages. One soldier's truth, 50 years in the making.
            </p>
            <a
              href="https://www.amazon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-accent text-accent-foreground font-stencil text-xl tracking-wider hover:bg-rust-light transition-colors duration-300"
            >
              Order Now
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
