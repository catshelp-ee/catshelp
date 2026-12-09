import { useTranslation } from '@hooks/use-translation.tsx';
import type { AnimalReminders } from '@interfaces/animal-reminder.ts';

import Reminder from './reminder.tsx';

interface props {
    reminders: AnimalReminders;
    completeTask: (reminderId: number) => void;
}

function Reminders({ reminders, completeTask }: props) {
    const { t } = useTranslation();

    return (
        <div>
            <div className="space-y-6">
                {reminders.today.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="font-medium text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                            {t('today')}
                        </h3>
                        <div className="space-y-2">
                            {reminders.today.map((reminder) => (
                                <Reminder key={reminder.id} completeTask={completeTask} reminder={reminder} />
                            ))}
                        </div>
                    </div>
                )}

                {reminders.soon.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="font-medium text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                            {t('soon')}
                        </h3>
                        <div className="space-y-2">
                            {reminders.soon.map((reminder) => (
                                <Reminder key={reminder.id} completeTask={completeTask} reminder={reminder} />
                            ))}
                        </div>
                    </div>
                )}

                {reminders.later.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="font-medium text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                            {t('later')}
                        </h3>
                        <div className="space-y-2">
                            {reminders.later.map((reminder) => (
                                <Reminder key={reminder.id} completeTask={completeTask} reminder={reminder} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            {reminders.completed.length > 0 && (
                <section>
                    <h3 className="font-medium text-gray-700 flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        {t('done')}
                    </h3>
                    <div className="space-y-2">
                        {reminders.completed.map((reminder) => (
                            <Reminder key={reminder.id} completeTask={completeTask} reminder={reminder} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

export default Reminders;
