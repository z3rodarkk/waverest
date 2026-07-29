import Header from "@/components/layout/Header";
import Container from "@/components/layout/Container";
import Hero from "@/components/parts/Hero";
import Stack from "@/components/parts/Stack";

export default function Home() {
  return (
      <>
          <Container>
              <Header/>
          </Container>

          <Hero/>
          <Stack/>

      </>

  );
}
