/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/apothecary", destination: "/shop", permanent: false },
    ];
  },
};

export default nextConfig;
