/** Shell shown while a product page's URL data resolves. Matches the real layout. */
export function ProductSkeleton() {
  return (
    <div className="wrap pt-6 pb-12" aria-busy="true">
      <div className="bg-mist-deep h-4 w-56 rounded-lg" />
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="bg-steel rounded-panel aspect-[4/5]" />
        <div className="space-y-5">
          <div className="bg-mist-deep h-3 w-24 rounded-lg" />
          <div className="bg-mist-deep h-14 w-4/5 rounded-2xl" />
          <div className="bg-mist-deep h-8 w-32 rounded-lg" />
          <div className="bg-mist-deep h-20 w-full rounded-2xl" />
          <div className="bg-mist-deep h-13 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
