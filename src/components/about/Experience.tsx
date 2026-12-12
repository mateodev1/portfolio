import type { Experience as ExperienceItem } from "@/content";
import { formatPeriod } from "@/lib/dates";

export const Experience = ({ items }: { items: ExperienceItem[] }) => (
  <ol className="flex flex-col gap-8">
    {items.map(({ company, role, employment, start, end, location, summary, highlights }) => (
      <li key={`${company}-${start}`} className="flex flex-col gap-3 border-l-2 border-gray-300 pl-5">
        <div>
          <h3 className="title_sm text-lg text-gray-600">
            {role} · <span className="text-red">{company}</span>
          </h3>
          <p className="text_sm text-gray-400">
            {employment} · {formatPeriod(start, end)} · {location}
          </p>
        </div>
        <p className="text_md text-gray-500">{summary}</p>
        <ul className="flex list-disc flex-col gap-1 pl-5 text_sm text-gray-400">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </li>
    ))}
  </ol>
);
