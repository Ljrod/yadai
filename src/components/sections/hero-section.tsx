import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="services" className="w-full">
       <div className="relative h-[60vh] min-h-[400px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1522338242998-2138e1sin_2d361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxuYWlsJTIwc2Fsb258ZW58MHx8fHwxNzY1MDM3MDk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Salón de uñas"
          fill
          className="object-cover object-center"
          data-ai-hint="nail salon"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="container relative h-full px-4 md:px-6 flex flex-col items-center justify-center text-center">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg">
              Elegancia al Alcance de tus Manos
            </h1>
            <p className="mx-auto max-w-[700px] text-white/90 md:text-xl font-body drop-shadow-sm">
              Descubre el arte de las uñas hermosas. En YaDay, combinamos pasión con precisión para brindarte una experiencia inolvidable.
            </p>
          </div>
          <div className="mt-8">
            <Link href="#showcase">
              <Button size="lg" className="shadow-lg transition-transform duration-300 hover:scale-105">
                Ver Servicios
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
