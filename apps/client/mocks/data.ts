/**
 * Fixture data for the mock API (see ./mock-api-plugin.ts).
 * Shapes mirror the client interfaces in src/interfaces.
 */
import type { AnimalSummary } from '../src/interfaces/animal-summary.ts';
import type { AnimalReminder, AnimalReminders } from '../src/interfaces/animal-reminder.ts';
import type { PersonalityInfoDto, Profile } from '../src/interfaces/profile.ts';
import type { User } from '../src/interfaces/user.ts';

const DAY = 24 * 60 * 60 * 1000;
const daysFromNow = (days: number) => new Date(Date.now() + days * DAY).toISOString();
const dateOnly = (days: number) => daysFromNow(days).slice(0, 10);

/** Simple coloured cat placeholder so images render without network access. */
export const catImage = (color: string, label: string) =>
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">` +
        `<rect width="400" height="400" fill="${color}"/>` +
        `<text x="200" y="230" font-size="160" text-anchor="middle">🐱</text>` +
        `<text x="200" y="340" font-size="36" text-anchor="middle" fill="#fff" font-family="sans-serif">${label}</text>` +
        `</svg>`,
    );

export const users: User[] = [
    {
        id: 1,
        fullName: 'Mari Admin',
        role: 'ADMIN',
        email: 'admin@example.com',
        identityCode: '49001010000',
        citizenship: 'EE',
        createdAt: new Date('2024-01-15T10:00:00Z'),
    },
    {
        id: 2,
        fullName: 'Jaan Hoiukodu',
        role: 'FOSTER',
        email: 'foster@example.com',
        identityCode: '38502020000',
        citizenship: 'EE',
        createdAt: new Date('2024-06-01T10:00:00Z'),
    },
];

type SeedCat = {
    id: number;
    name: string;
    color: string;
    gender: AnimalSummary['gender'];
    birthDate: string;
    location: string;
    fosterUserId: number;
    status: string;
    sterilised: boolean;
    medicalOngoing: boolean;
    published: boolean;
};

const seed: SeedCat[] = [
    { id: 1, name: 'Miisu', color: '#e07a5f', gender: 'Female', birthDate: '2023-04-10', location: 'Tallinn', fosterUserId: 2, status: 'looking-for-home', sterilised: true, medicalOngoing: false, published: true },
    { id: 2, name: 'Nurr', color: '#3d405b', gender: 'Male', birthDate: dateOnly(-90), location: 'Tartu', fosterUserId: 2, status: 'not-listed', sterilised: false, medicalOngoing: true, published: false },
    { id: 3, name: 'Tom', color: '#81b29a', gender: 'Male', birthDate: '2020-08-01', location: 'Tallinn', fosterUserId: 1, status: 'reserved', sterilised: true, medicalOngoing: false, published: true },
    { id: 4, name: 'Liisu', color: '#f2cc8f', gender: 'Female', birthDate: dateOnly(-150), location: 'Pärnu', fosterUserId: 1, status: 'looking-for-home', sterilised: false, medicalOngoing: false, published: false },
    { id: 5, name: 'Tundmatu', color: '#6d6875', gender: 'Unknown', birthDate: '2022-02-02', location: 'Narva', fosterUserId: 2, status: 'not-listed', sterilised: false, medicalOngoing: true, published: false },
];

const emptyPersonality = (): PersonalityInfoDto => ({
    bold: false, shy: false, active: false, veryActive: false, calm: false, friendly: false, grumpy: false,
    vocal: false, dislikesTouching: false, sociable: false, aloof: false, goodAppetite: false, curious: false,
    playful: false, stressed: false, sensitive: false, peaceful: false, selfish: false, hisses: false,
    beingOnLap: false, sleepsCuddling: false, likesPetting: false, likesAttention: false,
    likesPlayingWithPeople: false, likesPlayingAlone: false, usesLitterbox: false, usesScratchingpost: false,
    selectiveWithFood: false, adaptable: false, scratchesFurniture: false, trusting: false,
    description: '', attitudeTowardsCats: '', attitudeTowardsDogs: '', attitudeTowardsChildren: '',
    suitabilityForIndoorOrOutdoor: '',
});

let nextReminderId = 1;
/** Mirrors the reminder types in apps/server/app/DTOs/ReminderDTO.php. */
const REMINDER_TYPES = {
    VAC: {
        message: 'Broneeri veterinaari juures vaktsineerimise aeg',
        action_label: 'Broneeri aeg',
        action_redirect: 'https://www.petcity.ee',
    },
    'RABIES-VAC': {
        message: 'Broneeri veterinaari juures marutaudi vaktsineerimise aeg',
        action_label: 'Broneeri aeg',
        action_redirect: 'https://www.petcity.ee',
    },
    DEWORM: {
        message: 'Anna 2 nädalat enne vaktsineerimist ussirohi',
        action_label: 'Juhend',
        action_redirect: 'https://google.com',
    },
} as const;

const reminder = (type: keyof typeof REMINDER_TYPES, animalName: string, dueInDays: number, completed = false): AnimalReminder => ({
    id: nextReminderId++,
    ...REMINDER_TYPES[type],
    // The backend sets assignee to the animal's name.
    assignee: animalName,
    due_date: daysFromNow(dueInDays),
    completed_date: completed ? daysFromNow(-3) : (null as unknown as string),
});

