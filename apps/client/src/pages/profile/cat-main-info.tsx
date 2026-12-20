import type { AdminProfile } from '@interfaces/admin-profile.ts';
import React from 'react';

import CatBaseInfo from './cat-base-info.tsx';
import CatDatesInfo from './cat-dates-info.tsx';
import CatHealthInfo from './cat-health-info.tsx';
import type { CatSectionProps } from './form-fields.tsx';

/** The "Põhiandmed" card: base info, dates & location, and health info sections. */
const CatMainInfo: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const setValue: CatSectionProps['setValue'] = (key, value) => {
        setSelectedCat({ ...selectedCat, [key]: value });
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <CatBaseInfo selectedCat={selectedCat} setValue={setValue} />
            <hr className="my-6 border-gray-200" />
            <CatDatesInfo selectedCat={selectedCat} setValue={setValue} />
            <hr className="my-6 border-gray-200" />
            <CatHealthInfo selectedCat={selectedCat} setValue={setValue} />
        </div>
    );
};

export default CatMainInfo;
