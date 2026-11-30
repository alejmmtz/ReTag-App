import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type OnboardingAction = {
  href: string;
  label: string;
  color?: "blue";
  accessibleLabel?: string;
};

type OnboardingScreenProps = {
  image: 1 | 2 | 3 | 4;
  headerAction: OnboardingAction;
  primaryAction: OnboardingAction;
  title?: string;
  intro?: ReactNode;
  description?: ReactNode;
};

const actionColors = {
  green: "bg-green text-background",
  blue: "bg-[#0457f1] text-white",
};

export default function OnboardingScreen({
  image,
  headerAction,
  primaryAction,
  title,
  intro,
  description,
}: OnboardingScreenProps) {
  return (
    <main className="relative isolate mx-auto flex min-h-dvh w-full max-w-lg flex-col overflow-hidden bg-background px-[7%] text-white min-[512px]:px-9">
      <Image
        src={`/onboarding/Pantallas%20User/${image}.jpg`}
        alt=""
        fill
        sizes="(max-width: 512px) 100vw, 512px"
        loading="eager"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(26 26 26 / 75%) 0%, rgb(26 26 26 / 0%) 50%, #1a1a1a 90%)",
        }}
      />

      <div className="flex flex-1 flex-col gap-8 py-[clamp(1.5rem,5.7dvh,3rem)]">
        <div>
          <header className="flex items-center justify-between gap-4">
            <Image
              src="/illustrations/logo_white.png"
              alt="ReTag"
              width={543}
              height={215}
              className="h-auto w-[120px]"
            />
            <Link
              href={headerAction.href}
              aria-label={headerAction.accessibleLabel}
              className={`inline-flex min-h-9 items-center justify-center rounded-full px-4 text-[13px] font-medium ${!title ? "self-start" : ""} ${actionColors[headerAction.color ?? "green"]}`}
            >
              {headerAction.label}
            </Link>
          </header>

          {title && (
            <h1 className="mt-10 text-2xl font-medium tracking-normal">{title}</h1>
          )}
          {intro && (
            <p className="mt-16 max-w-[230px] text-sm leading-snug">{intro}</p>
          )}
        </div>

        <div className="mt-auto flex flex-col items-center gap-6">
          {description && (
            <p className="max-w-[325px] text-center text-sm leading-snug">
              {description}
            </p>
          )}
          <Link
            href={primaryAction.href}
            className={`flex min-h-[52px] w-full items-center justify-center rounded-full px-5 text-center text-base font-medium ${actionColors[primaryAction.color ?? "green"]}`}
          >
            {primaryAction.label}
          </Link>
        </div>
      </div>
    </main>
  );
}
