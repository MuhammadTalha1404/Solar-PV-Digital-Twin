import SectionHeader from "./SectionHeader";

export default function PresentationSection() {
  return (
    <section id="presentation" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        label="Presentation"
        title="Final Canva Presentation"
        description="The final Canva presentation will be embedded here once the public embed link is available."
      />

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <iframe
          src="PASTE_CANVA_EMBED_LINK_HERE"
          className="h-[600px] w-full rounded-xl border border-slate-700 bg-slate-950"
          allowFullScreen
        />
      </div>
    </section>
  );
}