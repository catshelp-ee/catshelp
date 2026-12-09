import { animalsApi } from '@api/animals.service.ts';
import type { AnimalReminder } from '@interfaces/animal-reminder.ts';
import type { AnimalSummary } from '@interfaces/animal-summary.ts';
import { useEffect, useState } from 'react';

export function useReminders(animals: AnimalSummary[]) {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!animals || animals.length === 0) {
            setLoading(false);
            return;
        }

        // Prevent state updates after component unmounts
        // Example: User navigates away at 100ms, API returns at 500ms
        // Without this check, setReminders() would run on unmounted component → warning/error
        let isMounted = true;

        const fetchReminders = async () => {
            setLoading(true);
            setError(null);

            try {
                const allReminders: AnimalReminder[] = [];
                for (let i = 0; i < animals.length; i++) {
                    const animalSummary = animals[i];

                    const reminders = await animalsApi.getReminders(animalSummary.id);
                    allReminders.push(...reminders);
                }

                if (isMounted) {
                    setReminders(allReminders);
                }
            } catch (e) {
                if (isMounted) {
                    setError(e as Error);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchReminders();

        return () => {
            isMounted = false;
        };
    }, [animals]);

    return { reminders, loading, error };
}
