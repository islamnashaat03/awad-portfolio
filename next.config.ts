import type { NextConfig } from "next";

const review = process.env.PORTFOLIO_STATIC_REVIEW === "1";

const config: NextConfig = review ? {
  output: "export",
  basePath: process.env.PORTFOLIO_BASE_PATH ?? "",
  trailingSlash: true,
} : {};

export default config;
