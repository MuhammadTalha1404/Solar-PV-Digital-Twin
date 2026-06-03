"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import MLModelsSection from "./components/MLModelsSection";
import DataExplorerSection from "./components/DataExplorerSection";
import PresentationSection from "./components/PresentationSection";
import ContributorsSection from "./components/ContributorsSection";
import { getPrediction } from "@/lib/api";
import ControlPanel from "@/components/ControlPanel";
import PredictionCards from "@/components/PredictionCards";
import { PredictionInput, PredictionResponse } from "@/lib/types";

const defaultInput: PredictionInput = {
  ghi: 500,
  temperature: 25,
  wind_speed: 2,
  hour: 12,
  month: 6,
  location: "lahore",
  model_type: "all",
};

export default function Home() {
  const [input, setInput] = useState<PredictionInput>(defaultInput);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateInput = (
    key: keyof PredictionInput,
    value: number | string
  ) => {
    setInput((prev) => {
      const next = {
        ...prev,
        [key]: value,
      };

      if (key === "hour") {
        const hour = Number(value);

        if (hour < 6 || hour > 19) {
          next.ghi = 0;
        }
      }

      return next;
    });
  };

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        setLoading(true);
        setError("");

        const safeInput: PredictionInput = {
          ...input,
          ghi: input.hour < 6 || input.hour > 19 ? 0 : input.ghi,
        };

        const result = await getPrediction(safeInput);
        setPrediction(result);
      } catch {
        setError("Could not connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchPrediction();
  }, [input]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />

      <section id="simulation" className="mx-auto max-w-7xl px-6 pt-28">
        <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-300">
            Simulation Dashboard
          </p>

          <h1 className="mb-3 text-3xl font-bold text-white">
            Real-Time Solar PV Power Prediction
          </h1>

          <p className="max-w-3xl text-slate-400">
            Adjust solar conditions and view AI-based solar PV power prediction
            using the backend models and physics baseline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ControlPanel input={input} updateInput={updateInput} />
          </div>

          <div className="space-y-6 lg:col-span-2">
            <PredictionCards
              prediction={prediction}
              loading={loading}
              error={error}
            />

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-3 text-xl font-semibold text-white">
                Current Input Values
              </h2>

              <pre className="overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                {JSON.stringify(input, null, 2)}
              </pre>
            </div>

            <div className="h-80 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-3 text-xl font-semibold text-white">
                AI Prediction vs Physics Baseline
              </h2>

              <p className="mb-4 text-slate-400">
                This area is ready for the prediction chart comparing Random
                Forest output with the theoretical physics baseline.
              </p>

              <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-slate-500">
                Prediction Chart Placeholder
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 min-h-[420px] rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">
            3D Solar Simulation
          </h2>

          <p className="mb-6 max-w-3xl text-slate-400">
            The 3D simulation team can place the solar panels, sun, wires, power
            room, breakers, and interactive solar environment here. This section
            should later use the same prediction data as the dashboard.
          </p>

          <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-slate-500">
            3D Canvas Placeholder
          </div>
        </div>
      </section>

      <MLModelsSection />
      <DataExplorerSection />
      <PresentationSection />
      <ContributorsSection />
    </main>
  );
}