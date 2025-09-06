import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Linkedin,
  Twitter,
  Facebook,
  Award
} from "lucide-react";
import { useState } from "react";

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
];

const services = [
  { name: "Tax Compliance", href: "#services" },
  { name: "Audit & Assurance", href: "#services" },
  { name: "Financial Advisory", href: "#services" },
  { name: "Bookkeeping", href: "#services" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      setSubscriptionStatus("Please enter a valid email address.");
      return;
    }

    setIsSubscribing(true);
    setSubscriptionStatus("");

    try {
      // Simulate API call - replace with actual newsletter service integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, we'll just show a success message
      // In a real implementation, you would integrate with your newsletter service
      setSubscriptionStatus("Thank you for subscribing! You'll receive updates soon.");
      setEmail("");
    } catch (error) {
      setSubscriptionStatus("Something went wrong. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          
          {/* Brand & Description */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-2">
                Chol Gabriel Apou
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-4 w-4" />
                <span className="text-sm">Certified Public Accountant</span>
              </div>
            </div>
            
            <p className="text-primary-foreground/80 leading-relaxed">
              Professional CPA services for East Africa's growing businesses. 
              Building financial confidence through expertise and community leadership.
            </p>

            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://www.linkedin.com/in/chol-gabriel-apou-967164140/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://x.com/cholloranking20" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://www.facebook.com/Cholloranking.Jr" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <nav className="space-y-3">
              {services.map((service) => (
                <a
                  key={service.name}
                  href={service.href}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  {service.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@cholgabriel.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  info@cholgabriel.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+254113414110" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  +254 113 414 110
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">Nairobi, Kenya</span>
              </div>
            </div>

            <div className="pt-4">
              <h5 className="font-medium mb-3">Newsletter</h5>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="flex gap-2">
                  <Input 
                    type="email"
                    placeholder="Your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                    required
                  />
                  <Button 
                    type="submit"
                    variant="secondary" 
                    size="sm"
                    disabled={isSubscribing}
                  >
                    {isSubscribing ? "Subscribing..." : "Subscribe"}
                  </Button>
                </div>
                {subscriptionStatus && (
                  <p className={`text-sm ${subscriptionStatus.includes("Thank you") ? "text-green-300" : "text-yellow-300"}`}>
                    {subscriptionStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-primary-foreground/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/80">
          <div className="flex flex-col md:flex-row gap-4">
            <p>© {currentYear} Chol Gabriel Apou, CPA. All rights reserved.</p>
          </div>
          
          <p className="text-primary-foreground/60">
            Built by <a href="https://www.belednai.com/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 font-medium hover:text-primary-foreground transition-colors">Belednai Technology</a>
          </p>
        </div>
      </div>
    </footer>
  );
}