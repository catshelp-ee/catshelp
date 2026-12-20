import { Checkbox } from '@components/ui/checkbox.tsx';
import { Label } from '@components/ui/label.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { PersonalityFlag, PersonalityOption } from '@interfaces/admin-profile.ts';
import React from 'react';

const personalityOptions: PersonalityFlag[] = [
    'bold',
    'shy',
    'active',
    'veryActive',
    'calm',
    'friendly',
    'grumpy',
    'vocal',
    'dislikesTouching',
    'sociable',
    'aloof',
    'goodAppetite',
    'curious',
    'playful',
    'stressed',
    'sensitive',
    'peaceful',
    'selfish',
    'hisses',
];

const likesOptions: PersonalityFlag[] = ['beingOnLap', 'sleepsCuddling', 'likesPetting', 'likesAttention', 'likesPlayingWithPeople', 'likesPlayingAlone'];

const habitsOptions: PersonalityFlag[] = ['usesLitterbox', 'usesScratchingpost', 'selectiveWithFood', 'adaptable', 'scratchesFurniture', 'trusting'];

const catCompatibilityOptions = ['LOVES_NEEDS_CAT', 'LIKES', 'NEUTRAL', 'SUSPICIOUS', 'DISLIKES', 'NOT_MET', 'MUST_BE_ONLY'];

const dogCompatibilityOptions = ['LOVES', 'GETS_ALONG', 'NEUTRAL', 'SUSPICIOUS', 'DISLIKES', 'NOT_MET'];

const kidCompatibilityOptions = ['GOOD', 'NEUTRAL', 'SUSPICIOUS', 'NOT_SUITABLE', 'NOT_MET'];

const indoorOutdoorOptions = ['INDOOR', 'OUTDOOR', 'BOTH'];

/** The fields this section edits; the page decides where each one is stored. */
export type PersonalityValues = Record<PersonalityFlag, boolean> &
    Record<PersonalityOption, string> & {
        description: string;
        specialRequirementsForNewFamily: string;
    };

const CatPersonalityInfo: React.FC<{
    personality: PersonalityValues;
    setValue: <K extends keyof PersonalityValues>(key: K, value: PersonalityValues[K]) => void;
}> = ({ personality, setValue }) => {
    const { t } = useTranslation();
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('catDetails.personalityAndCompatibility')}</h2>

            <div className="space-y-6">
                <div>
                    <Label className="block">{t('catDetails.personalityOptions.title')}</Label>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                        {personalityOptions.map((key) => (
                            <label key={key} className="flex items-center gap-2 p-2 rounded-sm hover:bg-gray-50 cursor-pointer">
                                <Checkbox
                                    checked={personality[key]}
                                    onCheckedChange={(value) => {
                                        setValue(key, value === true);
                                    }}
                                />
                                <span className="text-sm">{t(`catDetails.personalityOptions.${key}`)}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <Label className="block">{t('catDetails.likesOptions.title')}</Label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {likesOptions.map((key) => (
                            <label key={key} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                                <Checkbox
                                    checked={personality[key]}
                                    onCheckedChange={(value) => {
                                        setValue(key, value === true);
                                    }}
                                />
                                <span className="text-sm">{t(`catDetails.likesOptions.${key}`)}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <Label className="block">{t('catDetails.habitsOptions.title')}</Label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {habitsOptions.map((key) => (
                            <label key={key} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                                <Checkbox
                                    checked={personality[key]}
                                    onCheckedChange={(value) => {
                                        setValue(key, value === true);
                                    }}
                                />
                                <span className="text-sm">{t(`catDetails.habitsOptions.${key}`)}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <Label htmlFor="dailyDescription">{t('catDetails.dailyDescription')}</Label>
                    <Textarea
                        id="dailyDescription"
                        value={personality.description || ''}
                        onChange={(e) => {
                            setValue('description', e.target.value);
                        }}
                        rows={3}
                        placeholder={t('catDetails.dailyDescriptionPlaceholder')}
                        className="resize-y"
                    />
                </div>

                <div>
                    <Label htmlFor="attitudeTowardsCats">{t('catDetails.catCompatibilityOptions.title')}</Label>
                    <Select value={personality.attitudeTowardsCats || ''} onValueChange={(value) => setValue('attitudeTowardsCats', value)}>
                        <SelectTrigger id="attitudeTowardsCats">
                            <SelectValue placeholder={t('selectOption')} />
                        </SelectTrigger>
                        <SelectContent>
                            {catCompatibilityOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                    {t(`catDetails.catCompatibilityOptions.${option}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="attitudeTowardsDogs">{t('catDetails.dogCompatibilityOptions.title')}</Label>
                    <Select value={personality.attitudeTowardsDogs || ''} onValueChange={(value) => setValue('attitudeTowardsDogs', value)}>
                        <SelectTrigger id="attitudeTowardsDogs">
                            <SelectValue placeholder={t('selectOption')} />
                        </SelectTrigger>
                        <SelectContent>
                            {dogCompatibilityOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                    {t(`catDetails.dogCompatibilityOptions.${option}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="attitudeTowardsChildren">{t('catDetails.kidCompatibilityOptions.title')}</Label>
                    <Select
                        value={personality.attitudeTowardsChildren || ''}
                        onValueChange={(value) => setValue('attitudeTowardsChildren', value)}
                    >
                        <SelectTrigger id="attitudeTowardsChildren">
                            <SelectValue placeholder={t('selectOption')} />
                        </SelectTrigger>
                        <SelectContent>
                            {kidCompatibilityOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                    {t(`catDetails.kidCompatibilityOptions.${option}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="suitabilityForIndoorOrOutdoor">{t('catDetails.indoorOutdoorOptions.title')}</Label>
                    <Select
                        value={personality.suitabilityForIndoorOrOutdoor || ''}
                        onValueChange={(value) => setValue('suitabilityForIndoorOrOutdoor', value)}
                    >
                        <SelectTrigger id="suitabilityForIndoorOrOutdoor">
                            <SelectValue placeholder={t('selectOption')} />
                        </SelectTrigger>
                        <SelectContent>
                            {indoorOutdoorOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                    {t(`catDetails.indoorOutdoorOptions.${option}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="specialRequirements">{t('catDetails.specialRequirements')}</Label>

                    <Textarea
                        id="specialRequirements"
                        value={personality.specialRequirementsForNewFamily || ''}
                        onChange={(e) => {
                            setValue('specialRequirementsForNewFamily', e.target.value);
                        }}
                        rows={3}
                        placeholder={t('catDetails.specialRequirementsPlaceholder')}
                        className="resize-y"
                    />
                </div>
            </div>
        </div>
    );
};

export default CatPersonalityInfo;
