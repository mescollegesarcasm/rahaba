import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "RAHABA — Learn. Share. Grow.",
  description: "One thoughtful learning space for every student.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
