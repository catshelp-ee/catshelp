import { animalsApi } from '@api/animals.service.ts';
import type { AnimalReminder, AnimalReminders } from '@interfaces/animal-reminder.ts';
import { observer } from 'mobx-react-lite';

import Reminders from './reminders.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import { AnimalCard } from './animal-card.tsx';
import { useEffect, useMemo, useState } from 'react';
import AuthStore from '@stores/AuthStore.ts';
import { AnimalSummary } from '@interfaces/animal-summary.ts';
import { useAlert } from '@context/alert-context.tsx';
import { usersApi } from '@api/users.service.ts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select.tsx';

const Dashboard = () => {
    const { t } = useTranslation();
    const { user } = AuthStore;
    const [selectedCatFilter, setSelectedCatFilter] = useState<string>('all');
    const [animals, setAnimals] = useState<AnimalSummary[]>([]);
    const { showAlert } = useAlert();

    const [reminders, setReminders] = useState<AnimalReminders>();

    async function completeTask(reminderId: number) {
        if (!reminders) {
            return;
        }

        await animalsApi.completeReminder(reminderId);

        let found: AnimalReminder | undefined;

        const updatedGroups = {
            today: reminders.today.filter((t: AnimalReminder) => {
                if (t.id === reminderId) {
                    found = t;
                    return false;
                }
                return true;
            }),
            soon: reminders.soon.filter((t: AnimalReminder) => {
                if (t.id === reminderId) {
                    found = t;
                    return false;
                }
                return true;
            }),
            later: reminders.later.filter((t: AnimalReminder) => {
                if (t.id === reminderId) {
                    found = t;
                    return false;
                }
                return true;
            }),
            completed: reminders.completed,
        };

        if (found) {
            updatedGroups.completed = [
                ...reminders.completed,
                {
                    ...found,
                    completed_date: new Date().toISOString(),
                },
            ];
        }

        setReminders(updatedGroups);
    }

    useEffect(() => {
        if (!user) {
            return;
        }

        const getAnimals = async () => {
            try {
                const animalSummaries = await usersApi.getUserAnimals(user.id);
                setAnimals(animalSummaries);
            } catch (e) {
                console.error('Unexpected error in fetchAnimals:', e);
                showAlert('Error', 'Tekkis probleem kasside laadimisega');
            }
        };

        getAnimals();
    }, [user, showAlert]);

    useEffect(() => {
        if (!user) {
            return;
        }

        const getReminders = async () => {
            try {
                setReminders(await usersApi.getUserReminders(user.id));
            } catch (e) {
                console.error(e);
            }
        };

        getReminders();
    }, [user]);

    const filteredReminders = useMemo<AnimalReminders | undefined>(() => {
        if (!reminders || selectedCatFilter === 'all') {
            return reminders;
        }

        const animalId = Number(selectedCatFilter);
        const byAnimal = (reminder: AnimalReminder) => reminder.animal_id === animalId;

        return {
            today: reminders.today.filter(byAnimal),
            soon: reminders.soon.filter(byAnimal),
            later: reminders.later.filter(byAnimal),
            completed: reminders.completed.filter(byAnimal),
        };
    }, [reminders, selectedCatFilter]);

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Welcome message */}
            <div className="py-4">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                    {t('dashboard.title')}
                </h1>
            </div>


            {/* My foster cats */}
            <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    {t('dashboard.myCats')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                    {animals && animals.map((cat) => (
                        <AnimalCard key={cat.id} animalSummary={cat} />
                    ))}
                </div>
            </section>

            {/* Next reminders */}
            <section>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {t('dashboard.nextReminders')}
                    </h2>

                    {/* Filters */}
                    <div className="flex flex-wrap items-center gap-2">
                        <Select value={selectedCatFilter} onValueChange={setSelectedCatFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    {t('dashboard.allCats')}
                                </SelectItem>
                                {animals && animals.map((cat) => (
                                    <SelectItem key={cat.id} value={String(cat.id)}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {filteredReminders && <Reminders completeTask={completeTask} reminders={filteredReminders} />}
            </section>
        </div>
    );
};

export default observer(Dashboard);
