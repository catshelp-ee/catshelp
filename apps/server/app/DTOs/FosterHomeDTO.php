<?php

namespace App\DTOs;

use App\Models\FosterHome;
use App\Models\User;

readonly class FosterHomeDTO
{
    public function __construct(
        public int $id,
        public string $name,
        public string $email,
        public string $mentor,
        public ?string $location,
        public ?\DateTime $start_date,
        public ?\DateTime $end_date,
    ) {}

    public static function fromModel(FosterHome $fosterHome): self
    {
        $user = $fosterHome->user;
        $mentor = User::find($fosterHome->catshelp_mentor_id);

        return new self(
            id: $fosterHome->id,
            name: $user->full_name ?? '-',
            email: $user->email ?? '-',
            mentor: $mentor->full_name ?? '-',
            location: $fosterHome->location,
            start_date: $fosterHome->start_date,
            end_date: $fosterHome->end_date,
        );
    }
}