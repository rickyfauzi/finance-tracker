<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // Income categories
            ['name' => 'Gaji', 'icon' => 'banknote', 'type' => 'income'],
            ['name' => 'Freelance', 'icon' => 'laptop', 'type' => 'income'],
            ['name' => 'Investasi', 'icon' => 'trending-up', 'type' => 'income'],
            ['name' => 'Hadiah', 'icon' => 'gift', 'type' => 'income'],
            ['name' => 'Lainnya', 'icon' => 'plus-circle', 'type' => 'income'],

            // Expense categories
            ['name' => 'Makanan', 'icon' => 'utensils', 'type' => 'expense'],
            ['name' => 'Transportasi', 'icon' => 'car', 'type' => 'expense'],
            ['name' => 'Belanja', 'icon' => 'shopping-bag', 'type' => 'expense'],
            ['name' => 'Tagihan', 'icon' => 'receipt', 'type' => 'expense'],
            ['name' => 'Hiburan', 'icon' => 'gamepad-2', 'type' => 'expense'],
            ['name' => 'Kesehatan', 'icon' => 'heart-pulse', 'type' => 'expense'],
            ['name' => 'Pendidikan', 'icon' => 'graduation-cap', 'type' => 'expense'],
            ['name' => 'Lainnya', 'icon' => 'more-horizontal', 'type' => 'expense'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
