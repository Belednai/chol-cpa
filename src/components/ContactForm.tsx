import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Send, Calendar, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent successfully!",
      description: "Thank you for your inquiry. I'll get back to you within 24 hours.",
    });
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-secondary/10">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-heading">
            Let's Discuss Your Financial Goals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to take your business finances to the next level? Get in touch for a 
            free consultation to discuss your specific needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6 animate-slide-up">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Book a Consultation
                </CardTitle>
                <CardDescription>
                  Schedule a free 30-minute consultation to discuss your needs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full btn-primary" asChild>
                  <a href="mailto:info@cholgabriel.com?subject=Schedule Meeting Request&body=Hello Chol, I would like to schedule a 30-minute consultation to discuss my financial needs.">
                    Schedule Meeting
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-accent" />
                  Call Directly
                </CardTitle>
                <CardDescription>
                  Speak directly for urgent matters
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <a href="tel:+254113414110">
                    +254 113 414 110
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-success" />
                  Email
                </CardTitle>
                <CardDescription>
                  Send detailed inquiries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="mailto:info@cholgabriel.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  info@cholgabriel.com
                </a>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-warning" />
                  Location
                </CardTitle>
                <CardDescription>
                  Based in Nairobi, serving East Africa
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Nairobi, Kenya<br />
                  Timezone: UTC+3
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 animate-scale-in">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and I'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Your name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your@email.com" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+254 113 414 110" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Size</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select company size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup (1-10 employees)</SelectItem>
                          <SelectItem value="small">Small (11-50 employees)</SelectItem>
                          <SelectItem value="medium">Medium (51-200 employees)</SelectItem>
                          <SelectItem value="large">Large (200+ employees)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Interest</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="What service are you interested in?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tax">Tax Compliance & Planning</SelectItem>
                        <SelectItem value="audit">Audit & Assurance</SelectItem>
                        <SelectItem value="advisory">Financial Advisory</SelectItem>
                        <SelectItem value="bookkeeping">Bookkeeping & Payroll</SelectItem>
                        <SelectItem value="modeling">Financial Modeling</SelectItem>
                        <SelectItem value="ifrs">IFRS Reporting</SelectItem>
                        <SelectItem value="multiple">Multiple Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your business and how I can help..."
                      className="min-h-[120px]"
                      required 
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full btn-primary gap-2"
                    disabled={isSubmitting}
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}