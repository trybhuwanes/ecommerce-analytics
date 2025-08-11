<?php

namespace App\Http\Controllers;

use App\Application\User\RegisterUserService;
use App\Application\User\LoginUserService;
use Illuminate\Http\Request;
use Laravel\Sanctum\HasApiTokens;
use App\Domain\User;
use Illuminate\Support\Facades\Hash;    
use Illuminate\Support\Facades\Password;
use App\Notifications\ResetPasswordNotification;

class AuthController extends Controller
{
    // public function profile(Request $request)
    // {
    //     return response()->json(['message' => 'Register OK']);
    // }
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'role' => 'required',
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'role'     => $request->role,
        ]);
        
        return response()->json(['message' => 'Register OK']);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // Jika pakai Sanctum/Passport, generate token di sini!
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    public function profile(Request $request) {
        return response()->json([
            'status' => true,
            'message' => 'User Profile',
            'data' => $request->user()
        ]);
    }

    public function refresh(Request $request)
    {
        $user = $request->user();
        $user->tokens()->delete(); // Hapus semua token lama
        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    // public function updateProfile(Request $request)
    // {
    //     $user = $request->user();

    //     $request->validate([
    //         'name' => 'sometimes|required',
    //         'email' => 'sometimes|required|email|unique:users,email,' . $user->id,
    //         'password' => 'sometimes|string|min:6',
    //         'role' => 'sometimes|string|in:customer,admin,analyst'
    //     ]);

    //     $user->update($request->only('name', 'email'));
    //     return response()->json(['message' => 'Profile updated', 'user' => $user]);
    // }
    public function updateProfile(Request $request)
    {
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|string|email|unique:users,email,' . $request->user()->id,
            'password' => 'sometimes|string|min:6',
            'role' => 'sometimes|string|in:customer,admin,analyst'
        ]);

        $user = $request->user();

        if ($request->filled('name')) {
            $user->name = $request->name;
        }
        if ($request->filled('email')) {
            $user->email = $request->email;
        }
        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }
        if ($request->filled('role')) {
            $user->role = $request->role;
        }

        $user->save();

        return response()->json([
            'status' => true,
            'message' => 'Profile updated successfully',
            'data' => $user
        ]);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:6|confirmed',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json(['message' => 'Password has been reset']);
        } else {
            return response()->json(['message' => 'Invalid token or email'], 400);
        }
    }

    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);
        $status = Password::sendResetLink($request->only('email'));

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => 'Reset link sent']);
        } else {
            return response()->json(['message' => 'Email not found'], 404);
        }
    }

}