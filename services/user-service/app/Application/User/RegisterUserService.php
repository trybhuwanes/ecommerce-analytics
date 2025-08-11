<?php

namespace App\Application\User;

use App\Domain\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;

class RegisterUserService
{
    public function __construct(private UserRepositoryInterface $userRepo) {}

    public function execute(array $data)
    {
        $data['password'] = Hash::make($data['password']);
        return $this->userRepo->create($data);
    }
}