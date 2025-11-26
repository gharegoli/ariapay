/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    domains: [
      "www.ariapay.me",
      "www.wordpress.ariapay.me",
      "wordpress.ariapay.me",
      "ariapay.me",
      "panel.ariapay.io",
      "panel.ariapay.me",
    ],
  },
  experimental: {
    nextScriptWorkers: true,
  },
  webpack(config) {
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.(".svg")
    );

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/,
      },
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] },
        use: ["@svgr/webpack"],
      }
    );

    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
  async rewrites() {
    return [
      {
        source: "/wp-admin/:path*",
        destination: "https://ariapay.me/wp-admin/:path*",
      },
      {
        source: "/wp-login.php",
        destination: "https://ariapay.me/wp-login.php",
      },
      {
        source: "/wp-json/:path*",
        destination: "https://ariapay.me/wp-json/:path*",
      },
      {
        source: "/wp-content/:path*",
        destination: "https://ariapay.me/wp-content/:path*",
      },
      {
        source: "/wp-includes/:path*",
        destination: "https://ariapay.me/wp-includes/:path*",
      },
      {
        source: "/plugins/:path*",
        destination: "https://ariapay.me/wp-content/plugins/:path*",
      },
      // {
      //   source: "/(\\/{1,}):foo(.*)",
      //   destination: "/:foo",
      //   permanent: true,
      // },
      // {
      //   source: "/:foo(.*?)(\\/{2,}):bar(.*)",
      //   destination: "/:foo/:bar",
      //   permanent: true,
      // },
    ];
  },
  async headers() {
    return [
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};
