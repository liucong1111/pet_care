import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24312c",
        muted: "#67726d",
        paper: "#fffaf1",
        milk: "#f7ead8",
        sage: "#8aa78f",
        moss: "#476b55",
        coral: "#e97862",
        gold: "#c99b55",
        sky: "#92bdc7"
      },
      borderRadius: {
        brand: "8px"
      },
      boxShadow: {
        offsetCoral: "5px 5px 0 rgba(233, 120, 98, .45)",
        offsetSage: "14px 14px 0 rgba(146, 189, 199, .22)",
        petCard: "0 22px 70px rgba(54, 48, 37, .16)"
      },
      fontFamily: {
        display: ['"Songti SC"', '"STSong"', '"Noto Serif SC"', "serif"],
        body: ['"Songti SC"', '"STSong"', '"Noto Serif SC"', "serif"]
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        rise: "rise .75s ease forwards"
      }
    }
  },
  plugins: []
};

export default config;
