import AboutPreview from "@/components/sections/AboutPreview";
import ContactCTA from "@/components/sections/ContactCTA";
import Hero from "@/components/sections/Hero";
import Markets from "@/components/sections/Markets";
import RegionalCustoms from "@/components/sections/RegionalCustoms";
import Services from "@/components/sections/Services";
import WhySadaf from "@/components/sections/WhySadaf";

export default function Home() {
  return (
    <main className="min-h-screen bg-background-soft p-10">
      <Hero />
      <Services />
      <WhySadaf />
      <Markets />
      <RegionalCustoms />
       <AboutPreview />
       <ContactCTA />
    </main>
  );
}
