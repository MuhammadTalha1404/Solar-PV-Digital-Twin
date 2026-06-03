import SectionHeader from "./SectionHeader";

function ModelCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </div>
  );
}

function VisualBox({ title }: { title: string }) {
  return (
    <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-center text-slate-500">
      {title}
    </div>
  );
}

export default function MLModelsSection() {
  return (
    <section id="ml-models" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        label="ML Models"
        title="Models Used in the Project"
        description="The project uses three trained models: Random Forest, XGBoost, and LSTM."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ModelCard
          title="Random Forest"
          description="Tree-based machine learning model used as the primary AI predicted output on the dashboard."
        />
        <ModelCard
          title="XGBoost"
          description="Boosting model used to compare prediction performance with Random Forest and LSTM."
        />
        <ModelCard
          title="LSTM"
          description="Deep learning model trained with PyTorch for sequence-based solar prediction."
        />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="mb-3 text-xl font-semibold text-white">
          Model Visualizations
        </h3>
        <p className="mb-5 text-slate-400">
          Add training graphs, actual vs predicted graphs, metrics summaries,
          loss curves, and comparison plots from the ML visuals folder here.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <VisualBox title="Random Forest Visuals" />
          <VisualBox title="XGBoost Visuals" />
          <VisualBox title="LSTM Visuals" />
          <VisualBox title="Model Comparison Visuals" />
        </div>
      </div>
    </section>
  );
}