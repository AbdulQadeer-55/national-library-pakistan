/** Books rise behind the Library's arch while a page is on its way. The same
    drawing is in index.html, with its styles in public/styles/loader.css. */
export const fins = [
  [36, 74], [50, 58], [64, 49], [78, 44], [92, 42], [106, 44], [120, 49], [134, 58], [148, 74],
] as const

export default function LibraryMark() {
  return (
    <svg className="nlp-mark" viewBox="0 0 196 112" aria-hidden="true" focusable="false">
      <g className="nlp-mark-books">{fins.map(([x, top], i) => <rect key={x} x={x} y={top} width="11" height={102 - top} rx="1" data-tone={i % 4} />)}</g>
      <path className="nlp-mark-wall" d="M10 102V30h176v72h-14a74 66 0 0 0-148 0z" />
      <path className="nlp-mark-line" pathLength="1" d="M10 102V30h176v72M2 30v-8h192v8zM16 22V8h164v14M24 102a74 66 0 0 1 148 0M2 102h192" />
      <path className="nlp-mark-line" pathLength="1" d="M20 30a7 6 0 0 0 14 0M60 30a7 6 0 0 0 14 0M91 30a7 6 0 0 0 14 0M122 30a7 6 0 0 0 14 0M162 30a7 6 0 0 0 14 0" />
    </svg>
  )
}
