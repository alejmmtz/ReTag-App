"use client";

import AssetIcon from "../icons/asset-icon";
import { useRouter } from "next/navigation";
import { useState } from "react";

type LoginResult = { token: string } | { error: string };

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [emailHasText, setEmailHasText] = useState(false);
  const [passwordHasText, setPasswordHasText] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function login(formData: FormData): Promise<LoginResult> {
    const email = formData.get("email");
    const password = formData.get("password");

    if (typeof email !== "string" || typeof password !== "string") {
      return { error: "Enter your email and password to continue." };
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const response = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);

    if (!response?.ok) {
      const raw = await response?.text();
      console.log("status:", response?.status, "body:", raw);

      let body;

      try {
        body = raw ? JSON.parse(raw) : null;
      } catch {
        body = null;
      }

      const message =
        (Array.isArray(body?.message)
          ? body.message.join(", ")
          : body?.message) ??
        body?.error?.message ??
        body?.error ??
        "We couldn't log you in. Check your details and try again.";

      setEmailHasText(false);
      setPasswordHasText(false);

      return { error: message };
    }

    const data = await response.json().catch(() => null);
    const token = data?.access_token;

    if (typeof token !== "string" || !token) {
      return { error: "The server response was unexpected. Please try again." };
    }

    return { token };
  }

  async function handleSubmit(formData: FormData) {
    setError("");
    setIsSubmitting(true);
    try {
      const result = await login(formData);
      if ("error" in result) {
        setError(result.error);
        return;
      }

      localStorage.setItem("access_token", result.token);
      router.replace("/feed");
    } catch {
      setError("Something went wrong. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form action={handleSubmit} noValidate>
      <fieldset className="space-y-4" disabled={isSubmitting}>
        <div>
          {emailHasText && (
            <label
              htmlFor="email"
              className="block text-[14px] transition-all -mb-4"
            >
              Email
            </label>
          )}
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            required
            onChange={(e) => {
              if (error) setError("");
              setEmailHasText(e.target.value.trim() !== "");
            }}
            className={`w-full py-2 border-b border-grey bg-transparent text-[14px] text-foreground outline-none placeholder:text-grey focus:border-white focus:ring-0 transition-all ${emailHasText ? "mt-4" : "mt-0"} `}
          />
        </div>

        <div>
          {passwordHasText && (
            <label htmlFor="password" className="block text-[14px] -mb-4">
              Password
            </label>
          )}
          <div
            className={`py-2 flex items-center border-b border-grey focus-within:border-white  transition-all ${passwordHasText ? "mt-4" : "mt-0"}`}
          >
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={
                showPassword ? "We won't tell anyone" : "Secret Password"
              }
              onChange={(e) => {
                if (error) setError("");
                setPasswordHasText(e.target.value !== "");
              }}
              required
              className="min-w-0 flex-1 border-0 bg-transparent text-[14px] text-foreground outline-none placeholder:text-grey focus:ring-0"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className=" flex items-center justify-end text-grey transition-colors active:text-foreground"
            >
              <AssetIcon
                name={showPassword ? "eye" : "eye-off-icon"}
                width={20}
                height={20}
                className="transition-colors"
              />
            </button>
          </div>
        </div>
      </fieldset>

      {error && (
        <p
          role="alert"
          className="mt-4 text-[14px]  leading-5 text-green transition-all"
        >
          <span className="text-white">We&apos;ve got some bad news,</span>{" "}
          {error}
          <span className="text-white">.</span>
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${error ? "mt-8" : "mt-12"}  flex w-full items-center justify-center rounded-full bg-green p-3  text-[14px] font-semibold text-background transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green disabled:cursor-wait disabled:opacity-70 `}
      >
        {isSubmitting ? "Logging In…" : "Log In"}
      </button>
    </form>
  );
}
