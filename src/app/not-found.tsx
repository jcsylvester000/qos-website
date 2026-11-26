/** 404 page: brand-consistent, routes the visitor back to useful pages. */
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="font-display text-7xl text-brand">404</p>
      <h1 className="mt-4 font-display text-3xl">This page does not exist</h1>
      <p className="mt-3 text-muted">It may have moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/services" variant="secondary">Services</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact</ButtonLink>
      </div>
    </Container>
  );
}
