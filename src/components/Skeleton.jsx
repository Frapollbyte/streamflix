export const MovieCardSkeleton = () => (
  <div className="aspect-[2/3] w-32 md:w-40 lg:w-48 flex-shrink-0 rounded-md bg-card skeleton" />
);

export const ContentRowSkeleton = ({ count = 8 }) => (
  <div className="relative px-4 md:px-8 lg:px-12 py-4">
    <div className="h-7 w-40 bg-card skeleton rounded-md mb-3" />
    <div className="flex gap-2 md:gap-3 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  </div>
);

export const HeroSkeleton = () => (
  <div className="relative h-[500px] md:h-[600px] bg-card skeleton">
    <div className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 px-4 md:px-12 lg:px-24">
      <div className="max-w-2xl">
        <div className="h-12 w-3/4 bg-background skeleton rounded-md mb-4" />
        <div className="h-16 w-full max-w-xl bg-background skeleton rounded-md mb-6" />
        <div className="flex gap-4">
          <div className="h-11 w-28 bg-background skeleton rounded-md" />
          <div className="h-11 w-36 bg-background skeleton rounded-md" />
        </div>
      </div>
    </div>
  </div>
);

export const CastSkeleton = () => (
  <div className="flex gap-4 overflow-hidden">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="flex-shrink-0 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-card skeleton" />
        <div className="h-4 w-16 bg-card skeleton rounded mt-2" />
      </div>
    ))}
  </div>
);
