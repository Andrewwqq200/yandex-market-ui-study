import { Placeholder } from "@/components/placeholder";

const columns = [6, 5, 4, 4];

export function Footer() {
  return (
    <footer className="mt-2 border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[240px_1fr] lg:px-10">
        <div>
          <Placeholder className="h-4 w-48 bg-foreground/15" />
          <Placeholder className="mt-3 h-3 w-40" />
          <div className="mt-4 h-24 w-24 rounded-lg bg-foreground/10" aria-hidden="true" />
          <ul className="mt-5 flex flex-wrap gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <li key={index} className="h-9 w-28 rounded-lg border border-line bg-well" aria-hidden="true" />
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {columns.map((rows, column) => (
            <section key={column} aria-label={`Колонка ${column + 1}`}>
              <Placeholder className="mb-4 h-3.5 w-24 bg-foreground/15" />
              <ul className="space-y-3">
                {Array.from({ length: rows }, (_, row) => (
                  <li key={row}>
                    <Placeholder className="h-3 max-w-full" style={{ width: `${50 + ((column + row) % 4) * 12}%` }} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 sm:px-6 lg:px-10">
          <Placeholder className="h-3 w-56" />
          <p className="text-sm text-muted">Учебный макет главной. Это не официальный сайт.</p>
        </div>
      </div>
    </footer>
  );
}
