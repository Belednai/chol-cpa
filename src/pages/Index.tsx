import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ValuePropositions from "@/components/ValuePropositions";
import CommunityLeadership from "@/components/CommunityLeadership";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <ValuePropositions />
        <CommunityLeadership />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
