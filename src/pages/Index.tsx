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
              href="https://www.amazon.com/dp/B0GRWS499J"
              target="_blank"
              rel="noopener noreferrer"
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
                  Staff Sergeant Mike Mitchell arrives in Vietnam in March 1970 with 365 days left on his tour and the uneasy awareness that nothing has prepared him for what lies ahead. At twenty-two years old, he steps into the uncertainty of war as a newly promoted non-commissioned officer, soon bound for the dense triple-canopy jungles where infantrymen fight day by day.
                </p>
                <p>
                  Through Mitchell’s experiences, readers witness the demanding reality of infantry life, long patrols in oppressive heat, seventy-pound packs digging into shoulders, ambushes set in darkness, and the constant tension of moving through terrain where a single hidden tripwire can change everything.
                </p>
                <p>
                  Structured as a docu-novel, <em>See the Light, Kiss the Ground</em> shifts between Mitchell’s story and the major historical events unfolding during the same period. While soldiers struggle through the jungles of Vietnam, the world back home is marked by moments such as the Cambodia invasion, the Kent State shootings, and the My Lai trial.
                </p>
                <p>
                  The result is a grounded portrayal of the Vietnam War from the perspective of the men who fought it and captured the brotherhood formed in the field, the uncertainty of each mission, and the difficult realities soldiers carried with them when their tour finally ended.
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
              {
                title: "BROTHERHOOD IN THE FIELD",
                desc: "In the jungle, soldiers depend on each other for everything. Trust forms quickly between men who patrol together, share danger, and face the same uncertain tomorrow."
              },
              {
                title: "THE MORAL WEIGHT OF WAR",
                desc: "Combat leaves questions that do not end when the shooting stops. For Mitchell and the men beside him, the memories of what happened in the field remain long after the tour is over."
              },
              {
                title: "THE RANDOMNESS OF COMBAT",
                desc: "In Vietnam, fate could change in an instant. One soldier steps forward and continues walking, another never makes it home. War rarely follows logic or fairness."
              },
              {
                title: "YOUTH INTERRUPTED",
                desc: "At twenty-two, Mike Mitchell should be beginning adult life at home. Instead, he finds himself carrying a rifle through jungles thousands of miles away."
              },
              {
                title: "THE WAR AND THE HOME FRONT",
                desc: "While soldiers move through the jungles of Vietnam, life in America continues. Protests, political decisions, and cultural events unfold far from the men fighting the war."
              },
              {
                title: "A WAR NEARING ITS END",
                desc: "By 1970 many soldiers sensed the conflict was winding down, yet the danger remained. Patrols continued, missions went forward, and each day still carried real consequences."
              },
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
              365 Days and a Wake-Up
            </h2>
            <p className="text-secondary-foreground/80 font-mono text-sm leading-relaxed mb-8">
              The moment a soldier arrived in Vietnam, the countdown began: 365 days left on a one-year tour. In <em>See the Light, Kiss the Ground</em>, readers follow Staff Sergeant Mike Mitchell through the long months of 1970 as he moves from the uncertainty of arrival into the demanding reality of infantry life in the jungle.
            </p>
            <a
              href="https://www.amazon.com/dp/B0GRWS499J"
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
