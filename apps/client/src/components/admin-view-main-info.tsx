import styled from '@emotion/styled';
import type { Profile } from '@interfaces/profile.ts';
import MuiCheckbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import MuiSelect from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useContext, useEffect, useRef, useState } from 'react';

import { Textarea } from '@components/ui/textarea.tsx';
import { Animal } from '@interfaces/animal.ts';
import { AnimalRescue } from '@interfaces/animal-rescue.ts';
import { updateAnimalCallback, updateRescueCallback } from '@utils/callback-utils.ts';
import { useParams } from 'react-router-dom';
import { AnimalContext } from '@pages/admin/admin-cat-profile.tsx';


export default function AdminViewMainInfo() {
    const animalContext = useContext(AnimalContext);

    if (!animalContext) {
        return;
    }

    const [currentFosterHome, setCurrentFosterHome] = useState(null);
    const [fosterHomes, setFosterHomes] = useState([]);

    const { id } = useParams<{ id: string }>();
    const animalId = Number(id);

    const animal = useRef<Partial<Animal>>({ id: animalId, ...animalContext.mainInfo }).current;
    const animalRescue = useRef<Partial<AnimalRescue>>({ animalId }).current;

    useEffect(() => {
        async function getFosterHomes() {
            const { data: fosterHomes } = await axios.get('/api/fosterhomes');

            setFosterHomes(fosterHomes);
        }

        getFosterHomes();
    }, []);

    useEffect(() => {
        const onSave = (e: Event) => {
            (e as CustomEvent).detail.mainInfo.animal = animal;
            (e as CustomEvent).detail.mainInfo.rescue = animalRescue;
        }
        window.addEventListener("animal:save:main", onSave);
        return () => window.removeEventListener("animal:save:main", onSave);
    }, []);

    function getCategory() {
        if (!animalContext.mainInfo.birthDate) {
            return '-';
        }

        const birth = new Date(animalContext.mainInfo.birthDate);
        const now = new Date();
        const ageInMonths = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());

        if (ageInMonths < 12) return 'Alla 1-aastased';
        return 'Üle 1-aastased';
    }

    const StyledTextField = styled(TextField)({
        width: '100%',
        padding: 0,
        '& .MuiOutlinedInput-root': {
            fontSize: '14px',
            backgroundColor: '#f3f3f5',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#9ca3af' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#059669',
                borderWidth: '2px',
            },
            '&.Mui-disabled': { backgroundColor: '#f3f3f5', opacity: 0.6 },
            '&.Mui-disabled .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
        },
        '& .MuiOutlinedInput-input': {
            padding: '8.5px 32px 8.5px 14px',
        },
    });

    const StyledSelect = styled(MuiSelect)({
        borderRadius: '6px',
        fontSize: '14px',
        backgroundColor: '#f3f3f5',
        '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#9ca3af' },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#059669',
            borderWidth: '2px',
        },
        '& .MuiSelect-select': {
            padding: '8.5px 32px 8.5px 14px',
        },
    }) as typeof MuiSelect;

    return (
        <>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Põhiandmed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                {/* Row 1: Identification */}
                <div>
                    <div className="text-gray-500 mb-1">Kassi nimi</div>
                    <StyledTextField defaultValue={animal.name} onChange={(e) => animal.name = e.target.value} />
                </div>
                <div>
                    <div className="text-gray-500 mb-1">Reg. number</div>
                    {/** ajutine retardism */}
                    <StyledTextField defaultValue={animal.rankNr} onChange={(e) => animal.rankNr = e.target.value} />
                </div>
                <div>
                    <div className="text-gray-500 mb-1">Kategooria</div>
                    <StyledTextField value={getCategory()} disabled className="bg-gray-50" />
                </div>

                {/* Row 2: Location & Foster (kontrollida useri nime) */}
                <div>
                    <div className="text-gray-500 mb-1">Asukoha tüüp</div>
                    <FormControl fullWidth size="small">
                        <StyledSelect defaultValue={animal.location} onChange={(e) => animal.location = e.target.value}>
                            <MenuItem value="Hoiukodu">Hoiukodu</MenuItem>
                            <MenuItem value="Kassituba">Kassituba</MenuItem>
                            <MenuItem value="Õues">Õues</MenuItem>
                        </StyledSelect>
                    </FormControl>
                </div>

                <div>
                    <div className="text-gray-500 mb-1">Asukoht</div>
                    <StyledTextField defaultValue={animal.location} onChange={(e) => animal.location = e.target.value} />
                </div>

                {fosterHomes && (
                    <div>
                        <div className="text-gray-500 mb-1">Hoiukodu nimi</div>
                        <FormControl fullWidth size="small">
                            <StyledSelect value={currentFosterHome} onChange={(e) => setCurrentFosterHome(e.target.value)}>
                                {fosterHomes.map((fh) => (
                                    <MenuItem key={fh.id} value={fh.id}>
                                        {fh.name}
                                    </MenuItem>
                                ))}
                            </StyledSelect>
                        </FormControl>
                    </div>
                )}

                {/*row 2.5*/}

                <div>
                    <div className="text-gray-500 mb-1">Staatus</div>
                    <FormControl fullWidth size="small">
                        <StyledSelect defaultValue={animal.status} onChange={(e) => animal.status = e.target.value}>
                            <MenuItem value="HOIUKODUS">Hoiukodus</MenuItem>
                            <MenuItem value="KLIINIKUS">Kliinikus</MenuItem>
                            <MenuItem value="PROOVIKODUS">Proovikodus</MenuItem>
                            <MenuItem value="RAVI_POOLELI">Ravi pooleli</MenuItem>
                        </StyledSelect>
                    </FormControl>
                </div>

                {/* Row 3: Basic info */}
                <div>
                    <div className="text-gray-500 mb-1">Sünniaeg</div>
                    <StyledTextField
                        type="date"
                        defaultValue={animal.birthday ?? '-'}
                        onChange={(e) => animal.birthday = new Date(e.target.value)}
                    />
                </div>
                <div>
                    <div className="text-gray-500 mb-1">Sugu</div>
                    <FormControl fullWidth size="small">
                        <StyledSelect defaultValue={animal.gender} onChange={(e) => animal.gender = e.target.value}>
                            <MenuItem value="ISANE">Isane</MenuItem>
                            <MenuItem value="EMANE">Emane</MenuItem>
                            <MenuItem value="TEADMATA">Teadmata</MenuItem>
                        </StyledSelect>
                    </FormControl>
                </div>
                <div>
                    <div className="text-gray-500 mb-1">Kassi värv</div>
                    <StyledTextField defaultValue={animal.coatColor} onChange={(e) => animal.coatColor = e.target.value} />
                </div>

                {/* Row 4: Fur, chip */}
                <div>
                    <div className="text-gray-500 mb-1">Karva pikkus</div>
                    <FormControl fullWidth size="small">
                        <StyledSelect defaultValue={animal.coatLength} onChange={(e) => animal.coatLength = e.target.value} >
                            <MenuItem value="LÜHIKARVALINE">Lühike</MenuItem>
                            <MenuItem value="POOLPIKK_KARV">Keskmine</MenuItem>
                            <MenuItem value="PIKAKARVALINE">Pikk</MenuItem>
                        </StyledSelect>
                    </FormControl>
                </div>

                <div>
                    <div className="text-gray-500 mb-1">Kiip</div>
                    {/** ammusest ajast on muutmata microchip chipNumber vastu nii et see retarded vark on ajutiselt nii */}
                    <StyledTextField
                        defaultValue={animal.microchip || ''} onChange={(e) => animal.microchip = e.target.value}
                        placeholder="Kiibinumber"
                    />
                </div>

                <div>
                    <div className="text-gray-500 mb-1">Kiip LLR-is MTÜ nimel</div>
                    <FormControl fullWidth size="small">
                        <StyledSelect
                            defaultValue={animal.chipRegisteredWithUs ? 'JAH' : 'EI'} onChange={(e) => animal.chipRegisteredWithUs = e.target.value === 'JAH'}
                        >
                            <MenuItem value="JAH">Jah</MenuItem>
                            <MenuItem value="EI">Ei</MenuItem>
                        </StyledSelect>
                    </FormControl>
                </div>

                {/* Row 5: Image link + notes */}
                <div className="sm:col-span-2 lg:col-span-3">
                    <div className="text-gray-500 mb-1">Täiendavad märkmed</div>
                    <Textarea
                        defaultValue={animal.additionalNotes || ''} onChange={(e) => animal.additionalNotes = e.target.value}
                        rows={2}
                        placeholder="Täiendavad märkmed kassi kohta"
                        className="resize-y"
                    />
                </div>
            </div >
        </>
    );
}
