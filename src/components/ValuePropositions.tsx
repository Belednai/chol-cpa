import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Calculator, 
  FileCheck, 
  TrendingUp, 
  BookOpen, 
  BarChart3, 
  Shield 
} from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Tax Compliance & Planning",
    description: "Stay compliant with Kenya's tax regulations while optimizing your tax position. From VAT to corporate tax, we ensure accuracy and efficiency.",
    outcome: "Reduce tax burden by 15-25% through strategic planning"
  },
  {
    icon: FileCheck,
    title: "Audit & Assurance",
    description: "Independent audit services that build stakeholder confidence. Thorough examination of financial statements with actionable recommendations.",
    outcome: "Achieve audit readiness in 60% less time"
  },
  {
    icon: TrendingUp,
    title: "Financial Advisory",
    description: "Strategic financial guidance for growth-stage companies. Budgeting, forecasting, and performance analysis to drive informed decisions.",
    outcome: "Improve cash flow predictability by 40%"
  },
  {
    icon: BookOpen,
    title: "Bookkeeping & Payroll",
    description: "Accurate, timely bookkeeping and payroll processing. Monthly financial statements and compliance with employment regulations.",
    outcome: "Cut month-end close from 15→5 days"
  },
  {
    icon: BarChart3,
    title: "Financial Modeling",
    description: "Build robust financial models for business planning, investment decisions, and scenario analysis. Excel-based solutions tailored to your needs.",
    outcome: "Increase forecasting accuracy by 35%"
  },
  {
    icon: Shield,
    title: "IFRS Reporting",
    description: "International Financial Reporting Standards compliance for companies seeking investment or operating across borders.",
    outcome: "Achieve IFRS compliance within 90 days"
  }
];

export default function ValuePropositions() {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-heading">
            Comprehensive Financial Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From compliance to strategy, I provide the financial expertise your business needs to thrive 
            in East Africa's dynamic market environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="card-elegant hover:shadow-elegant group transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>

                <div className="pt-4 border-t">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <p className="text-sm font-medium text-accent">
                      {service.outcome}
                    </p>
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