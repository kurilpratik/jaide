import type { Metadata } from "next";
import { JadeCubeDemo } from "./demo";

export const metadata: Metadata = {
  title: "Jade cube demo",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <JadeCubeDemo />;
}
