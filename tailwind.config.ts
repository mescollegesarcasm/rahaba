import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#101828", navy: "#111D35", blue: "#4263EB", mist: "#F4F6FA", gold: "#C6A76A" }, boxShadow: { soft: "0 12px 40px rgba(16,24,40,.07)" } } },
  plugins: []
};
export default config;
