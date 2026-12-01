import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: { "/*": ["./content/oyun/**/*", "./content/translations/**/*"] },
  images: {
    domains: ["img.youtube.com"],
    remotePatterns: [
      {"protocol":"https","hostname":"us.v-cdn.net","pathname":"/5020507/uploads/editor/a1/m3csealbgr6t.jpg"},
      {"protocol":"https","hostname":"res.cloudinary.com","pathname":"/dewzjk72j/image/authenticated/s--AW-W6VWc--/c_lfill%2Cw_640/f_auto%3Aimage%2Cq_auto/v1/cms/Skyrim-AnniversaryBundle_ExpandedGallery_3240x1823-01.jpg-accd570e16f1fa7e37a3d4fe6af47f4c"},
      {"protocol":"https","hostname":"esosslfiles-a.akamaihd.net","pathname":"/ape/uploads/2026/09/bfa293e6b05b93e49b8c47c25f278eb9.png"},
      {"protocol":"https","hostname":"esosslfiles-a.akamaihd.net","pathname":"/ape/uploads/2026/11/b55ba3a732acd8bdc4128c361d688c71.jpg"},
      // YouTube Ana Thumbnail Sunucusu
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      // Google User Content (hata mesajınızdakiyle eşleşen)
      {
        protocol: 'https',
        hostname: 'yt3.ggpht.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      // Geniş bir kural olarak ekleyelim
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com',
      },
    ],
  },
};

export default nextConfig;