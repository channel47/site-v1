const connectorBase = "https://github.com/channel47/mcps/tree/main"
const sections = ":section(projects|plugins|connectors|skills|notes|posts|stories)"
const connector = ":connector(google-ads|bing-ads)"

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    const connectorRoutes = ["", ".md", "-mcp", "-mcp.md", "/opengraph-image"].map(suffix => ({
      source: `/${sections}/${connector}${suffix}`,
      destination: `${connectorBase}/:connector`,
      permanent: true,
    }))
    return [
      ...connectorRoutes,
      {
        source: "/:section(about|browse|newsletter|subscribe|session|guides|labs|projects|notes|stories|plugins|connectors|skills|workshops)/:path*",
        destination: "/",
        permanent: true,
      },
      // Images in /posts/ and /tools/ still appear in previously sent emails.
      { source: "/tools", destination: "/", permanent: true },
      { source: "/posts", destination: "/", permanent: true },
      { source: "/posts/:slug([a-z0-9-]+)", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
