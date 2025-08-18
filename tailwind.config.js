module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    fontFamily: {
      sans: ["Open Sans", "sans-serif"],
      avenir: ["Avenir Next", "sans-serif"],
    },
    fontSize: {
      base: ["16px", "16px"],
      12: ["12px", "12px"],
      13: ["13px", "13px"],
      14: ["14px", "14px"],
      15: ["15px", "15px"],
      16: ["16px", "16px"],
      24: ["24px", "24px"],
      26: ["26px", "26px"],
    },
    extend: {
      colors: {
        aspireGreen: "#01D167",
        aspireBlue: "#0C365A",
        aspireGray: "#AAAAAA",
        aspireDark: "#222222",
        aspireLink: "#325BAF",
        white: "#FFFFFF",
        aspireBlueLight: "#EDF3FF",
        aspireBgLight: "#EDFFF5",
        aspireBorderLight: "#DDFFEC",
      },
    },
  },
  plugins: [],
};
