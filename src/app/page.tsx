import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import Hero from "@/components/parts/Hero";
import Stack from "@/components/parts/Stack";
import ValueProps from "@/components/parts/ValueProps";
import Stats from "@/components/parts/Stats";
import CTABanner from "@/components/parts/CTABanner";

export default function Home() {
  return (
      <div className="bg-[#070e1a] text-white min-h-screen">
          <Header/>

          <Hero/>
          <Stack/>

          <Container>
              <ValueProps/>
          </Container>

          <Stats/>

          <Container>
              <CTABanner/>
          </Container>

          <Footer/>
      </div>
  );
}
