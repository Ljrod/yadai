import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutUsSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-us");

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
           {aboutImage && (
            <div className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last">
               <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={1200}
                height={800}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          )}
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">
                Crafted with Care & Creativity
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Welcome to YaDay, where we believe that every detail matters. Our salon was founded on the principles of quality, artistry, and client satisfaction. We use only the finest products and our talented technicians are dedicated to creating a look that is uniquely you.
              </p>
            </div>
            <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              Our mission is to provide a serene and luxurious escape from the everyday, leaving you feeling refreshed, confident, and beautiful.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
