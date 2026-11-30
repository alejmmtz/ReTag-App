import OnboardingScreen from "@/src/components/onboarding/onboarding-screen";

export default function SignUpRolePage() {
  return (
    <OnboardingScreen
      image={3}
      title="For Users"
      headerAction={{
        href: "/onboarding/store",
        label: "Switch",
        color: "blue",
        accessibleLabel: "Switch to For Stores",
      }}
      primaryAction={{ href: "/sign-up/user", label: "I'm in!" }}
      description="Browse garment feeds, swap pieces with other members, show off your outfits, and join local or virtual fashion events."
    />
  );
}
