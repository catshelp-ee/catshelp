<?php

namespace App\Services;

use App\Models\FosterHome;
use App\DTOs\FosterHomeDTO;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Carbon\Carbon;


class FosterHomeService
{
    public static function getFosterHomes()
    {
        $fosterHomes = FosterHome::all();
        $dtos = [];
        foreach ($fosterHomes as $fosterHome) {
            $dtos[] = FosterHomeDTO::fromModel($fosterHome);
        }
        return $dtos;
    }

    public static function update()
    {
        return response()->json(AnimalService::updateProfile($request->all()));
    }
}