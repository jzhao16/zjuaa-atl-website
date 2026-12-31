export function PageHero({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <div className="border-b border-zju-line bg-zju-sky">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold text-zju-navy">{title}</h1>
        {lead ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-zju-ink">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
