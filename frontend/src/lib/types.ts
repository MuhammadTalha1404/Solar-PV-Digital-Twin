export type PredictionInput = {
  ghi: number;
  temperature: number;
  wind_speed: number;
  hour: number;
  month: number;
  location: string;
  model_type: string;
};

export type PredictionResponse = {
  model_used: string;
  power_kw_rf: number;
  power_kw_xgb?: number;
  power_kw_lstm?: number;
  power_kw_theoretical: number;
  unit: string;
};