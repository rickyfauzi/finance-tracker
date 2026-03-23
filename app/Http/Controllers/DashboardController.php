<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Summary cards
        $totalIncome = $user->transactions()->ofType('income')->sum('amount');
        $totalExpense = $user->transactions()->ofType('expense')->sum('amount');
        $totalBalance = $totalIncome - $totalExpense;

        // Monthly chart data (last 6 months)
        $monthlyData = $this->getMonthlyData($user->id);

        // Category breakdown for doughnut chart (current month expenses)
        $categoryBreakdown = $this->getCategoryBreakdown($user->id);

        // Recent transactions
        $recentTransactions = $user->transactions()
            ->with('category')
            ->latest('date')
            ->take(5)
            ->get()
            ->map(function ($t) {
                return [
                    'id' => $t->id,
                    'amount' => $t->amount,
                    'type' => $t->type,
                    'date' => $t->date->format('Y-m-d'),
                    'description' => $t->description,
                    'category' => [
                        'name' => $t->category->name,
                        'icon' => $t->category->icon,
                    ],
                ];
            });

        return Inertia::render('Dashboard', [
            'summary' => [
                'totalBalance' => (float) $totalBalance,
                'totalIncome' => (float) $totalIncome,
                'totalExpense' => (float) $totalExpense,
            ],
            'monthlyData' => $monthlyData,
            'categoryBreakdown' => $categoryBreakdown,
            'recentTransactions' => $recentTransactions,
        ]);
    }

    private function getMonthlyData(int $userId): array
    {
        $months = [];
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $months[] = [
                'year' => (int) $date->year,
                'month' => (int) $date->month,
                'label' => $date->translatedFormat('M Y'),
            ];
        }

        $transactions = Transaction::where('user_id', $userId)
            ->where('date', '>=', now()->subMonths(5)->startOfMonth())
            ->select(
                DB::raw('YEAR(date) as year'),
                DB::raw('MONTH(date) as month'),
                'type',
                DB::raw('SUM(amount) as total')
            )
            ->groupBy('year', 'month', 'type')
            ->get();

        $labels = [];
        $incomeData = [];
        $expenseData = [];

        foreach ($months as $m) {
            $labels[] = $m['label'];
            
            $income = $transactions->first(function ($t) use ($m) {
                return (int)$t->year === $m['year'] && (int)$t->month === $m['month'] && $t->type === 'income';
            });
            
            $expense = $transactions->first(function ($t) use ($m) {
                return (int)$t->year === $m['year'] && (int)$t->month === $m['month'] && $t->type === 'expense';
            });

            $incomeData[] = $income ? (float) $income->total : 0;
            $expenseData[] = $expense ? (float) $expense->total : 0;
        }

        return [
            'labels' => $labels,
            'income' => $incomeData,
            'expense' => $expenseData,
        ];
    }

    private function getCategoryBreakdown(int $userId): array
    {
        $breakdown = Transaction::where('transactions.user_id', $userId)
            ->where('transactions.type', 'expense')
            ->whereMonth('transactions.date', now()->month)
            ->whereYear('transactions.date', now()->year)
            ->join('categories', 'transactions.category_id', '=', 'categories.id')
            ->select('categories.name', DB::raw('SUM(transactions.amount) as total'))
            ->groupBy('categories.name')
            ->orderByDesc('total')
            ->get();

        return [
            'labels' => $breakdown->pluck('name')->toArray(),
            'data' => $breakdown->pluck('total')->map(fn($v) => (float) $v)->toArray(),
        ];
    }
}
