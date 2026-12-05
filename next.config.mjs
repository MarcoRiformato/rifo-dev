import rehypePrism from '@mapbox/rehype-prism'
import nextMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  // Old CV-site URLs, so links and Google results don't hit a 404.
  async redirects() {
    return [
      { source: '/about', destination: '/#chi-sono', permanent: true },
      { source: '/projects', destination: '/#casi-studio', permanent: true },
      { source: '/thank-you', destination: '/grazie', permanent: true },
      // the serramenti landing was removed on 2026-12-05
      { source: '/per-serramentisti', destination: '/', permanent: true },
    ]
  },
  experimental: {
    outputFileTracingIncludes: {
      '/articles/*': ['./src/app/articles/**/*.mdx'],
    },
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypePrism],
  },
})

export default withMDX(nextConfig)
