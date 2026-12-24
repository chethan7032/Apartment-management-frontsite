import { Helmet } from "react-helmet-async";
import { CONFIG } from "../config";

export default function Seo({ title, description, path = "/", structuredData }) {
  const fullTitle = title.includes("Stayflow") ? title : `${title} | Stayflow`;
  const url = `${CONFIG.siteUrl}${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Stayflow" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${CONFIG.siteUrl}/assets/images/stayflow-property-manager.jpg`} />
      <meta name="twitter:card" content="summary_large_image" />
      {structuredData && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}
    </Helmet>
  );
}
