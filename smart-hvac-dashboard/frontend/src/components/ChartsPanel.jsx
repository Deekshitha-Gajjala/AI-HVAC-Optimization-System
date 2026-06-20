import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function ChartsPanel() {

  const chartData = [
    { time: "9 AM", people: 5 },
    { time: "10 AM", people: 12 },
    { time: "11 AM", people: 18 },
    { time: "12 PM", people: 28 },
    { time: "1 PM", people: 24 }
  ];

  return (
    <div className="chart-panel">

      <h2>Occupancy Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="people"
            stroke="#00e5ff"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ChartsPanel;