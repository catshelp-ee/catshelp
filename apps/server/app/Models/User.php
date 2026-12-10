<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    public $timestamps = false;

    protected $fillable = [
        'full_name',
        'email',
        'identity_code',
        'citizenship',
        'role',
        'created_at',
        'location',
        'foster_home_start_date',
        'foster_home_end_date',
        'catshelp_mentor_id',
    ];

    protected $casts = [
        'foster_home_start_date' => 'datetime',
        'foster_home_end_date' => 'datetime',
    ];

    public function animals()
    {
        return $this->belongsToMany(Animal::class, 'animals_to_users')
            ->withPivot('start_date', 'end_date');
    }
}
