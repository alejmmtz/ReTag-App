"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from "../../lib/authInfo";

export default function ResumeSession() {
  const router = useRouter();

  useEffect(() => {
    if (getToken()) router.replace("/feed");
  }, [router]);

  return null;
}
