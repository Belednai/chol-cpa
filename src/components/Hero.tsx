import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Phone, MapPin, Award, GraduationCap } from "lucide-react";
import nairobiSkyline from "@/assets/nairobi-skyline.jpg";
import cholImage from "@/assets/Chol.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={nairobiSkyline}
          alt="Nairobi business district"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20" id="hero">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
              <Badge variant="secondary" className="gap-1">
                <Award className="h-3 w-3" />
                Certified Public Accountant
              </Badge>
              <Badge variant="outline" className="gap-1">
                <MapPin className="h-3 w-3" />
                Nairobi, Kenya
              </Badge>
            </div>

            <h1 className="hero-text text-gradient mb-6">
              Trusted Audit, Tax & Advisory for East Africa's Growing Businesses
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              I help founders and finance teams stay compliant, make sense of their numbers, 
              and plan with confidence. Professional CPA services backed by community leadership.
            </p>


            {/* Credibility Strip */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-foreground/70 font-medium">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                <span>University of Nairobi MBA</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>Strathmore CPA</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>PCAN Leader Since 2022</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in">
            <div className="relative">
            <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-elegant bg-gradient-to-br from-background to-accent/5">
              <img
                src={cholImage}
                alt="Chol Gabriel Apou, CPA"
                className="w-full h-full object-contain"
              />
            </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">CPA</div>
                <div className="text-xs">Licensed Professional</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}