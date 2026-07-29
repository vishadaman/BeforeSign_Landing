export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BeforeSign",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "AI contract intelligence platform that reads, explains, and risk-scores contracts in plain English before you sign. Currently onboarding pilot partners.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
