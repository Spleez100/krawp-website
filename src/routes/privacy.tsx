import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/krawp/Reveal";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
});

function Privacy() {
  return (
    <section id="privacy" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Privacy Policy
          </span>
          <h2 className="display mt-6 text-[2rem] text-forest sm:text-4xl">
            Privacy Policy
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: August 22, 2026
          </p>
          <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li>
              <strong>Information we collect:</strong> We collect information that you provide
              directly to us, such as your name, email address, and phone number when you
              create an account or contact us.
            </li>
            <li>
              <strong>Automatic information:</strong> We automatically collect certain
              information when you visit our website, including your IP address, browser type,
              and operating system.
            </li>
            <li>
              <strong>Cookies:</strong> We use cookies and similar tracking technologies to
              track activity on our website and hold certain information.
            </li>
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            We do not sell your personal information to third parties.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
