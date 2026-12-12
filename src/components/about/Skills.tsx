import type { SkillGroup } from "@/content";

export const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="rounded-full bg-gray-300 px-3 py-1 text_sm text-gray-500">
        {item}
      </li>
    ))}
  </ul>
);

export const Skills = ({ groups }: { groups: SkillGroup[] }) => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
    {groups.map(({ label, items }) => (
      <div key={label} className="flex flex-col gap-3">
        <h3 className="title_sm text-gray-600">{label}</h3>
        <Chips items={items} />
      </div>
    ))}
  </div>
);
