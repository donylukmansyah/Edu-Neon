import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Features } from "@/components/sections/Features";
import { AppPreview } from "@/components/sections/AppPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

function App() {
  return (
    <Layout>
      <Hero />
      <TrustedBy />
      <Features />
      <AppPreview />
      <Testimonials />
      <CTA />
    </Layout>
  );
}

export default App;
