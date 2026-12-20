import { Button } from '@components/ui/button.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import { Save } from 'lucide-react';
import React from 'react';

/** Sticky "save and update" bar at the bottom of a cat profile. */
const SaveBar: React.FC<{ disabled: boolean; onSave: () => void }> = ({ disabled, onSave }) => {
    const { t } = useTranslation();

    return (
        <div className="sticky bottom-20 lg:bottom-6 z-10">
            <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-4">
                <Button onClick={onSave} disabled={disabled} className="w-full bg-emerald-600 hover:bg-emerald-700" size="lg">
                    <Save className="w-4 h-4 mr-2" />
                    {t('saveAndUpdate')}
                </Button>
            </div>
        </div>
    );
};

export default SaveBar;
