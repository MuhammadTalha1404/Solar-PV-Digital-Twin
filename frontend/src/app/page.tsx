"use client";

import { getPrediction } from "@/lib/api";
import { useState, useEffect } from "react";
import ControlPanel from "@/components/ControlPanel";
import {
  PredictionInput,
  PredictionResponse,
} from "@/lib/types";
import PredictionCards from "@/components/PredictionCards";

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
  const [prediction, setPrediction] =
  useState<PredictionResponse | null>(null);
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

            const safeInput = {
              ...input,
              ghi:
                input.hour < 6 || input.hour > 19
                  ? 0
                  : input.ghi,
            };

            const result =
              await getPrediction(safeInput);

            setPrediction(result);

          } catch (err) {

            setError(
              "Could not connect to backend"
            );

          } finally {

            setLoading(false);

          }
        };

        fetchPrediction();

      }, [input]);

    
  return (
    <main style={{ padding: "20px" }}>
      <h1>Solar PV Digital Twin Dashboard</h1>

      <ControlPanel
        input={input}
        updateInput={updateInput}
      />
      <PredictionCards
        prediction={prediction}
        loading={loading}
        error={error}
      />
      <hr />

      <h2>Current Input Values</h2>

      <pre>
        {JSON.stringify(input, null, 2)}
      </pre>
    </main>
  );
}