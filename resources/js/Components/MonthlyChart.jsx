import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale, LinearScale, BarElement, PointElement, LineElement,
    Title, Tooltip, Legend, Filler
);

export default function MonthlyChart({ data }) {
    if (!data || !data.labels?.length) {
        return (
            <div className="flex items-center justify-center h-64 text-slate-600 text-sm">
                Belum ada data untuk ditampilkan
            </div>
        );
    }

    const chartData = {
        labels: data.labels,
        datasets: [
            {
                label: 'Pemasukan',
                data: data.income,
                backgroundColor: 'rgba(52, 211, 153, 0.7)',
                borderColor: 'rgb(52, 211, 153)',
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false,
            },
            {
                label: 'Pengeluaran',
                data: data.expense,
                backgroundColor: 'rgba(251, 113, 133, 0.7)',
                borderColor: 'rgb(251, 113, 133)',
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                align: 'end',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'rectRounded',
                    padding: 20,
                    font: { family: 'Inter', size: 11, weight: '600' },
                    color: '#94a3b8',
                },
            },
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
                        }).format(context.parsed.y);
                        return `${context.dataset.label}: ${value}`;
                    },
                },
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 10, weight: '500' }, color: '#475569' },
                border: { display: false },
            },
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(30, 41, 59, 0.5)', drawBorder: false },
                ticks: {
                    font: { family: 'Inter', size: 10 },
                    color: '#475569',
                    callback: (value) => {
                        if (value >= 1000000) return `${value / 1000000}jt`;
                        if (value >= 1000) return `${value / 1000}rb`;
                        return value;
                    },
                },
                border: { display: false },
            },
        },
        interaction: { intersect: false, mode: 'index' },
    };

    return (
        <div className="h-64 lg:h-72">
            <Bar data={chartData} options={options} />
        </div>
    );
}
