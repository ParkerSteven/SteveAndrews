import { useState, FormEvent } from "react";
import ScrollReveal from "../components/ScrollReveal";
import { Mail, MessageSquare, Mic } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/mail.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setError(result.message || "Unable to send your message. Please try again later.");
      }
    } catch (err) {
      setError("Unable to send your message. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center bg-muted grain-overlay">
        <div className="relative z-10 text-center px-4">
          <ScrollReveal>
            <h1 className="font-stencil text-5xl sm:text-7xl text-primary text-shadow-war mb-4">
              Want to be in touch?
            </h1>
            <p className="font-stencil text-xl text-khaki tracking-widest">
              Fill the form
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ScrollReveal>
              <h2 className="font-stencil text-2xl text-primary mb-8">Send A Message</h2>

              {submitted ? (
                <div className="p-8 bg-card border border-olive-light text-center">
                  <p className="font-stencil text-xl text-primary mb-2">Message Received</p>
                  <p className="text-muted-foreground font-mono text-sm">
                    Thank you for reaching out. We'll respond as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error ? (
                    <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                      {error}
                    </div>
                  ) : null}

                  {[
                    { name: "name" as const, label: "Name", type: "text" },
                    { name: "email" as const, label: "Email", type: "email" },
                    { name: "subject" as const, label: "Subject", type: "text" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block font-stencil text-sm text-primary tracking-wider mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required
                        value={formData[field.name]}
                        onChange={(e) =>
                          setFormData({ ...formData, [field.name]: e.target.value })
                        }
                        className="w-full bg-input border border-border text-foreground font-mono text-sm p-3 focus:outline-none focus:border-primary transition-colors"
                        aria-label={field.label}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block font-stencil text-sm text-primary tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-input border border-border text-foreground font-mono text-sm p-3 focus:outline-none focus:border-primary transition-colors resize-none"
                      aria-label="Message"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-accent text-accent-foreground font-stencil text-lg tracking-wider hover:bg-rust-light transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.2}>
              <h2 className="font-stencil text-2xl text-primary mb-8">Direct Contact</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 bg-card border border-border">
                  <Mail className="text-accent mt-0.5 shrink-0" size={20} />
                  <div>
                    <p className="font-stencil text-sm text-primary tracking-wider mb-1">Email</p>
                    <a
                      href="mailto:info@seelightkissground.com"
                      className="text-muted-foreground font-mono text-sm hover:text-primary transition-colors"
                    >
                      info@seelightkissground.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-card border border-border">
                  <Mic className="text-accent mt-0.5 shrink-0" size={20} />
                  <div>
                    <p className="font-stencil text-sm text-primary tracking-wider mb-1">
                      Speaking Events
                    </p>
                    <p className="text-muted-foreground font-mono text-sm">
                      Steve Andrews is available for speaking engagements, veteran events, and book signings. Contact us to book an appearance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-card border border-border">
                  <MessageSquare className="text-accent mt-0.5 shrink-0" size={20} />
                  <div>
                    <p className="font-stencil text-sm text-primary tracking-wider mb-1">
                      Media Inquiries
                    </p>
                    <p className="text-muted-foreground font-mono text-sm">
                      For press kits, interviews, and media requests, please reach out via email with "Media" in the subject line.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
