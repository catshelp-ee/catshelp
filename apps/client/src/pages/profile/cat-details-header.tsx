import { StatusBadge } from '@components/StatusBadge.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { getCategoryKey } from '@utils/profile-utils.ts';
import React from 'react';

import { careStatusOptions } from './care-status.ts';

const careStatusStyle: Record<string, string> = {
    HOIUKODUS: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    KLIINIKUS: 'bg-red-50 text-red-700 border-red-200',
    PROOVIKODUS: 'bg-blue-50 text-blue-700 border-blue-200',
    PÄRISKODUS: 'bg-purple-50 text-purple-700 border-purple-200',
    RAVI_POOLELI: 'bg-amber-50 text-amber-800 border-amber-200',
};

const CatDetailsHeader: React.FC<{ selectedCat: AdminProfile }> = ({ selectedCat }) => {
    const { t } = useTranslation();
    const profileImage = selectedCat.images ? selectedCat.images.find((img) => img.type === 'profile') : null;
    const categoryKey = getCategoryKey(selectedCat.birthDate);

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex gap-4">
                    {/* Profile image */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gradient-to-br from-teal-50 to-emerald-100 flex items-center justify-center shrink-0">
                        {profileImage ? (
                            <img src={profileImage.data} alt={selectedCat.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-4xl">🐱</span>
                        )}
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-semibold text-gray-900 mb-2">{selectedCat.name}</h1>
                        <p className="text-sm text-gray-600 mb-3">
                            {t('catDetails.rescueId')}: {selectedCat.rankNr}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                            {selectedCat.status && <StatusBadge status={selectedCat.status} />}
                            {categoryKey && (
                                <span className="text-sm px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
                                    {t('catDetails.category')}: {t(categoryKey)}
                                </span>
                            )}
                            {selectedCat.careStatus && (
                                <span
                                    className={`text-sm px-2.5 py-1 rounded-full border ${careStatusStyle[selectedCat.careStatus] ?? 'bg-gray-50 text-gray-700 border-gray-200'}`}
                                >
                                    {careStatusOptions.includes(selectedCat.careStatus)
                                        ? t(`catDetails.careStatusOptions.${selectedCat.careStatus}`)
                                        : selectedCat.careStatus}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CatDetailsHeader;
