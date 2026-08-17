"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function GoBackButton() {
  const router = useRouter();

  return (
    <button className="go-back-button" type="button" onClick={() => router.push("/")}>
      <ArrowLeft aria-hidden="true" />
      <span>GO BACK</span>
    </button>
  );
}