export type MockDb = {
    currentUserId: number | null;
    /** User that logging in (Google / magic link) signs in as. */
    loginUserId: number;
    cats: Map<number, { seed: SeedCat; profile: Profile; reminders: AnimalReminder[] }>;
    nextAnimalId: number;
    nextImageId: number;
};

export const createDb = (currentUserId: number): MockDb => {
    const cats: MockDb['cats'] = new Map();
    for (const cat of seed) {
        const profile: Profile = {
            animalId: cat.id,
            listingTitle: `${cat.name} otsib kodu`,
            listingDescription: `${cat.name} on armas kass, kes otsib uut kodu.`,
            images: [
                { id: cat.id * 10 + 1, data: catImage(cat.color, cat.name), type: 'image/svg+xml' },
                { id: cat.id * 10 + 2, data: catImage('#999', cat.name), type: 'image/svg+xml' },
            ],
            mainInfo: {
                name: cat.name,
                rankNr: `CH-${String(cat.id).padStart(4, '0')}`,
                birthDate: new Date(cat.birthDate),
                rescueDate: new Date(daysFromNow(-60)),
                // Profile DTO returns raw DB values (uppercase Estonian), unlike the summary DTO.
                gender: { Male: 'ISANE', Female: 'EMANE', Unknown: '' }[cat.gender],
                coatColor: 'TRIIBIK',
                coatLength: 'LÜHIKARVALINE',
                findLocation: cat.location,
                microchip: `9900000000${cat.id}`,
                fosterStayDuration: '2 kuud',
                chronicConditions: cat.medicalOngoing ? 'Silmapõletik' : '',
                description: '',
                rescueStory: 'Leiti tänavalt.',
                status: cat.status,
                chipRegisteredWithUs: true,
                specialRequirementsForNewFamily: '',
                additionalNotes: '',
                spayedOrNeutered: cat.sterilised ? 'JAH' : 'EI',
                locationType: 'HOIUKODU',
                town: cat.location,
                fosterHomeName: users.find((u) => u.id === cat.fosterUserId)?.fullName ?? '',
                careStatus: cat.medicalOngoing ? 'RAVI_POOLELI' : 'HOIUKODUS',
                imageLink: '',
                catRoomArrivalDate: null,
                adoptionDate: null,
                findLocationDetails: '',
                lastOnFacebook: dateOnly(-14),
                lastOnWebsite: null,
                otherNotes: '',
                complexVaccineName: 'Feligen CRP',
                complexVaccineDate: dateOnly(-300),
                nextComplexVaccineDate: dateOnly(65),
                rabiesVaccineName: '',
                rabiesVaccineDate: null,
                nextRabiesVaccineDate: null,
                dewormingName: 'Milbemax',
                lastDewormingDate: dateOnly(-80),
            },
            personalityInfo: { ...emptyPersonality(), friendly: true, curious: true, playful: cat.id % 2 === 0 },
        };

        // One per bucket: overdue/today, soon, later, and a recently completed one
        // (the backend keeps completed reminders visible for 2 weeks).
        const reminders: AnimalReminder[] = [
            reminder('DEWORM', cat.name, -2),
            reminder('VAC', cat.name, 0),
            reminder('RABIES-VAC', cat.name, 5),
            reminder('VAC', cat.name, 60),
            reminder('DEWORM', cat.name, -10, true),
        ];

        cats.set(cat.id, { seed: cat, profile, reminders });
    }

    return { currentUserId, loginUserId: currentUserId, cats, nextAnimalId: seed.length + 1, nextImageId: 1000 };
};

export const toSummary = (db: MockDb, id: number): AnimalSummary => {
    const { seed: cat, profile, reminders } = db.cats.get(id)!;
    const now = Date.now();
    const open = reminders.filter((t) => !t.completed_date);
    const foster = users.find((u) => u.id === cat.fosterUserId);
    return {
        id,
        name: profile.mainInfo.name,
        profilePicture: profile.images[0]?.data ?? '',
        status: profile.mainInfo.status,
        rescueNumber: profile.mainInfo.rankNr,
        birthDate: cat.birthDate,
        fosterHome: foster?.fullName ?? '',
        // The real summary uses the foster home's location, not the profile's find location.
        location: cat.location,
        gender: cat.gender,
        sterilised: cat.sterilised,
        medicalOngoing: cat.medicalOngoing,
        overdueCount: open.filter((t) => new Date(t.due_date).getTime() < now - DAY).length,
        dueSoonCount: open.filter((t) => {
            const due = new Date(t.due_date).getTime();
            return due >= now - DAY && due <= now + 7 * DAY;
        }).length,
        complexVaccineDate: dateOnly(0),
        published: cat.published,
    };
};

export const groupReminders = (reminders: AnimalReminder[]): AnimalReminders => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = startOfToday.getTime() + DAY;
    const result: AnimalReminders = { today: [], soon: [], later: [], completed: [] };
    for (const t of reminders) {
        const due = new Date(t.due_date).getTime();
        if (t.completed_date) result.completed.push(t);
        else if (due < endOfToday) result.today.push(t);
        else if (due < endOfToday + 7 * DAY) result.soon.push(t);
        else result.later.push(t);
    }
    return result;
};
