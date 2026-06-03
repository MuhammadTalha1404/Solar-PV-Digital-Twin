function Placeholder({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-1 font-medium text-white">{value}</p>
    </div>
  );
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}

export default function SimulationSection() {
  return (
    <section id="simulation" className="mx-auto max-w-7xl px-6 pt-28">
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-300">
          Simulation Dashboard
        </p>
        <h2 className="mb-3 text-3xl font-bold text-white">
          Real-Time Solar PV Power Prediction
        </h2>
        <p className="max-w-3xl text-slate-400">
          This dashboard is designed for interactive solar PV prediction. The user
          will adjust solar conditions, send values to the backend, and compare AI
          model output with the physics baseline.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-4 text-xl font-semibold text-white">
            Input Controls
          </h3>

          <div className="space-y-4">
            <Placeholder label="GHI / Irradiance" value="0 to 1050 W/m²" />
            <Placeholder label="Temperature" value="1 to 50 °C" />
            <Placeholder label="Wind Speed" value="0 to 18 m/s" />
            <Placeholder label="Time of Day" value="0 to 23 hours" />
            <Placeholder label="Month" value="1 to 12" />
            <Placeholder label="Location" value="Default: Lahore" />
            <Placeholder label="Model" value="All / RF / XGBoost / LSTM" />
          </div>

          <p className="mt-5 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-200">
            Validation rule: if time is before 6 or after 19, GHI must be forced
            to 0.
          </p>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <InfoCard title="AI Predicted Output" value="Waiting..." />
            <InfoCard title="Physics Baseline" value="Waiting..." />
            <InfoCard title="Unit" value="kW/kWp" />
          </div>

          <div className="h-80 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-3 text-xl font-semibold text-white">
              AI Prediction vs Physics Baseline
            </h3>
            <p className="mb-4 text-slate-400">
              This chart area is ready for comparing Random Forest output with
              the theoretical physics baseline.
            </p>

            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-slate-500">
              Prediction Chart Placeholder
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 min-h-[420px] rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="mb-3 text-2xl font-semibold text-white">
          3D Solar Simulation
        </h3>
        <p className="mb-6 max-w-3xl text-slate-400">
          The 3D simulation team can place the solar panels, sun, wires, power
          room, breakers, and interactive solar environment here. This section is
          prepared to sit inside the same dashboard flow.
        </p>

        <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-slate-500">
          3D Canvas Placeholder
        </div>
      </div>
    </section>
  );
}
