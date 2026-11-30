import Image from "next/image";
import localFont from "next/font/local";
import { ACCESS_TOKEN_KEY } from "../lib/authInfo";
import "./globals.css";

export const metadata = {
  title: "ReTag",
  description: "Second-hand fashion and circular clothing.",
};

const generalSans = localFont({
  src: "../../public/fonts/GeneralSans-Variable.woff2",
  variable: "--font-general-sans",
});

const launcherScript = `
  (() => {
    try {
      const launchKey = "retag:opened";
      if (sessionStorage.getItem(launchKey)) return;
      sessionStorage.setItem(launchKey, "1");

      const path = location.pathname;
      const isSignedInHome = (path === "/feed" || path === "/home")
        && localStorage.getItem(${JSON.stringify(ACCESS_TOKEN_KEY)});
      if (path !== "/" && !isSignedInHome) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const root = document.documentElement;
      root.setAttribute("data-retag-launch", "");

      function finishLaunch(event) {
        if (event.animationName !== "app-launcher-exit") return;
        root.removeAttribute("data-retag-launch");
        document.removeEventListener("animationend", finishLaunch);
        document.removeEventListener("animationcancel", finishLaunch);
      }
      document.addEventListener("animationend", finishLaunch);
      document.addEventListener("animationcancel", finishLaunch);
    } catch {
      // The app can still open when browser storage is unavailable.
    }
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={generalSans.variable} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: launcherScript }} />
        <div className="app-launcher" aria-hidden="true">
          <Image
            src="/illustrations/logo_white.png"
            alt=""
            width={543}
            height={215}
            unoptimized
            loading="eager"
            className="app-launcher-logo"
          />
        </div>
        {children}
      </body>
    </html>
  );
}
