import { Helmet } from "react-helmet";

const Seo = () => {
  return (
    <Helmet>
      <title>
        AthlaMetric | Sports Analytics Agency for Teams, Academies and Media
      </title>

      <link rel="preload" as="image" href="/Diamond.webp" type="image/webp" />
      <link
        rel="preload"
        as="image"
        href="/diamondMob.webp"
        imageSrcSet="/diamondMob.webp"
        fetchPriority="high"
      />

      <meta
        name="description"
        content="AthlaMetric helps sports organizations unlock smarter decisions through performance analytics, scouting intelligence, fan insight, and custom reporting systems."
      />
      <meta
        name="keywords"
        content="AthlaMetric, sports analytics agency, performance dashboard, scouting analytics, sports data consulting, athlete development, match analysis, fan engagement insights, sports reporting platform"
      />
      <meta name="author" content="AthlaMetric" />
      <meta name="robots" content="index, follow" />

      <link rel="canonical" href="https://athlametric.com" />

      <meta
        property="og:title"
        content="AthlaMetric | Performance Intelligence for Modern Sports Organizations"
      />
      <meta
        property="og:description"
        content="Custom dashboards, scouting tools, reporting workflows, and strategic analytics support for teams, academies, leagues, and sports media brands."
      />
      <meta property="og:url" content="https://athlametric.com" />
      <meta property="og:type" content="website" />
      <meta
        property="og:image"
        content="https://athlametric.com/assets/og-image.jpg"
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AthlaMetric | Sports Analytics Agency" />
      <meta
        name="twitter:description"
        content="Analytics, scouting intelligence, and performance reporting systems built for ambitious sports organizations."
      />
      <meta
        name="twitter:image"
        content="https://athlametric.com/assets/og-image.jpg"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AthlaMetric",
          url: "https://athlametric.com",
          description:
            "AthlaMetric delivers sports analytics, scouting intelligence, fan insight, and custom reporting systems for teams, academies, leagues, and sports media brands.",
          logo: "https://athlametric.com/assets/logo.png",
          sameAs: [
            "https://athlametric.com",
            "https://www.linkedin.com/company/athlametric",
            "https://www.instagram.com/athlametric",
            "https://twitter.com/athlametric",
          ],
        })}
      </script>
    </Helmet>
  );
};

export default Seo;
