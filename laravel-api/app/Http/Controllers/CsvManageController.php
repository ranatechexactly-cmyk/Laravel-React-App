<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class CsvManageController extends Controller
{
    
    public function export()
    {
        $fileName = 'users.csv';
        $users = User::all();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"$fileName\"",
        ];

        $callback = function() use ($users) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Name', 'Email', 'Role']);

            foreach ($users as $user) {
                fputcsv($file, [$user->id, $user->name, $user->email, $user->role]);
            }

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}