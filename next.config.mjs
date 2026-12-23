const nextConfig = {
  trailingSlash: true,
  images: { formats: ["image/avif","image/webp"] },
  async redirects() {
    return [
      // Old short address, redirected the same way as on the live site.
      {
        source: "/services/software-integration/",
        destination: "/services/custom-software-development/software-integration/",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
