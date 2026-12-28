// Shared heading for every section below the hero:
// a hairline divider, a small numbered label, and a serif title.
const SectionHeading = ({ number, label, title }) => (
  <div className="border-t border-line pt-6 mb-10">
    <p className="font-mono text-sm text-accent mb-2">{number} / {label}</p>
    <h2 className="text-3xl md:text-4xl">{title}</h2>
  </div>
)

export default SectionHeading