// Renders one or more JSON-LD blocks. Each schema gets its own <script> so
// Google parses them independently.

export default function JsonLd({
  schemas,
}: {
  schemas: Record<string, unknown>[];
}) {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Schemas are author-controlled static objects, not user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
