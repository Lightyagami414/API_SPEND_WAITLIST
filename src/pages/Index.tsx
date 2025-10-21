import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyJoin from "@/components/WhyJoin";
import WaitlistForm from "@/components/WaitlistForm";
import Builder from "@/components/Builder";
// import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <WhyJoin />
      
      <section id="waitlist" className="py-20 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-4xl">
          <WaitlistForm />
        </div>
      </section>
      
      <Builder id="features" />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
};

export default Index;
