import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function TemperatureChart({ data }) {
  const chartData = data.map((item) => ({
    time: item.dt_txt,
    temp: item.main.temp
  }));

  return (
    <div style={{ width: "100%", height: 400, marginTop: "40px" }}>
      <h2>Temperature Trend</h2>

      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}