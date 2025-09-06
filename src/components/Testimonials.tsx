import { Card, CardHeader, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    content: "Chol transformed our financial processes completely. What used to take us weeks now takes days. His strategic insights have been invaluable for our growth planning.",
    author: "Sarah Wanjiku",
    title: "CEO, TechStart Kenya",
    rating: 5,
    avatar: "SW"
  },
  {
    content: "Professional, thorough, and always available when we need guidance. Chol's audit work gave our investors complete confidence in our financial statements.",
    author: "Michael Ochieng",
    title: "CFO, GrowthCorp Ltd",
    rating: 5,
    avatar: "MO"
  },
  {
    content: "Beyond his technical expertise, Chol brings a deep understanding of the East African business environment. His community leadership speaks to his character.",
    author: "Dr. Grace Mbugua",
    title: "Managing Director, Nairobi Innovations",
    rating: 5,
    avatar: "GM"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-heading">
            Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how professional CPA services have transformed businesses across East Africa
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.author} 
              className="card-elegant animate-scale-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                
                <CardDescription className="text-base leading-relaxed">
                  "{testimonial.content}"
                </CardDescription>

                <div className="flex items-center gap-3 pt-4">
                  <Avatar>
                    <AvatarImage src="" alt={testimonial.author} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}