import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyJoin from "@/components/WhyJoin";
import WaitlistForm from "@/components/WaitlistForm";
import Builder from "@/components/Builder";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* Global gradient overlay for depth */}
      <div className="fixed inset-0 -z-50 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none"></div>
      
      <Header />
      <Hero />
      <About />
      <WhyJoin />
     
      <section id="waitlist" className="py-20 px-6 relative overflow-hidden">
        {/* Dot pattern background for waitlist section */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        <div className="absolute left-0 bottom-0 -z-10 m-auto h-[350px] w-[350px] rounded-full bg-primary/10 opacity-30 blur-[100px]"></div>
        
        <div className="container mx-auto max-w-4xl">
          <WaitlistForm />
        </div>
      </section>
     
      <section id="features">
        <Builder />
      </section>
      <Footer />
    </div>
  );
};

export default Index;
