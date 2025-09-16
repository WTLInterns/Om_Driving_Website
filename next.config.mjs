/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable all optimizations that cause module loading issues
  swcMinify: false,
  compiler: {
    removeConsole: false,
  },
  images: {
    unoptimized: true,
  },
  // Disable turbo mode which causes webpack issues
  turbo: false,
  // Force webpack 5 compatibility mode
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Completely disable module federation and dynamic imports optimization
    config.experiments = {
      ...config.experiments,
      topLevelAwait: false,
    };

    // Force synchronous module loading
    config.output = {
      ...config.output,
      chunkLoadTimeout: 300000, // 5 minutes
      crossOriginLoading: false,
      asyncChunks: false, // Disable async chunks
    };

    // Aggressive module resolution fixes
    config.resolve = {
      ...config.resolve,
      symlinks: false,
      cacheWithContext: false,
      fallback: {
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        url: false,
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: false,
        child_process: false,
        worker_threads: false,
        perf_hooks: false,
      },
    };

    // Disable all chunk splitting to prevent loading issues
    config.optimization = {
      ...config.optimization,
      splitChunks: false, // Completely disable chunk splitting
      runtimeChunk: false,
      minimize: false, // Disable minification
    };

    // Remove problematic plugins
    config.plugins = config.plugins.filter((plugin) => {
      return !plugin.constructor.name.includes('SplitChunks');
    });

    // Ensure proper entry configuration
    if (!isServer) {
      const originalEntry = config.entry;
      config.entry = async () => {
        const entries = await (typeof originalEntry === 'function' ? originalEntry() : originalEntry);
        return entries;
      };
    }

    return config;
  },
};

export default nextConfig;
