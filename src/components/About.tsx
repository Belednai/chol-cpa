import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  Award, 
  MapPin, 
  Download,
  Building2,
  Calendar,
  Users
} from "lucide-react";
import cholRankingImage from "@/assets/Cholloranking.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-heading text-gradient">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a Certified Public Accountant with a passion for helping businesses thrive through 
            expert financial guidance, community leadership, and ethical practice.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Professional Bio */}
          <div className="space-y-8">
            <Card className="card-elegant">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-semibold">Professional Journey</h3>
                    <p className="text-muted-foreground">Building trust through expertise</p>
                  </div>
                </div>
                
                <div className="space-y-4 text-foreground/80">
                  <p>
                    As a Certified Public Accountant based in Nairobi, I bring together technical 
                    expertise and community leadership to serve East Africa's growing business ecosystem.
                  </p>
                  <p>
                    My approach centers on understanding each client's unique challenges and 
                    delivering practical solutions that drive sustainable growth while maintaining 
                    full compliance with regulatory requirements.
                  </p>
                  <p>
                    Beyond professional services, I am committed to community development, 
                    serving as a leader in the Pakeer Community Association in Nairobi (PCAN) 
                    since 2022, promoting peace, unity, and transparency.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Professional Approach */}
            <Card className="card-elegant">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-semibold">Service Philosophy</h3>
                    <p className="text-muted-foreground">Discovery → Diagnosis → Delivery → Review</p>
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Discovery</div>
                    <p className="text-sm text-muted-foreground">
                      Understanding your business model, challenges, and goals
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Diagnosis</div>
                    <p className="text-sm text-muted-foreground">
                      Identifying gaps and opportunities for improvement
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Delivery</div>
                    <p className="text-sm text-muted-foreground">
                      Implementing tailored solutions with clear timelines
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Review</div>
                    <p className="text-sm text-muted-foreground">
                      Continuous monitoring and optimization
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Credentials & Education */}
          <div className="space-y-8">
            {/* Photo & Quick Info */}
            <Card className="card-elegant">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden shadow-elegant bg-gradient-to-br from-background to-accent/5">
                  <img
                    src={cholRankingImage}
                    alt="Chol Gabriel Apou, CPA"
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <h3 className="text-2xl font-serif font-semibold mb-2">Chol Gabriel Apou</h3>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  <Badge variant="secondary" className="gap-1">
                    <Award className="h-3 w-3" />
                    Certified Public Accountant
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <MapPin className="h-3 w-3" />
                    Nairobi, Kenya
                  </Badge>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download vCard
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Resume PDF
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Education & Credentials */}
            <Card className="card-elegant">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-semibold">Education & Credentials</h3>
                    <p className="text-muted-foreground">Academic foundation for professional excellence</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* CPA Certification */}
                  <div className="border-l-4 border-primary pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="font-semibold text-primary">Certified Public Accountant (CPA)</span>
                    </div>
                    <p className="text-muted-foreground font-medium">Strathmore University</p>
                    <p className="text-sm text-muted-foreground">Professional certification in accounting and auditing</p>
                  </div>

                  {/* MBA */}
                  <div className="border-l-4 border-accent pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="h-5 w-5 text-accent" />
                      <span className="font-semibold text-accent">Master of Business Administration (MBA)</span>
                    </div>
                    <p className="text-muted-foreground font-medium">University of Nairobi</p>
                    <p className="text-sm text-muted-foreground">Advanced business management and strategic planning</p>
                  </div>

                  {/* Bachelor's */}
                  <div className="border-l-4 border-muted-foreground/30 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="h-5 w-5 text-muted-foreground" />
                      <span className="font-semibold">Bachelor of Business Administration</span>
                    </div>
                    <p className="text-muted-foreground font-medium">Star International University, South Sudan</p>
                    <p className="text-sm text-muted-foreground">Foundation in business principles and practices</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Community Leadership */}
            <Card className="card-elegant">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-semibold">Community Leadership</h3>
                    <p className="text-muted-foreground">Serving beyond professional duties</p>
                  </div>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-primary">PCAN Leader</span>
                    <Badge variant="secondary" className="ml-auto">2022 - Present</Badge>
                  </div>
                  <p className="text-muted-foreground font-medium mb-2">
                    Pakeer Community Association in Nairobi (PCAN)
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Leading initiatives for peace, unity, and transparency within the 
                    Pakeer community in Nairobi. Focused on community development, 
                    conflict resolution, and youth empowerment programs.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}