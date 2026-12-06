import type { NextConfig } from "next";

const review = process.env.PORTFOLIO_STATIC_REVIEW === "1";

const basePath = process.env.PORTFOLIO_BASE_PATH ?? "";

const config: NextConfig = review ? {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_PORTFOLIO_BASE_PATH: basePath },
  trailingSlash: true,
} : {};

export default config;
