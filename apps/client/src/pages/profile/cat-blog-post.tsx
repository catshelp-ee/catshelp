import { EmojiPicker } from '@components/EmojiPicker.tsx';
import { Input } from '@components/ui/input.tsx';
import { Label } from '@components/ui/label.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import React, { useRef } from 'react';

const CatBlogPost: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    const descriptionRef = useRef<HTMLTextAreaElement>(null);
    const setValue = <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => {
        setSelectedCat({ ...selectedCat, [key]: value });
    };

    // Insert emoji at cursor position
    const insertEmoji = (emoji: string) => {
        const textarea = descriptionRef.current;
        if (!textarea) {
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = selectedCat.listingDescription || '';
        const newText = text.substring(0, start) + emoji + text.substring(end);

        setValue('listingDescription', newText);

        // Set cursor position after emoji
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + emoji.length, start + emoji.length);
        }, 0);
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('catDetails.listingInfo')}</h2>
            <div className="space-y-4">
                <div>
                    <Label htmlFor="title">{t('catDetails.listingTitle')}</Label>
                    <Input
                        id="title"
                        value={selectedCat.listingTitle || ''}
                        onChange={(e) => setValue('listingTitle', e.target.value)}
                        placeholder={t('catDetails.listingTitlePlaceholder')}
                    />
                </div>
                <div>
                    <Label htmlFor="listingDescription">{t('catDetails.listingDescription')}</Label>
                    <Textarea
                        id="listingDescription"
                        ref={descriptionRef}
                        value={selectedCat.listingDescription || ''}
                        onChange={(e) => {
                            setValue('listingDescription', e.target.value);
                        }}
                        rows={6}
                        placeholder={t('catDetails.listingDescriptionPlaceholder')}
                        className="resize-y min-h-[200px]"
                    />
                    <div className="mt-2">
                        <EmojiPicker onSelect={insertEmoji} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CatBlogPost;
