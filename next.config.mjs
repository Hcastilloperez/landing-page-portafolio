/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Oculta el botón flotante "N" de Next.js en desarrollo (en producción nunca aparece).
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
