export function Heading({ muted, strong, as: Tag = "h2" }: { muted: string; strong: string; as?: "h1" | "h2" }) {
  return (
    <Tag data-reveal className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-5xl">
      <span className="block text-ghost">{muted}</span>
      <span className="block text-ink">{strong}</span>
    </Tag>
  );
}
