import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { readFileAsDataURL, resizeImage } from '@utils/image-utils.ts';
import { Star, Trash2, Upload } from 'lucide-react';
import React, { useState } from 'react';

const CatImages: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    const [isDragging, setIsDragging] = useState(false);

    const handleFiles = async (files: File[]) => {
        const imageFiles = files.filter((f) => f.type.startsWith('image/'));
        if (imageFiles.length === 0) {
            return;
        }
        const newImages = await Promise.all(
            imageFiles.map(async (file) => {
                const resizedImage = await resizeImage(file);
                const data = await readFileAsDataURL(resizedImage);

                return {
                    id: 0,
                    data: data,
                    type: 'image',
                };
            }),
        );
        const updatedCatInfo = { ...selectedCat, images: selectedCat.images.concat(newImages) };
        setSelectedCat(updatedCatInfo);
    };

    const handleSetProfile = (index: number) => {
        // New objects (no in-place mutation) so the saved snapshot stays intact for dirty checking.
        const updatedImages = selectedCat.images.map((img, i) => {
            const type = i === index ? 'profile' : 'image';
            return img.type === type ? img : { ...img, type };
        });
        const updatedCatInfo = { ...selectedCat, images: updatedImages };
        setSelectedCat(updatedCatInfo);
    };

    const handleRemove = (index: number) => {
        const newImages = selectedCat.images.filter((_, i) => i !== index);
        const updatedCatInfo = { ...selectedCat, images: newImages };
        setSelectedCat(updatedCatInfo);
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('photoGallery.title')}</h2>

            {/* Photo gallery grid */}
            {selectedCat.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
                    {selectedCat.images.map((image, index) => {
                        const isProfilePic = image.type === 'profile';
                        return (
                            <div key={`${selectedCat.animalId}-${index}`} className="relative group">
                                <div
                                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                                        isProfilePic ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <img src={image.data} alt={`${selectedCat.name} foto ${index + 1}`} className="w-full h-full object-cover" />
                                </div>

                                {/* Profile pic badge */}
                                {isProfilePic && (
                                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-emerald-600 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                                        <Star className="w-3 h-3 fill-current" />
                                        <span>{t('photoGallery.profilePic')}</span>
                                    </div>
                                )}

                                {/* Hover actions */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors rounded-lg flex items-end justify-center opacity-0 group-hover:opacity-100 pb-3 gap-2">
                                    {!isProfilePic && (
                                        <button
                                            onClick={() => handleSetProfile(index)}
                                            className="flex items-center gap-1 bg-white text-gray-800 text-xs px-2.5 py-1.5 rounded-lg shadow-sm hover:bg-emerald-50 transition-colors"
                                            title={t('photoGallery.setAsProfile')}
                                        >
                                            <Star className="w-3 h-3" />
                                            {t('photoGallery.setAsProfile')}
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleRemove(index)}
                                        className="flex items-center gap-1 bg-white text-red-600 text-xs px-2.5 py-1.5 rounded-lg shadow-sm hover:bg-red-50 transition-colors"
                                        title={t('photoGallery.delete')}
                                    >
                                        <Trash2 className="w-3 h-3" />
                                        {t('photoGallery.delete')}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Upload area */}
            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFiles(Array.from(e.dataTransfer.files));
                }}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                    isDragging ? 'border-emerald-400 bg-emerald-50' : 'border-gray-300 hover:border-gray-400'
                }`}
            >
                <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                <div className="text-sm text-gray-600 mb-1">
                    {t('photoGallery.dragDrop')}{' '}
                    <label className="text-emerald-600 hover:text-emerald-700 cursor-pointer font-medium">
                        {t('photoGallery.browse')}
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                if (e.target.files) {
                                    handleFiles(Array.from(e.target.files));
                                }
                                e.target.value = '';
                            }}
                        />
                    </label>
                </div>
                <p className="text-xs text-gray-500">{t('photoGallery.maxFiles', 10)}</p>
            </div>
        </div>
    );
};

export default CatImages;
