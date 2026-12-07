/** Fixed glows use gradients so the viewport needs no animated blur layers. */
export function Backdrop() {
  return (
    <div aria-hidden className="backdrop pointer-events-none fixed inset-0 -z-10">
      <div className="grain absolute inset-0 opacity-40" />
    </div>
  );
}
