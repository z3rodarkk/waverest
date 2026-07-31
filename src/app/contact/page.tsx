import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Container from "@/components/layout/Container";
import ContactHero from "@/components/parts/contact/ContactHero";
import ContactForm from "@/components/parts/contact/ContactForm";
import ContactSidebar from "@/components/parts/contact/ContactSidebar";

export default function ContactPage() {
  return (
    <div className="bg-[#070e1a] text-white min-h-screen">
      <Container>
        <Header />
      </Container>
      <ContactHero />

      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-10">
            <div className="flex-[3] min-w-[320px]">
              <ContactForm />
            </div>
            <div className="flex-[2] min-w-[280px]">
              <ContactSidebar />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
