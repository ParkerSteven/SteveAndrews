import ScrollReveal from "../components/ScrollReveal";
import combatScene from "@/assets/combat-scene.jpg";

const timelineEvents = [
  { date: "March 4, 1970", event: "Mitchell arrives in Vietnam — 365 days and a wake-up", days: "365" },
  { date: "April 22, 1970", event: "First Earth Day celebrated across America", days: "306" },
  { date: "April 30, 1970", event: "President Nixon announces the Cambodia invasion", days: "298" },
  { date: "May 4, 1970", event: "Kent State shootings — four students killed by the National Guard", days: "294" },
  { date: "May 15, 1970", event: "Jackson State shootings — two students killed", days: "283" },
  { date: "September 18, 1970", event: "Musician Jimi Hendrix dies at age 27", days: "157" },
  { date: "October 4, 1970", event: "Singer Janis Joplin dies at age 27", days: "141" },
  { date: "January 1971", event: "Mitchell returns home — sees the light, kisses the ground", days: "0" },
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
              A docu- novel of the Vietnam war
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
                See the Light, Kiss the Ground follows Staff Sergeant Mike Mitchell and the men around him during the Vietnam War in 1970. Through Mitchell’s experiences, readers see the demanding reality of infantry life, long patrols through dense jungle, the constant threat of hidden dangers, and the reliance soldiers place on the men beside them.
              </p>
              <p>
                The book is written as a docu-novel and combines Mitchell’s combat narrative with “Elsewhere That Day” chapters that describe real historical events unfolding at the same time. While soldiers operate in the jungles of Vietnam, the world back home is shaped by moments such as the Cambodia invasion, the Kent State and Jackson State shootings, the My Lai trial, and other events that defined the era.
              </p>
              <p>
                This structure highlights the distance between those fighting the war and the society watching it from afar. The story captures both the daily realities faced by soldiers in the field and the larger historical moment that surrounded their experience. Drawing from the author’s own service and the letters he sent home during his tour, the novel presents a grounded portrayal of the Vietnam War that focuses on the men who served, the challenges they faced, and the memories that followed them long after their tour ended.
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {[
              { label: "CHAPTERS", value: "57" },
              { label: "PAGES", value: "435" },
              { label: "WORDS", value: "154,000" },
              { label: "YEARS OF RESEARCH AND WRITING", value: "8+" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="h-full text-center p-6 bg-card border border-border flex flex-col justify-center">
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
              THE COUNTDOWN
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
                      <div>
                        <p className="font-stencil text-sm text-accent">
                          DAYS LEFT: {item.days} {item.date}
                        </p>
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
              CORE THEMES
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "THE RANDOMNESS OF COMBAT",
                desc: "In Vietnam, outcomes mostly came down to chance. A patrol could change in an instant, leaving soldiers to wrestle with why one man returned while another did not."
              },
              {
                title: "THE AFTERMATH OF WAR",
                desc: "Combat leaves questions that follow soldiers long after the tour ends. The memories of what happened in the field remain part of the life that comes afterward."
              },
              {
                title: "BROTHERHOOD IN THE FIELD",
                desc: "In the jungle, soldiers rely on the men beside them. Shared danger and long patrols create bonds that few experiences outside combat can match."
              },
              {
                title: "THE CHALLENGE OF TELLING THE STORY",
                desc: "Letters sent home rarely captured the full reality of war. For many veterans, it takes years and sometimes decades before the experiences can be put into words."
              },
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
