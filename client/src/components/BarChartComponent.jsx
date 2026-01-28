import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const BarChartComponent = ({ data }) => {
  const {monthlyApplications}=data
  console.log(monthlyApplications)
  return (
    <ResponsiveContainer width='91%' height={300}>
      <BarChart data={monthlyApplications} margin={{ top: 50 }}>
        <CartesianGrid strokeDasharray='3 3 ' />
        <XAxis dataKey='date' />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey='count' fill='#5B53FF' barSize={45} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;