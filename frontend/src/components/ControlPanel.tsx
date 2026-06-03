import { PredictionInput } from "@/lib/types";

type Props = {
  input: PredictionInput;
  updateInput: (key: keyof PredictionInput, value: number | string) => void;
};

export default function ControlPanel({
  input,
  updateInput,
}: Props) {
  return (
    <div>
      <h2>Simulation Controls</h2>

      <label>
        GHI:
        <input
          type="number"
          value={input.ghi}
          onChange={(e) =>
            updateInput("ghi", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Temperature:
        <input
          type="number"
          value={input.temperature}
          onChange={(e) =>
            updateInput("temperature", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Wind Speed:
        <input
          type="number"
          value={input.wind_speed}
          onChange={(e) =>
            updateInput("wind_speed", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Hour:
        <input
          type="number"
          value={input.hour}
          onChange={(e) =>
            updateInput("hour", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Month:
        <select
          value={input.month}
          onChange={(e) =>
            updateInput("month", Number(e.target.value))
          }
        >
          {[...Array(12)].map((_, index) => (
            <option key={index + 1} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      </label>

      <br />

      <label>
        Location:
        <select
          value={input.location}
          onChange={(e) =>
            updateInput("location", e.target.value)
          }
        >
          <option value="lahore">Lahore</option>
        </select>
      </label>

      <br />

      <label>
        Model:
        <select
          value={input.model_type}
          onChange={(e) =>
            updateInput("model_type", e.target.value)
          }
        >
          <option value="all">All</option>
          <option value="rf">Random Forest</option>
          <option value="xgb">XGBoost</option>
          <option value="lstm">LSTM</option>
        </select>
      </label>
    </div>
  );
}