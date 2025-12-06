import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary/70">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row gap-6">
          <div className="text-center md:text-left">
             <Link href="/" className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <span className="font-headline text-2xl font-bold text-primary">
                YaDay
              </span>
            </Link>
            <p className="text-sm text-secondary-foreground">
              &copy; {new Date().getFullYear()} YaDay Nails. Todos los derechos reservados.
            </p>
          </div>
          <div className="flex space-x-6">
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Facebook className="h-6 w-6" />
               <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Instagram className="h-6 w-6" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
