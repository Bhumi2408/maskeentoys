const CANONICAL_ORIGIN = "https://www.playareamanufacturer.com";
const NON_WWW_HOST = "playareamanufacturer.com";
const WWW_HOST = "www.playareamanufacturer.com";

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const nonWwwRedirectRoutes = [
  { source: "/", destination: `${CANONICAL_ORIGIN}/` },
  { source: "/:path+", destination: `${CANONICAL_ORIGIN}/:path+` },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const nonWwwHostPattern = `${escapeRegExp(NON_WWW_HOST)}(?::\\d+)?`;
    const wwwHostPattern = escapeRegExp(WWW_HOST);

    return nonWwwRedirectRoutes.flatMap(({ source, destination }) => [
      {
        source,
        has: [{ type: "host", value: NON_WWW_HOST }],
        destination,
        statusCode: 301,
      },
      {
        source,
        has: [
          {
            type: "header",
            key: "x-forwarded-host",
            value: nonWwwHostPattern,
          },
        ],
        missing: [{ type: "host", value: wwwHostPattern }],
        destination,
        statusCode: 301,
      },
    ]);
  },
};

export default nextConfig;
