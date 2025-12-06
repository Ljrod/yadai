import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="services" className="w-full py-20 md:py-32 lg:py-40 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              Elegance at Your Fingertips
            </h1>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl font-body">
              Discover the art of beautiful nails. At YaDay, we blend passion with precision to give you an unforgettable pampering experience.
            </p>
          </div>
          <div>
            <Link href="#showcase">
              <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground shadow-lg transition-transform duration-300 hover:scale-105">
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
