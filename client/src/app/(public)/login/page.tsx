"use client";

import LoginForm from "../../../components/login/login-form";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ILLUSTRATIONS = [
  "/illustrations/retag-world.png",
  "/illustrations/its-retag-world.gif",
];

export default function LoginPage() {
  const [index, setIndex] = useState(1);

  function nextIllustration() {
    setIndex((current) => (current + 1) % ILLUSTRATIONS.length);
  }

  return (
    <main className="flex flex-col bg-background text-foreground mx-auto min-h-dvh w-full max-w-lg px-8 py-12 page-enter">
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex justify-center z-2">
          <Image
            src={ILLUSTRATIONS[index]}
            alt="ReTag World"
            width={260}
            height={260}
            onClick={nextIllustration}
            priority
            className="w-54 transition-all "
          />
        </div>

        <section className="mt-12">
          <h1 className="mb-6 font-semibold leading-tight tracking-tight">
            Hey! Welcome Back
          </h1>

          <LoginForm />
          <p className="mt-4 text-center text-grey">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-green underline decoration-1 underline-offset-1 active:brightness-110"
            >
              Sign Up
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
