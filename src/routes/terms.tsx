import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/krawp/Reveal";

export const Route = createFileRoute("/terms")({
  component: Terms,
});

function Terms() {
  return (
    <section id="terms" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Terms & Conditions
          </span>
          <h2 className="display mt-6 text-[2rem] text-forest sm:text-4xl">
            Terms & Conditions
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: August 22, 2026
          </p>
          <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li>
              <strong>Acceptance of terms:</strong> By accessing our website, you agree to
              comply with these terms and conditions. Please read them carefully.
            </li>
            <li>
              <strong>Use of our service:</strong> The service is provided for personal
              use only. You must not use our service for any illegal or unauthorized
              purpose.
            </li>
            <li>
              <strong>Intellectual property:</strong> All content included on this website,
              unless otherwise stated, is the property of Krawp and is protected by
              intellectual property laws.
            </li>
            <li>
              <strong>Limitation of liability:</strong> Krawp shall not be liable for any
              direct, indirect, incidental, special, consequential, or punitive damages,
              including without limitation lost profits, data, or other losses, resulting
              from or relating to any use of the service or inability to use the service.
            </li>
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            Krawp reserves the right to modify these terms at any time. It is your
            responsibility to review these terms periodically.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
