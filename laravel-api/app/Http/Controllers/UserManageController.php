<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class UserManageController extends Controller
{
    
    public function index()
    {
        $user = auth()->user();
        
        if ($user->role == 'admin') {
            $user = User::all();
        }
            
        $user = User::where('id', $user->id)->get();
        return response()->json($user);
    }

    public function store(Request $request)
    {
        $user = User::create($request->all());
        
        return response()->json([
            'message' => 'User added successfully',
            'data' => $user
        ]);
    }

    public function destroy($id)
    {
        $user = User::find($id);
        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully'
        ]);
    }

    public function show($id)
    {
        $user = User::find($id);
        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);
        $user->update($request->all());

        return response()->json([
            'message' => 'User updated successfully',
            'data' => $user
        ]);
    }

    public function updateProfileImage(Request $request, $id)
    {
        $user = User::find($id);

        if ($request->hasFile('profile_image')) {
            $file = $request->file('profile_image');
            $filename = time() . '_' . $file->getClientOriginalName();

            Storage::disk('public')->putFileAs('profile_images', $file, $filename);

            $user->profile_image = asset('storage/profile_images/' . $filename);
            $user->save();

            return response()->json([
                'message' => 'Profile image updated successfully',
                'data' => $user
            ]);
        } else {
            return response()->json([
                'message' => 'No profile image uploaded'
            ], 400);
        }
    }
}