import { Checkbox } from '@components/ui/checkbox.tsx';
import { Label } from '@components/ui/label.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { MainInfoDto, PersonalityInfoDto, Profile } from '@interfaces/profile.ts';
import React from 'react';

const personalityOptions = [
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
] as const;

const likesOptions = ['beingOnLap', 'sleepsCuddling', 'likesPetting', 'likesAttention', 'likesPlayingWithPeople', 'likesPlayingAlone'] as const;

const habitsOptions = ['usesLitterbox', 'usesScratchingpost', 'selectiveWithFood', 'adaptable', 'scratchesFurniture', 'trusting'] as const;

const catCompatibilityOptions = ['LOVES_NEEDS_CAT', 'LIKES', 'NEUTRAL', 'SUSPICIOUS', 'DISLIKES', 'NOT_MET', 'MUST_BE_ONLY'];

const dogCompatibilityOptions = ['LOVES', 'GETS_ALONG', 'NEUTRAL', 'SUSPICIOUS', 'DISLIKES', 'NOT_MET'];

const kidCompatibilityOptions = ['GOOD', 'NEUTRAL', 'SUSPICIOUS', 'NOT_SUITABLE', 'NOT_MET'];

const indoorOutdoorOptions = ['INDOOR', 'OUTDOOR', 'BOTH'];

const CatPersonalityInfo: React.FC<{
    selectedCat: Profile;
    setSelectedCat: React.Dispatch<React.SetStateAction<Profile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    const { mainInfo, personalityInfo } = selectedCat;
    const setPersonality = <K extends keyof PersonalityInfoDto>(key: K, value: PersonalityInfoDto[K]) => {
        setSelectedCat({ ...selectedCat, personalityInfo: { ...personalityInfo, [key]: value } });
    };
    const setMainInfo = <K extends keyof MainInfoDto>(key: K, value: MainInfoDto[K]) => {
        setSelectedCat({ ...selectedCat, mainInfo: { ...mainInfo, [key]: value } });
    };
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
                                    checked={personalityInfo[key]}
                                    onCheckedChange={(value) => {
                                        setPersonality(key, value === true);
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
                                    checked={personalityInfo[key]}
                                    onCheckedChange={(value) => {
                                        setPersonality(key, value === true);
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
                                    checked={personalityInfo[key]}
                                    onCheckedChange={(value) => {
                                        setPersonality(key, value === true);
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
                        value={mainInfo.description || ''}
                        onChange={(e) => {
                            setMainInfo('description', e.target.value);
                        }}
                        rows={3}
                        placeholder={t('catDetails.dailyDescriptionPlaceholder')}
                        className="resize-y"
                    />
                </div>

                <div>
                    <Label htmlFor="attitudeTowardsCats">{t('catDetails.catCompatibilityOptions.title')}</Label>
                    <Select value={personalityInfo.attitudeTowardsCats || ''} onValueChange={(value) => setPersonality('attitudeTowardsCats', value)}>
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
                    <Select value={personalityInfo.attitudeTowardsDogs || ''} onValueChange={(value) => setPersonality('attitudeTowardsDogs', value)}>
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
                        value={personalityInfo.attitudeTowardsChildren || ''}
                        onValueChange={(value) => setPersonality('attitudeTowardsChildren', value)}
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
                        value={personalityInfo.suitabilityForIndoorOrOutdoor || ''}
                        onValueChange={(value) => setPersonality('suitabilityForIndoorOrOutdoor', value)}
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
                        value={mainInfo.specialRequirementsForNewFamily || ''}
                        onChange={(e) => {
                            setMainInfo('specialRequirementsForNewFamily', e.target.value);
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
