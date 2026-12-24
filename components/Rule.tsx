// Full-bleed dashed horizontal rule. It sits inside the centered column but
// spans the whole viewport, crossing the column's dashed side rails.
const Rule = () => (
  <div aria-hidden="true" className="relative h-0">
    <div className="absolute left-1/2 top-0 w-[200vw] -translate-x-1/2 border-t border-dashed border-border" />
  </div>
);

export default Rule;
