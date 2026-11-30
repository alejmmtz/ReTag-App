import OnboardingScreen from "@/src/components/onboarding/onboarding-screen";

export default function OnboardingPage() {
  return (
    <OnboardingScreen
      image={2}
      headerAction={{ href: "/login", label: "Log In" }}
      primaryAction={{ href: "/sign-up", label: "Continue" }}
      intro={
        <>
          Explore an ecosystem driven <strong>100% by people.</strong> Trade
          garments fairly, track your environmental impact, and embrace
          conscious style.
        </>
      }
    />
  );
}
