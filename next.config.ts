import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // ✅ unoptimized: true hata diya — ab Next.js images optimize karega
    qualities: [100, 75, 50],
    // Agar kabhi remote images use kare toh yahan domains add kar
    // remotePatterns: [
    //   { protocol: 'https', hostname: 'images.example.com' },
    // ],
  },
  // PDF library runs from node_modules on the server (recommended for @react-pdf/renderer on Vercel)
  serverExternalPackages: ['@react-pdf/renderer'],
  // pdfkit loads its built-in fonts (Helvetica etc.) by a runtime require that Vercel's
  // file tracing misses, so ship those files with every API route that makes PDFs.
  outputFileTracingIncludes: {
    '/api/**/*': [
      './node_modules/pdfkit/js/standard-fonts/**/*',
      './node_modules/pdfkit/js/data/**/*',
    ],
  },
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },


  async headers() {
  return [
    {
      source: '/favicon.ico',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    },
  ];
},
};



export default nextConfig;