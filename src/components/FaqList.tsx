export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {faqs.map((faq) => (
        <details key={faq.q}>
          <summary>{faq.q}</summary>
          <p className="mt-2">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
