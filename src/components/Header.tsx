import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Calendar } from "lucide-react";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <a href="#hero" className="text-xl font-serif font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer">
            Chol Gabriel Apou
          </a>
          <span className="text-sm text-muted-foreground">CPA</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <a href="tel:+254113414110">
              <Phone className="h-4 w-4" />
              Call
            </a>
          </Button>
          <Button className="gap-2 btn-primary" asChild>
            <a href="mailto:info@cholgabriel.com?subject=Book Consultation Request&body=Hello Chol, I would like to schedule a consultation to discuss my business financial needs.">
              <Calendar className="h-4 w-4" />
              Book Consultation
            </a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-4 mt-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <Button variant="outline" className="w-full gap-2" asChild>
                  <a href="tel:+254113414110">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button className="w-full gap-2 btn-primary" asChild>
                  <a href="mailto:info@cholgabriel.com?subject=Book Consultation Request&body=Hello Chol, I would like to schedule a consultation to discuss my business financial needs.">
                    <Calendar className="h-4 w-4" />
                    Book Consultation
                  </a>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}