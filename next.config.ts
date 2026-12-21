import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Resolve metadata before emitting HTML for every user agent, so canonical,
  // hreflang and robots directives are present in the initial document head.
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: { "/*": ["./content/oyun/**/*", "./content/translations/**/*"] },
  async headers() {
    const security = [
  {
    "key": "X-Content-Type-Options",
    "value": "nosniff"
  },
  {
    "key": "X-Frame-Options",
    "value": "SAMEORIGIN"
  },
  {
    "key": "Referrer-Policy",
    "value": "strict-origin-when-cross-origin"
  },
  {
    "key": "Permissions-Policy",
    "value": "camera=(), microphone=(), geolocation=()"
  },
  {
    "key": "Strict-Transport-Security",
    "value": "max-age=31536000"
  },
  {
    "key": "Content-Security-Policy-Report-Only",
    "value": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https:; font-src 'self' data: https:; img-src 'self' blob: data: https:; connect-src 'self' https:; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; worker-src 'self' blob:"
  }
];
    if(process.env.VERCEL_ENV==="preview") security.push({key:"X-Robots-Tag",value:"noindex, nofollow"});
    return [
      {source:"/:path*",headers:security},
      {source:"/api/:path*",headers:[{key:"X-Robots-Tag",value:"noindex"}]},
      {source:"/fonts/:file*",headers:[{key:"Cache-Control",value:"public, max-age=604800, stale-while-revalidate=86400"}]}];
  },
  images: {
    
    remotePatterns: [
      {protocol:"https",hostname:"www.dunemovie.com",pathname:"/assets/images/fullbanner.jpg",search:""},
      {protocol:"https",hostname:"cdn.moviefone.com",pathname:"/admin-uploads/highlights/images/dune-part-three-official-poster_1783537689.webp",search:""},
      {protocol:"https",hostname:"img.youtube.com"},
      {protocol:"https",hostname:"sabqnocmojsvqchufplj.supabase.co",pathname:"/storage/v1/object/public/universes/harry-potter/great-hall.webp",search:"?v=20261215-125231"},
      {protocol:"https", hostname:"sabqnocmojsvqchufplj.supabase.co", pathname:"/storage/v1/object/public/universes/**",search:""},
      {protocol: "https", hostname: "sabqnocmojsvqchufplj.supabase.co", pathname: "/storage/v1/object/public/dungeon-diaries-media/**", search: ""},
      {"protocol":"https","hostname":"static1-us.millenium.gg","pathname":"/articles/2/28/62/%40/30882-1043895-rhokdelar-orig-1-article_cover_bd-1.jpg","search":""},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/blog_thumbnail/g1/G15MK5CTEFNZ1691526628513.jpg","search":""},
      {"protocol":"https","hostname":"static1-us.millenium.gg","pathname":"/articles/0/49/50/%40/55929-engineer-article_cover_bd-1.jpg","search":""},
      {"protocol":"https","hostname":"wow.zamimg.com","pathname":"/uploads/blog/images/53493-is-mythic-loot-devaluing-heroic-raiding-in-midnight.png","search":""},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/content_entry_media/XLVYNOF8NHXU1789246420197.png","search":""},
      {"protocol":"https","hostname":"media.dotesports.com","pathname":"/wp-content/uploads/2024/05/diablo-4-blood-maiden-summoning.jpg","search":""},
      {"protocol":"https","hostname":"cdn.sanity.io","pathname":"/images/p9yc0a85/production/b22bc815b2986d2937b584063e79724f1d2da3a4-1574x816.png","search":""},
      {"protocol":"https","hostname":"gamewave.fr","pathname":"/static/images/medias/upload/Amandine%20Hiver%202025/thumbs/filtre-butins-avance-890x502.webp","search":""},
      {"protocol":"https","hostname":"www.buffed.de","pathname":"/screenshots/1280x1024/2024/02/WoW-Classic-Hardcore-buffed.jpg"},
      {"protocol":"https","hostname":"static1-us.millenium.gg","pathname":"/articles/2/20/22/%40/18624-1027203-assa-orig-1-amp_main_media_schema-1.jpg"},
      {"protocol":"https","hostname":"static1.millenium.org","pathname":"/articles/9/36/11/79/%40/1307091-thrall-article_cover_bd-1.jpg"},
      {"protocol":"https","hostname":"media.moddb.com","pathname":"/images/downloads/1/164/163087/Word_of_Warcraft_62.jpg"},
      {"protocol":"https","hostname":"static1-us.millenium.gg","pathname":"/articles/6/21/96/%40/21885-1037040-holy-orig-1-article_cover_bd-1.jpg"},
      {"protocol":"https","hostname":"cdn.alza.cz","pathname":"/Foto/or/articles/36963/img/world-of-warcraft-classic-ragnaros.jpg"},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/content_entry_media/6i/6IOXC42AUBHX1789319298469.png"},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/content_entry_media/g9/G9O3NIE6LBWG1789320167615.png"},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/content_entry_media/bj/BJA1IFS2DYL51793835840867.png"},
      {"protocol":"https","hostname":"cdn.mos.cms.futurecdn.net","pathname":"/v2/t%3A0%2Cl%3A320%2Ccw%3A1920%2Cch%3A1440%2Cq%3A80%2Cw%3A1920/zHAEppaqEmNpLUtnSExpdE.jpg"},
      {"protocol":"https","hostname":"diablo.4fansites.de","pathname":"/bilder/diablo-4/guides/builds/diablo-4-season-13-whirlwind-barbarian-build/diablo-4-season-13-whirlwind-barbarian-build-guide.webp"},
      {"protocol":"https","hostname":"static.inven.co.kr","pathname":"/column/2024/02/16/news/i8253980140.jpg"},
      {"protocol":"https","hostname":"wow.zamimg.com","pathname":"/uploads/blog/images/48681-too-much-complexity-means-players-arent-playing-state-of-druids-in-diablo-4.jpg"},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/gallery/st/STYGBO236XGJ1789168924426.jpg"},
      {"protocol":"https","hostname":"bnetcmsus-a.akamaihd.net","pathname":"/cms/page_media/LTGRRLFRUDS21788460872853.png"},
      {"protocol":"https","hostname":"images2.penguinrandomhouse.com","pathname":"/cover/9798217298518"},
      {"protocol":"https","hostname":"store-images.s-microsoft.com","pathname":"/image/apps.4974.13550459053619040.81610713-4c64-470c-b543-bcffffaa6ea3.efb7c846-2f32-4a2d-b2d4-cd8109721332"},
      {"protocol":"https","hostname":"media.nichegamer.com","pathname":"/wp-content/uploads/2025/12/divinity-12-11-25-2.jpg"},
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