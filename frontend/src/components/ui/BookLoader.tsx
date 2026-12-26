// The leaves of this book are the textiles of Pakistan's regions. Its styles
// live in public/styles/loader.css, which index.html also uses before React.
const leaves = ['punjab', 'sindh', 'khyber-pakhtunkhwa', 'balochistan', 'gilgit-baltistan', 'azad-jammu-kashmir', 'islamabad']

export default function BookLoader() {
  return (
    <div className="book" aria-hidden="true">
      <b /><b />
      {leaves.map((slug, i) => (
        <i key={slug} data-leaf={slug} style={{ animationDelay: `${(i * 0.28 - 1.5).toFixed(2)}s` }} />
      ))}
    </div>
  )
}
