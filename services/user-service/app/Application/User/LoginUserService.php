<?php

namespace App\Application\User;

use App\Domain\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;

class LoginUserService
{
    public function __construct(private UserRepositoryInterface $userRepo) {}

    public function execute(string $email, string $password)
    {
        $user = $this->userRepo->findByEmail($email);
        if (!$user || !Hash::check($password, $user->password)) {
            return null;
        }
        return $user;
    }
}