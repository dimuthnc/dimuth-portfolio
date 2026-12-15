export default function RootLoading() {
  return (
    <div className="fx-shell motion-safe:animate-pulse" aria-busy>
      <div className="site-pagehead studio-hero">
        <div>
          <div className="site-skeleton mb-4 h-4 w-28" />
          <div className="site-skeleton mb-5 h-16 w-5/6" />
          <div className="site-skeleton h-5 w-full" />
          <div className="site-skeleton mt-2 h-5 w-5/6" />
          <div className="site-skeleton mt-8 h-12 w-40" />
        </div>
        <div className="studio-portrait site-skeleton aspect-square" />
      </div>
      <div className="studio-shortcuts">
        {[1, 2, 3].map(i => <div key={i} className="site-skeleton h-24 md:h-48" />)}
      </div>
    </div>
  )
}
