import SectionHeader from "./SectionHeader";

export default function DataExplorerSection() {
  return (
    <section id="data-explorer" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        label="Data Explorer"
        title="NASA POWER Dataset Insights"
        description="This section summarizes the dataset, EDA notebook insights, and features used for solar power prediction."
      />

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-300">
        <p className="mb-3">
          <strong className="text-white">Dataset Source:</strong> NASA POWER
          dataset.
        </p>

        <p className="mb-3">
          The dataset contains solar and weather-related values used for PV power
          prediction.
        </p>

        <p className="mb-3">
          Important EDA insights from the notebook should be added here after
          reviewing the notebook markdown.
        </p>

        <p>
          The exact number of used features should be added after checking the
          project notebook. Do not guess the value.
        </p>
      </div>
    </section>
  );
}