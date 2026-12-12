export const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) => (
  <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
    <p className="text-red subtitle">{eyebrow}</p>
    <h2 className="text-gray-600 title_md md:text-[32px]">{title}</h2>
    {description && <p className="text-gray-400 text_md">{description}</p>}
  </div>
);
