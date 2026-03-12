import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@ark-ui/react/**/*.js",
  ],

  // Files to exclude
  exclude: [],

  // JSX framework
  jsxFramework: "react",

  // Theme customization — 飞书 / 语雀 inspired tokens
  theme: {
    tokens: {
      colors: {
        // Brand — 飞书蓝
        brand: {
          50: { value: "#e8f0fe" },
          100: { value: "#c4d9fc" },
          200: { value: "#9cbffa" },
          300: { value: "#74a5f7" },
          400: { value: "#5591f5" },
          500: { value: "#3370ff" }, // 飞书主色
          600: { value: "#2b5fd9" },
          700: { value: "#224fb3" },
          800: { value: "#1a3f8d" },
          900: { value: "#102a5c" },
        },
        // Neutral — 文档级灰度
        neutral: {
          50: { value: "#f7f8fa" },
          100: { value: "#f0f1f5" },
          200: { value: "#e5e6eb" },
          300: { value: "#c9cdd4" },
          400: { value: "#a6abb5" },
          500: { value: "#86909c" },
          600: { value: "#6b7785" },
          700: { value: "#4e5969" },
          800: { value: "#272e3b" },
          900: { value: "#1d2129" },
        },
        // Success / Warning / Error
        success: { value: "#00b42a" },
        warning: { value: "#ff7d00" },
        danger: { value: "#f53f3f" },
      },
      fonts: {
        body: {
          value:
            '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        },
        mono: {
          value:
            '"JetBrains Mono", "Fira Code", "Source Code Pro", monospace',
        },
      },
      radii: {
        sm: { value: "4px" },
        md: { value: "6px" },
        lg: { value: "8px" },
        xl: { value: "12px" },
      },
      shadows: {
        sm: { value: "0 1px 2px 0 rgba(0,0,0,0.05)" },
        md: { value: "0 2px 8px 0 rgba(0,0,0,0.08)" },
        lg: { value: "0 4px 16px 0 rgba(0,0,0,0.12)" },
      },
    },
    semanticTokens: {
      colors: {
        // Surface backgrounds
        "bg.canvas": {
          value: { base: "{colors.neutral.50}", _dark: "{colors.neutral.900}" },
        },
        "bg.surface": {
          value: { base: "#ffffff", _dark: "{colors.neutral.800}" },
        },
        "bg.muted": {
          value: { base: "{colors.neutral.100}", _dark: "{colors.neutral.700}" },
        },
        // Text
        "text.primary": {
          value: { base: "{colors.neutral.900}", _dark: "#ffffff" },
        },
        "text.secondary": {
          value: { base: "{colors.neutral.600}", _dark: "{colors.neutral.300}" },
        },
        "text.muted": {
          value: { base: "{colors.neutral.400}", _dark: "{colors.neutral.500}" },
        },
        // Border
        "border.default": {
          value: { base: "{colors.neutral.200}", _dark: "{colors.neutral.700}" },
        },
        // Brand
        "brand.default": {
          value: { base: "{colors.brand.500}", _dark: "{colors.brand.400}" },
        },
      },
    },
  },

  // The output directory for your css system
  outdir: "styled-system",
});
