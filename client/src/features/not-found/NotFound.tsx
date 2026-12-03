import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";

/** Shown for any URL that matches no route. */
export default function NotFound() {
  return (
    <Container className="mx-auto w-full mt-[192px] flex min-h-[40vh] flex-col items-start gap-5">
      <Helmet>
        <title>Page not found | VedaPixel</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Heading level={1} className="text-accent">
        Page not found
      </Heading>
      <p className="text-fg-muted">The page you are looking for does not exist or has moved.</p>
      <Link
        to="/"
        className="rounded-control bg-accent px-5 py-3 font-medium text-bg hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        Back to home
      </Link>
    </Container>
  );
}
