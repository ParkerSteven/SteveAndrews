import ScrollReveal from "../components/ScrollReveal";
import camoTexture from "@/assets/camo-texture.jpg";
import authorImage from "@/assets/steveandrews.png";

const AboutAuthor = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${camoTexture})` }}
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <img
            src={authorImage}
            alt="Steve Andrews"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mb-4 object-cover border-4 border-primary"
          />
          <ScrollReveal>
            <h1 className="font-stencil text-4xl sm:text-6xl text-primary text-shadow-war mb-2">
              About the Author
            </h1>
            <p className="font-stencil text-lg sm:text-xl text-khaki tracking-widest">
              Steve Andrews – Vietnam Veteran, 1970
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Bio */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-8">The Soldier Behind the Story</h2>
            <div className="space-y-5 text-foreground/80 font-mono text-sm leading-relaxed">
              <p>
                Steve Andrews served in Vietnam in 1970 with the 4th Battalion, 3rd Regiment, 11th Brigade of the Americal Division, operating from Firebase San Juan Hill. As an infantry soldier, he experienced firsthand the demanding conditions and responsibilities faced by those serving on the ground.
              </p>
              <p>
                During his tour, Andrews wrote 41 letters home describing daily life in the field. After returning, he also recorded 65 pages of notes and  on what he had experienced. These writings later became the foundation for See the Light, Kiss the Ground.
              </p>
              <p>
                In the years following the war, Andrews made several attempts to turn those experiences into a book. Only much later, with time, distance, and a clearer perspective was he able to shape them into the story presented here. The result is a work that draws directly from lived experience while placing one soldier’s tour within the broader historical moment of the Vietnam War.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-24 bg-muted grain-overlay">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-12 text-center">
              SERVICE RECORD
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { label: "UNIT", value: "4th Battalion, 3rd Regiment, 11th Brigade" },
              { label: "DIVISION", value: "Americal Division" },
              { label: "FIREBASE", value: "San Juan Hill" },
              { label: "TOUR", value: "Vietnam — 1970" },
              { label: "LETTERS HOME", value: "41 letters written during the tour" },
              { label: "POST-WAR NOTES", value: "65 pages recorded shortly after returning from Vietnam" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.08}>
                <div className="p-5 bg-card border border-border">
                  <p className="font-stencil text-sm text-accent tracking-wider mb-1">{item.label}</p>
                  <p className="text-foreground font-mono text-sm">{item.value}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why I Wrote This Book */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-8">WHY I WROTE THIS BOOK ?</h2>
            <div className="space-y-5 text-foreground/80 font-mono text-sm leading-relaxed">
              <p>
                The purpose of this book is to record the experience of infantry soldiers who fought in Vietnam in 1970, and also preserving a ground-level account before those memories disappear with time. It also seeks to show the difference between what soldiers faced in the field and what was happening back home in the United States during the same period. The story honors the men who served, including those who did not return.
              </p>
              <p>
                At the same time, the book reflects on the lasting questions that can follow combat, how soldiers understand what they experienced and how those memories shape life after the war. For younger readers who know Vietnam mainly through textbooks, films, or brief summaries, the goal is to provide a clearer sense of what daily life in that conflict looked like from the perspective of those who were there.
              </p>
              <p>
                More than fifty years after returning home, Steve Andrews completed the book he had long intended to write, drawn on his own service, letters written during his tour, and reflections recorded soon after the war.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-secondary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-8">MISSION & PURPOSE</h2>
            <p className="text-secondary-foreground/80 font-mono text-sm leading-relaxed mb-6">
              Steve Andrews wrote See the Light, Kiss the Ground to preserve the experiences of the soldiers who served in Vietnam and to present those memories with honesty and care. Drawing from his own service and the letters he wrote during his tour, the book offers a ground-level perspective of the war while helping readers understand the challenges soldiers faced both during their service and afterward.
            </p>
            <p className="font-typewriter text-foreground/60 italic text-sm">
              “War is, at best, barbarism. Its glory is all moonshine.”
            </p>
            <p className="text-dust text-xs mt-2 font-mono">— William Tecumseh Sherman</p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutAuthor;
