interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders Schema.org JSON-LD in server-rendered HTML while escaping '<' to
 * prevent unintended script tag termination.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
