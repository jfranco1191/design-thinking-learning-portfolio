export default function EvidenceGallery({ items }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <figure
          key={item.src}
          className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50"
        >
          <img
            src={item.src}
            alt={item.caption}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-slate-600">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
