"use client";
const DeferredCopy = ({ title, description }: any) => (
  <section className="mx-auto max-w-5xl px-4 py-16" aria-label={title}>
    <h2 className="text-2xl font-bold text-[#0F3652]">{title}</h2>
    {description && <p className="mt-3 text-[#0F3652]">{description}</p>}
  </section>
);

export default DeferredCopy;
