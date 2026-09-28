import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { CompleteScreen } from "@/components/screens/complete-screen";
import { ErrorScreen } from "@/components/screens/error-screen";
import { HomeScreen } from "@/components/screens/home-screen";
import { PreviewScreen } from "@/components/screens/preview-screen";
import { ProgressScreen } from "@/components/screens/progress-screen";
import { AiStep, NamingStep, OrganizationStep, PrivacyStep } from "@/components/screens/setup-steps";
import { useDocuStore } from "@/lib/docusort/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const step = useDocuStore((s) => s.step);
  return (
    <AppShell>
      {step === "home" ? <HomeScreen /> : null}
      {step === "organization" ? <OrganizationStep /> : null}
      {step === "naming" ? <NamingStep /> : null}
      {step === "ai" ? <AiStep /> : null}
      {step === "privacy" ? <PrivacyStep /> : null}
      {step === "analyzing" ? <ProgressScreen mode="analyzing" /> : null}
      {step === "preview" ? <PreviewScreen /> : null}
      {step === "processing" ? <ProgressScreen mode="processing" /> : null}
      {step === "complete" ? <CompleteScreen /> : null}
      {step === "error" ? <ErrorScreen /> : null}
    </AppShell>
  );
}
