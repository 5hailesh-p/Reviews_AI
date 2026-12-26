import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'jqophfczixsmxcupqpnj.storage.supabase.co',
      },
    ],
  },
};

export default nextConfig;
