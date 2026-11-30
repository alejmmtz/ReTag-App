import OnboardingScreen from "@/src/components/onboarding/onboarding-screen";

export default function StoreOnboardingPage() {
  return (
    <OnboardingScreen
      image={4}
      title="For Stores"
      headerAction={{
        href: "/sign-up",
        label: "Switch",
        accessibleLabel: "Switch to For Users",
      }}
      primaryAction={{
        href: "/sign-up/store",
        label: "Create your Store",
        color: "blue",
      }}
      description="Take your secondhand shop to the next level. Manage your inventory, boost sales with smart insights, and host events for your community."
    />
  );
}
