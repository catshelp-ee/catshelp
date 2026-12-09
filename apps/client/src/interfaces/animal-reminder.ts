export interface AnimalReminders {
    today: AnimalReminder[];
    soon: AnimalReminder[];
    later: AnimalReminder[];
    completed: AnimalReminder[];
}

export interface AnimalReminder {
    id: number;
    animal_id: number;
    message: string;
    assignee: string;
    due_date: string;
    completed_date: string;
    action_label: string;
    action_redirect: string;
}
