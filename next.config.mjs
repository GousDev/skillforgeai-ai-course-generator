/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains:["img.clerk.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xszoxewzgtytkjfkodut.supabase.co",
      },
    ],
  },
};

export default nextConfig;
