import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LoginForm } from "./_components/LoginForm";

export const metadata = buildMetadata({
  title: "Login",
  description: "Sign in to your Meghbunon account.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Section variant="white" size="md">
      <Container size="narrow" className="max-w-lg">
        <div className="rounded-[var(--radius)] border border-line bg-white p-8 lg:p-10">
          <Eyebrow>Member access</Eyebrow>
          <h1 className="text-h2 mt-3 text-teal">Sign in to Meghbunon</h1>
          <p className="text-body mt-2 text-ink-2">
            No account is required to browse or order on WhatsApp.
          </p>
          <div className="mt-7">
            <LoginForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
