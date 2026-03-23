import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const CHART_COLORS = [
    '#818cf8', // indigo
    '#a78bfa', // violet
    '#f472b6', // pink
    '#fb7185', // rose
    '#fb923c', // orange
    '#fbbf24', // amber
    '#34d399', // emerald
    '#2dd4bf', // teal
    '#22d3ee', // cyan
    '#60a5fa', // blue
];

export default function CategoryDoughnutChart({ data }) {
    if (!data || !data.labels?.length) {
        return (
            <div className="flex items-center justify-center h-48 text-slate-600 text-sm">
                Belum ada pengeluaran bulan ini
            </div>
        );
    }

    const total = data.data.reduce((sum, val) => sum + val, 0);

    const chartData = {
        labels: data.labels,
        datasets: [{
            data: data.data,
            backgroundColor: CHART_COLORS.slice(0, data.labels.length),
            borderColor: '#0f172a',
            borderWidth: 3,
            hoverOffset: 8,
        }],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                titleFont: { family: 'Inter', size: 12, weight: '600' },
                bodyFont: { family: 'Inter', size: 11 },
                padding: 12,
                cornerRadius: 10,
                borderColor: 'rgba(148, 163, 184, 0.1)',
                borderWidth: 1,
                callbacks: {
                    label: function (context) {
                        const value = new Intl.NumberFormat('id-ID', {
                            style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
                        }).format(context.parsed);
                        const percentage = ((context.parsed / total) * 100).toFixed(1);
                        return `${value} (${percentage}%)`;
                    },
                },
            },
        },
    };

    return (
        <div className="flex flex-col items-center gap-5">
            <div className="w-40 h-40 flex-shrink-0">
                <Doughnut data={chartData} options={options} />
            </div>
            <div className="w-full space-y-2">
                {data.labels.map((label, index) => {
                    const percentage = ((data.data[index] / total) * 100).toFixed(1);
                    return (
                        <div key={label} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: CHART_COLORS[index] }}
                                />
                                <span className="text-slate-400 font-medium">{label}</span>
                            </div>
                            <span className="text-slate-500 font-semibold tabular-nums">{percentage}%</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
