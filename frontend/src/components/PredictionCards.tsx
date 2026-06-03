import { PredictionResponse } from "@/lib/types";

type Props = {
  prediction: PredictionResponse | null;
  loading: boolean;
  error: string;
};

export default function PredictionCards({
  prediction,
  loading,
  error,
}: Props) {
  if (error) {
    return (
      <div>
        <h3>Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      <Card
        title="AI Predicted Output"
        value={
          loading
            ? "Loading..."
            : prediction
            ? `${prediction.power_kw_rf} ${prediction.unit}`
            : "Waiting..."
        }
      />

      <Card
        title="Physics Baseline"
        value={
          prediction
            ? `${prediction.power_kw_theoretical} ${prediction.unit}`
            : "Waiting..."
        }
      />

      <Card
        title="Model Used"
        value={prediction?.model_used || "Waiting..."}
      />
    </div>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        minWidth: "200px",
      }}
    >
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}