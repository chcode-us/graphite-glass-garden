/** Soft glowing blobs fixed behind the whole page. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -left-40 top-0 size-[38rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="animate-blob absolute -right-40 top-1/3 size-[34rem] rounded-full bg-indigo/20 blur-[120px] [animation-delay:-5s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-violet/10 blur-[120px] [animation-delay:-10s]" />
      <div className="grain absolute inset-0 opacity-40" />
    </div>
  );
}
