import { Section } from '@/components/Section';
import { Button } from '@/components/Button';
import { TechBadge } from '@/components/TechBadge';
import { ProjectCard } from '@/components/ProjectCard';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-accent-light">
      <div className="max-w-5xl mx-auto px-6 md:px-12">

        {/* Navigation / Header Placeholder (Optional but good for single-page scrolling) */}
        <header className="py-8 flex justify-between items-center animate-fade-in">
          <div className="font-bold text-xl tracking-tighter">AA.</div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#experience" className="hover:text-foreground transition-colors">Experience</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
        </header>

        {/* HERO SECTION */}
        <section className="min-h-[85vh] flex flex-col justify-center py-20 animate-fade-in-up">
          <p className="text-accent font-medium mb-4 tracking-wide">Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-foreground">
            Andrew Ansah.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-muted-foreground leading-tight">
            Software Engineer | Building Scalable Full-Stack Systems & High-Performance Applications
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
            Computer Science graduate from Williams College (with visiting student experience at Columbia University)
            and Web Developer for the Oakley Center for the past 4 years. Passionate about low-level optimization,
            systems programming, and robust full-stack architecture.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href="#projects" variant="primary">View Projects</Button>
            <Button href="/resume.pdf" variant="outline" target="_blank" rel="noopener noreferrer">Resume (PDF)</Button>
            <Button href="#contact" variant="secondary">Contact Me</Button>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <Section id="about" title="About Me">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a recent Computer Science graduate with 4 years of hands-on experience maintaining and
                optimizing web infrastructure for a major campus academic center.
              </p>
              <p>
                My technical journey spans across the stack, but my true passion lies in building high-performance
              systems, low-level optimization, and architecting scalable backend solutions. Whether it&apos;s managing
                the end-to-end site architecture for the Oakley Center or diving deep into systems programming,
                I thrive on solving complex technical challenges.
              </p>
            </div>

            <div className="bg-muted/20 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Core Technical Stack</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {['C/C++', 'Python', 'JavaScript/TypeScript', 'Java', 'F#'].map(tech => (
                      <TechBadge key={tech} tech={tech} />
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Frameworks & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'React', 'Node.js', 'FastAPI', 'PostgreSQL', 'Git', 'Docker'].map(tech => (
                      <TechBadge key={tech} tech={tech} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* FEATURED PROJECTS SECTION */}
        <Section id="projects" title="Featured Projects">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <ProjectCard
              title="Smart Expense Orchestrator"
              description="A high-performance financial microservice utilizing asynchronous processing and LLM integration to intelligently parse, categorize, and orchestrate user expenses in real time."
              technologies={['Python', 'FastAPI', 'Asynchronous Programming', 'LLM APIs', 'Docker']}
              githubUrl="https://github.com"
            />
            <ProjectCard
              title="Smartbrain"
              description="A full-stack web application featuring AI-powered facial recognition capabilities, secure user authentication, and dynamic image processing."
              technologies={['JavaScript', 'React', 'Node.js', 'Clarifai API', 'PostgreSQL']}
              githubUrl="https://github.com"
              demoUrl="https://example.com"
            />
          </div>
        </Section>

        {/* EXPERIENCE SECTION */}
        <Section id="experience" title="Experience">
          <div className="space-y-12">

            <div className="relative pl-8 md:pl-0">
              {/* Timeline Line (Mobile Only) */}
              <div className="md:hidden absolute left-0 top-2 bottom-0 w-px bg-border"></div>

              <div className="md:grid md:grid-cols-4 md:gap-8 items-start group">
                <div className="mb-2 md:mb-0 text-muted-foreground font-mono text-sm pt-1 md:text-right">
                  2022 – 2026
                </div>
                <div className="md:col-span-3 relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[37px] md:-left-3 top-2 h-3 w-3 rounded-full bg-border group-hover:bg-accent transition-colors"></div>

                  <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    Web Developer
                  </h3>
                  <h4 className="text-lg text-muted-foreground mb-4">The Oakley Center @ Williams College</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Maintained, optimized, and managed the end-to-end site architecture for the center throughout my 4 years at Williams College, ensuring high availability and modernizing user-facing features.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative pl-8 md:pl-0">
               {/* Timeline Line (Mobile Only) */}
               <div className="md:hidden absolute left-0 top-2 bottom-0 w-px bg-border"></div>

              <div className="md:grid md:grid-cols-4 md:gap-8 items-start group">
                <div className="mb-2 md:mb-0 text-muted-foreground font-mono text-sm pt-1 md:text-right">
                  {/* Year placeholder if needed */}
                </div>
                <div className="md:col-span-3 relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[37px] md:-left-3 top-2 h-3 w-3 rounded-full bg-border group-hover:bg-accent transition-colors"></div>

                  <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    Google AI Panelist
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Contributed technical feedback and domain evaluation for advanced AI initiatives.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative pl-8 md:pl-0">
               {/* Timeline Line (Mobile Only) */}
               <div className="md:hidden absolute left-0 top-2 bottom-0 w-px bg-border"></div>

              <div className="md:grid md:grid-cols-4 md:gap-8 items-start group">
                <div className="mb-2 md:mb-0 text-muted-foreground font-mono text-sm pt-1 md:text-right">
                  {/* Year placeholder if needed */}
                </div>
                <div className="md:col-span-3 relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[37px] md:-left-3 top-2 h-3 w-3 rounded-full bg-border group-hover:bg-accent transition-colors"></div>

                  <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    Technical Focus
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Deep dive into systems programming, low-latency C++, and hardware alignment optimizations.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </Section>

        {/* CONTACT & FOOTER */}
        <footer id="contact" className="py-20 md:py-32 border-t border-border/50 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Get In Touch</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
            I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>

          <Button href="mailto:hello@example.com" variant="primary" className="mb-16">
            Say Hello
          </Button>

          <div className="flex gap-6 mb-8">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-accent transition-colors" aria-label="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
          </div>

          <p className="text-sm text-muted-foreground font-mono">
            Designed & Built by Andrew Ansah
          </p>
        </footer>

      </div>
    </main>
  );
}
