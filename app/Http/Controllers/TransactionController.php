<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTransactionRequest;
use App\Http\Requests\UpdateTransactionRequest;
use App\Http\Resources\TransactionResource;
use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $query = Auth::user()->transactions()->with('category')->latest('date');

        // Filter by month/year
        if ($request->filled('month') && $request->filled('year')) {
            $query->ofMonth((int) $request->year, (int) $request->month);
        } elseif ($request->filled('year')) {
            $query->whereYear('date', $request->year);
        }

        // Filter by type
        if ($request->filled('type')) {
            $query->ofType($request->type);
        }

        // Search by description
        if ($request->filled('search')) {
            $query->where('description', 'like', '%' . $request->search . '%');
        }

        $transactions = $query->paginate(15)->withQueryString();

        $categories = Category::all()->groupBy('type');

        return Inertia::render('Transactions/Index', [
            'transactions' => TransactionResource::collection($transactions),
            'categories' => $categories,
            'filters' => $request->only(['month', 'year', 'type', 'search']),
        ]);
    }

    public function store(StoreTransactionRequest $request)
    {
        Auth::user()->transactions()->create($request->validated());

        return redirect()->back()->with('success', 'Transaksi berhasil ditambahkan!');
    }

    public function update(UpdateTransactionRequest $request, Transaction $transaction)
    {
        Gate::authorize('update', $transaction);

        $transaction->update($request->validated());

        return redirect()->back()->with('success', 'Transaksi berhasil diperbarui!');
    }

    public function destroy(Transaction $transaction)
    {
        Gate::authorize('delete', $transaction);

        $transaction->delete();

        return redirect()->back()->with('success', 'Transaksi berhasil dihapus!');
    }

    public function truncate()
    {
        Auth::user()->transactions()->delete();

        return redirect()->back()->with('success', 'Semua transaksi berhasil direset!');
    }
}
