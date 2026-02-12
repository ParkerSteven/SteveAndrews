import ScrollReveal from "../components/ScrollReveal";
import camoTexture from "@/assets/camo-texture.jpg";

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
        <div className="relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="font-stencil text-5xl sm:text-7xl text-primary text-shadow-war mb-4">
              About The Author
            </h1>
            <p className="font-stencil text-xl text-khaki tracking-widest">
              Steve Andrews — Vietnam Veteran, 1970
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
                Steve Andrews served in Vietnam in 1970 with the 4th Battalion, 3rd Regiment, 11th Brigade, Americal Division, stationed at Firebase San Juan Hill. He was a combat infantry soldier—a grunt—who experienced the brutal reality of the war firsthand.
              </p>
              <p>
                During his tour, Andrews wrote 41 letters home and, immediately after returning, composed 65 pages of raw notes about his experience. These documents would become the foundation for "See The Light, Kiss The Ground," though it would take more than 50 years before he could finally give them form.
              </p>
              <p>
                Andrews tried writing this book immediately after returning in 1971 and couldn't. He wanted to create something like Catch-22 or Slaughterhouse-Five, tried for four years, failed, and gave up. It was only decades later—with the perspective of distance, life experience, and craft development—that the book he always needed to write finally emerged.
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
              Service Record
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { label: "Unit", value: "4th Battalion, 3rd Regiment, 11th Brigade" },
              { label: "Division", value: "Americal Division" },
              { label: "Firebase", value: "San Juan Hill" },
              { label: "Tour", value: "1970" },
              { label: "Letters Home", value: "41 letters during tour" },
              { label: "Post-War Notes", value: "65 pages written immediately after return" },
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
            <h2 className="font-stencil text-3xl text-primary mb-8">Why I Wrote This Book</h2>
            <div className="space-y-5 text-foreground/80 font-mono text-sm leading-relaxed">
              <p>
                The purpose of this book is to document the authentic grunt experience of Vietnam combat in 1970—preserving the reality before it's lost to time.
              </p>
              <p>
                It bridges the disconnect between what soldiers experienced in Vietnam and what Americans experienced at home during the same period. It honors those who served, particularly the 58,000+ who died and those who carry moral injury from their service.
              </p>
              <p>
                It confronts moral injury honestly—the guilt of survival, of killing, of things done under orders, of returning when others didn't. And it aims to educate younger generations who know Vietnam only through textbooks or movies, giving them ground-level truth of what war actually felt like.
              </p>
              <p>
                After 50 years, Andrews needed to complete the journey—to write the book he couldn't write when he first returned but always burned to create.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-secondary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-stencil text-3xl text-primary mb-8">Mission & Advocacy</h2>
            <p className="text-secondary-foreground/80 font-mono text-sm leading-relaxed mb-6">
              Steve Andrews is dedicated to honoring Vietnam veterans and ensuring their stories are told truthfully. Through this book and his public speaking, he advocates for veteran recognition, confronts the lasting effects of moral injury, and works to bridge the gap between those who served and those who didn't.
            </p>
            <p className="font-typewriter text-foreground/60 italic text-sm">
              "War is, at best, barbarism. Its glory is all moonshine."
            </p>
            <p className="text-dust text-xs mt-2 font-mono">— William Tecumseh Sherman</p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutAuthor;
