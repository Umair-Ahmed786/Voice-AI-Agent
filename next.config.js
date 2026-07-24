/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The deployed Vercel backend at voice-ai-agent-sand-omega.vercel.app
  // does not set Access-Control-Allow-Origin, and we cannot modify it.
  // Proxy /api/* to the deployed backend in dev so the UI and API share
  // an origin. In production both live on the same Vercel origin so
  // these rewrites resolve to the same /api/* path and never hit a
  // cross-origin target.
  async rewrites() {
    const target = 'https://voice-ai-agent-sand-omega.vercel.app';
    return [
      { source: '/api/:path*', destination: `${target}/api/:path*` },
    ];
  },
};

module.exports = nextConfig;
