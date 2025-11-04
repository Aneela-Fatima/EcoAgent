import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", temp: 28 },
  { name: "Tue", temp: 30 },
  { name: "Wed", temp: 33 },
  { name: "Thu", temp: 31 },
  { name: "Fri", temp: 29 },
];

export default function TrendChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="temp" stroke="#2F855A" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
