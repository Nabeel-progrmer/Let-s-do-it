// OneDrive/Windows endpoint policies can deny child-process creation during
// `next build`. Worker threads keep the build isolated without disabling
// compilation, linting or type checks, while one CPU keeps local builds light.
const nextConfig = { reactStrictMode: true, distDir: '.next-build', experimental: { workerThreads: true, cpus: 1, webpackBuildWorker: false } };
export default nextConfig;
