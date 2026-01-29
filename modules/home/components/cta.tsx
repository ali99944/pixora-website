import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const CTA = () => (
  <section className="py-28 bg-secondary bg-[url('/images/hero-visual.png')] bg-cover bg-center bg-no-repeat relative">
  {/* <section className="py-28 bg-surface-dark bg-cover bg-center bg-no-repeat relative"> */}
    <div className="absolute inset-0 bg-surface-dark/90"></div>  
    <Container className="text-center relative z-10">
      <h2 className="text-3xl font-bold text-secondary-foreground mb-6 uppercase">
        Ready to build something great?
      </h2>
      <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-10">
        Whether you need a custom system, a mobile app, or a digital transformation strategy, 
        Pixora is your technical partner.
      </p>
      <div className="flex justify-center gap-4">
        <Button variant="solid" className="h-10 px-6 text-sm">
            Start Your Project
        </Button>
        <Button variant="outline" size='md' color="white" >
            Contact US
        </Button>
      </div>
    </Container>
  </section>
);