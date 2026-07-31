import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Container from "@/components/layout/Container";
import ContactHero from "@/components/parts/contact/ContactHero";
import ContactForm from "@/components/parts/contact/ContactForm";
import ContactSidebar from "@/components/parts/contact/ContactSidebar";

export default function ContactPage() {
  return (
      <>
      <Header />
      <ContactHero />

          <div className="contactPageWrap mx-auto grid max-w-9/10 gap-10 lg:grid-cols-[1fr_480px] lg:items-start mb-10">
              <ContactForm />
              <ContactSidebar />
          </div>

      <Footer />
      </>
  );
}
