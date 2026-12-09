import type { Profile } from '@interfaces/profile.ts';
import React from 'react';

import CatBaseInfo from './cat-base-info.tsx';
import CatDatesInfo from './cat-dates-info.tsx';
import CatHealthInfo from './cat-health-info.tsx';
import type { CatSectionProps } from './form-fields.tsx';

/** The "Põhiandmed" card: base info, dates & location, and health info sections. */
const CatMainInfo: React.FC<{
    selectedCat: Profile;
    setSelectedCat: React.Dispatch<React.SetStateAction<Profile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const setValue: CatSectionProps['setValue'] = (key, value) => {
        setSelectedCat({ ...selectedCat, mainInfo: { ...selectedCat.mainInfo, [key]: value } });
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <CatBaseInfo mainInfo={selectedCat.mainInfo} setValue={setValue} />
            <hr className="my-6 border-gray-200" />
            <CatDatesInfo mainInfo={selectedCat.mainInfo} setValue={setValue} />
            <hr className="my-6 border-gray-200" />
            <CatHealthInfo mainInfo={selectedCat.mainInfo} setValue={setValue} />
        </div>
    );
};

export default CatMainInfo;
