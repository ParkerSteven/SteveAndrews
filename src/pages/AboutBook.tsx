import ScrollReveal from "../components/ScrollReveal";
import combatScene from "@/assets/combat-scene.jpg";

const timelineEvents = [
  { date: "March 4, 1970", event: "Mitchell arrives in Vietnam — 355 days and a wake-up", days: "355" },
  { date: "April 22, 1970", event: "First Earth Day celebrated across America", days: "306" },
  { date: "April 30, 1970", event: "Nixon announces Cambodia invasion", days: "298" },
  { date: "May 4, 1970", event: "Kent State Massacre — 4 students killed by National Guard", days: "294" },
  { date: "May 15, 1970", event: "Jackson State killings — 2 students killed", days: "283" },
  { date: "September 18, 1970", event: "Jimi Hendrix dies at 27", days: "157" },
  { date: "October 4, 1970", event: "Janis Joplin dies at 27", days: "141" },
  { date: "January 1971", event: "Mitchell sees the light, kisses the ground", days: "0" },
];

const AboutBook = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${combatScene})` }}
        />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 vignette" />
        <div className="relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="font-stencil text-5xl sm:text-7xl text-primary text-shadow-war mb-4">
              About The Book
            </h1>
            <p className="font-stencil text-xl text-khaki tracking-widest">
              A Docu-Novel of the Vietnam War
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Summary */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-8">The Story</h2>
            <div className="space-y-5 text-foreground/80 font-mono text-sm leading-relaxed">
              <p>
                "See The Light, Kiss The Ground" is a captivating account of one man's experience during the Vietnam War, blending both real and fictional elements into a powerful narrative. The protagonist, Mitchell, alongside his comrades, navigates the brutal terrain of the war in 1970.
              </p>
              <p>
                The book's innovative "docu-novel" structure alternates between Mitchell's combat narrative and "Elsewhere That Day" chapters documenting what happened on the same dates: Nixon's Cambodia invasion, the Kent State massacre, the Jackson State killings, Apollo 13's drama, Earth Day's birth, Muhammad Ali's return to boxing, and the deaths of Janis Joplin and Jimi Hendrix.
              </p>
              <p>
                The contrast is devastating. While Mitchell's platoon sweats through elephant grass hunting for tripwires, college students protest the war. While his buddies bleed out waiting for dustoff helicopters, Americans watch Patton in air-conditioned theaters. The juxtaposition shows the profound disconnect between those fighting the war and those living normal lives back home.
              </p>
              <p>
                This isn't sanitized war fiction. Andrews writes with the authority of someone who was there, drawing from 41 letters he sent home during his tour and 65 pages of notes written immediately after returning. The details are vivid because they're real.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Details */}
      <section className="py-24 bg-muted grain-overlay">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-12 text-center">Field Report</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Chapters", value: "57" },
              { label: "Pages", value: "~650" },
              { label: "Words", value: "~200,000" },
              { label: "Years to Write", value: "8+" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="text-center p-6 bg-card border border-border">
                  <p className="font-stencil text-4xl text-accent mb-2">{item.value}</p>
                  <p className="text-muted-foreground font-stencil text-sm tracking-wider">{item.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-12 text-center">
              The Countdown
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-olive-light/40" />

            <div className="space-y-8">
              {timelineEvents.map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="relative pl-12 sm:pl-20">
                    {/* Dot */}
                    <div className="absolute left-3 sm:left-7 top-1.5 w-3 h-3 bg-accent border border-accent rounded-full" />

                    <div className="military-border p-4 bg-card">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span className="font-stencil text-sm text-accent whitespace-nowrap">
                          Days Left: {item.days}
                        </span>
                        <span className="text-dust text-xs font-mono">{item.date}</span>
                      </div>
                      <p className="text-foreground/80 font-mono text-sm mt-2">{item.event}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-12 text-center">
              Core Themes
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "The Randomness of Death", desc: "Survival often depended on luck, not skill. This randomness haunts survivors with existential questions about why they lived." },
              { title: "Moral Injury Beyond PTSD", desc: "Not just trauma from what you experienced, but the spiritual wound from what you did, who you became, the fact you survived when others didn't." },
              { title: "Brotherhood Under Fire", desc: "The only certainty in chaos is the soldier beside you. Combat creates bonds normal life can't match." },
              { title: "The Impossibility of Telling It", desc: "Letters home sanitize. The truth seems unspeakable. Some experiences resist telling until time and craft align." },
            ].map((theme, i) => (
              <ScrollReveal key={theme.title} delay={i * 0.1}>
                <div className="p-6 bg-card border border-border">
                  <h3 className="font-stencil text-xl text-accent mb-3">{theme.title}</h3>
                  <p className="text-muted-foreground text-sm font-mono leading-relaxed">{theme.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparisons */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <p className="font-typewriter text-foreground/70 text-sm italic leading-relaxed">
              "For readers of Tim O'Brien, Karl Marlantes, and Philip Caputo—this is Vietnam War literature that honors both the grunt in the jungle and the historical moment that sent him there."
            </p>
            <div className="section-divider mt-8" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutBook;
