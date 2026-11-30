"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  name: string;
  logo: string;
  description: string;
};

export default function GarmentBrandCard({ name, logo, description }: Props) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (logoFailed) return null;

  return (
    <section className="mt-7 rounded-xl bg-green p-4 text-background">
      <div className="relative aspect-video w-full">
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          unoptimized
          className="object-contain"
          onError={() => setLogoFailed(true)}
        />
      </div>
      <h2 className="mt-4 text-base font-semibold">{name} is awesome!</h2>
      <p className="mt-1 text-sm leading-snug whitespace-pre-line wrap-break-word">
        {description}{" "}
        <strong className="font-semibold">
          Our community at ReTag thanks you, {name}!
        </strong>
      </p>
    </section>
  );
}
