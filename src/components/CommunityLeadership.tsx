import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Heart, Shield, Calendar } from "lucide-react";
import womenImage from "@/assets/women.jpg";

export default function CommunityLeadership() {
  return (
    <section id="community" className="py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="animate-slide-up">
            <Badge className="mb-4 gap-2">
              <Calendar className="h-3 w-3" />
              Leader Since 2022
            </Badge>
            
            <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
              Community Leadership & Impact
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              As leader of the Pakeer Community Association in Nairobi (PCAN), I champion 
              peace, unity, and transparency for the Pakeer community in Nairobi. Building 
              bridges and fostering collaboration beyond professional services.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <Card className="text-center">
                <CardHeader className="pb-3">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <CardTitle className="text-lg">500+</CardTitle>
                  <CardDescription>Community Members</CardDescription>
                </CardHeader>
              </Card>
              
              <Card className="text-center">
                <CardHeader className="pb-3">
                  <Heart className="h-8 w-8 text-accent mx-auto mb-2" />
                  <CardTitle className="text-lg">50+</CardTitle>
                  <CardDescription>Peace Initiatives</CardDescription>
                </CardHeader>
              </Card>
              
              <Card className="text-center">
                <CardHeader className="pb-3">
                  <Shield className="h-8 w-8 text-success mx-auto mb-2" />
                  <CardTitle className="text-lg">100%</CardTitle>
                  <CardDescription>Transparency Focus</CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <strong>Peace Building:</strong> Mediating community disputes and fostering dialogue
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <strong>Unity Programs:</strong> Cultural events and community gatherings
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <strong>Transparency:</strong> Open communication and accountable leadership
                </p>
              </div>
            </div>

            <Button variant="outline" className="gap-2">
              <Heart className="h-4 w-4" />
              Learn More About PCAN
            </Button>
          </div>

          {/* Image */}
          <div className="animate-fade-in">
            <div className="relative">
              <img
                src={womenImage}
                alt="Community leadership and unity"
                className="w-full h-96 object-cover rounded-2xl shadow-elegant"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-background/95 backdrop-blur-sm rounded-lg p-4">
                  <h3 className="font-semibold text-primary mb-1">
                    Pakeer Community Association Nairobi
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Building peace, unity, and transparency since 2022
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}