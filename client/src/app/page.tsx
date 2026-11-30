import ResumeSession from "@/src/components/auth/resume-session";
import OnboardingScreen from "@/src/components/onboarding/onboarding-screen";

export default function Home() {
  return (
    <>
      <ResumeSession />
      <OnboardingScreen
        image={1}
        headerAction={{ href: "/login", label: "Log In" }}
        primaryAction={{ href: "/onboarding", label: "Get Started" }}
        description={
          <>
            ReTag is a <strong>circular fashion</strong> platform designed to buy,
            sell, and trade secondhand clothing easily, safely, and stress-free.
          </>
        }
      />
    </>
  );
}
