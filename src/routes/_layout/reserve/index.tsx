import { Button } from '@/components/ui/button';
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react';

export const Route = createFileRoute('/_layout/reserve/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="flex-1">
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--muted))_1px,_transparent_1px)] bg-[size:24px_24px] opacity-50" />

        <div className="container mx-auto px-6 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Tagline */}
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6 animate-fade-in">
              Fine Dining Experience
            </p>

            {/* Main Heading */}
            <h1
              className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-foreground mb-8 leading-[1.1] animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}>
              Where Every Meal
              <br />
              <span className="italic">Becomes a Memory</span>
            </h1>

            {/* Description */}
            <p
              className="text-lg text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}>
              Experience culinary artistry in an atmosphere of refined elegance.
              Our chef-crafted dishes celebrate the finest seasonal ingredients.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}>
              <Button asChild variant="default" size="lg">
                <Link to="/reserve">
                  Reserve a Table
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#about">View Menu</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </div>
        </div>
      </section>
    </main>
  );
}
