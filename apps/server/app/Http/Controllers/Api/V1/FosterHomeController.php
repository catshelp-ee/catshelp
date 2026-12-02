<?php

namespace App\Http\Controllers\Api\V1;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Services\FosterHomeService;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use App\Enums\UserRole;

class FosterHomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();
        if (!$user || $user->role !== UserRole::ADMIN->value) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json(FosterHomeService::getFosterHomes());
    }

    public function update(Request $request)
    {
        $user = Auth::user();
        if (!$user || $user->role !== UserRole::ADMIN->value) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json(FosterHomeService::update($request->all()));
    }

}