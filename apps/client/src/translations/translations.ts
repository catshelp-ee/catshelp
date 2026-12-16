export const translations = {
    // Navigation
    nav: {
        title: {
            et: 'Cats Help Hoiukoduportaal',
            en: 'Cats Help Foster Home Portal',
            ru: 'Cats Help Портал передержки',
        },
        titleAdmin: {
            et: 'Loomade varjupaiga haldussüsteem',
            en: 'Animal Shelter Management System',
            ru: 'Система управления приютом для животных',
        },
        dashboard: { et: 'Töölaud', en: 'Dashboard', ru: 'Панель' },
        catProfile: { et: 'Kassi profiil', en: 'Cat Profile', ru: 'Профиль кота' },
        medical: {
            et: 'Tervis ja kliinikud',
            en: 'Medical & Clinics',
            ru: 'Здоровье и клиники',
        },
        logout: { et: 'Logi välja', en: 'Log out', ru: 'выходить' },
        role: {
            ADMIN: { et: 'Admin', en: 'Admin', ru: 'Админ' },
            FOSTER: { et: 'Hoiukodu', en: 'Fosterhome', ru: 'Передержка' },
        },
    },
    selectOption: { et: 'Vali variant', en: 'Select option', ru: 'Выбрать вариант' },

    // App mode
    mode: {
        foster: { et: 'Hoiukodu', en: 'Foster', ru: 'Передержка' },
        admin: { et: 'Admin', en: 'Admin', ru: 'Админ' },
    },

    // Top bar
    greeting: { et: 'Tere', en: 'Hi', ru: 'Здравствуйте' },

    // Dashboard
    dashboard: {
        title: {
            et: 'Tere tulemast! 🐱',
            en: 'Welcome! 🐱',
            ru: 'Добро пожаловать! 🐱',
        },
        allCats: { et: 'Kõik kassid', en: 'All cats', ru: 'Все кошки' },
        myCats: { et: 'Minu hoiukassid', en: 'My foster cats', ru: 'Мои кошки' },
        nextReminders: {
            et: 'Järgmised meeldetuletused',
            en: 'Next reminders',
            ru: 'Следующие напоминания',
        },
    },


    notifications: { et: 'Teavitused', en: 'Notifications', ru: 'Уведомления' },
    notificationInfo: {
        et: 'Meeldetuletused tulevad nii töölauale kui meilile.',
        en: 'Reminders appear on the dashboard and are also sent by email.',
        ru: 'Напоминания появляются на панели и отправляются на email.',
    },
    emailOn: { et: 'Meil sees', en: 'Email on', ru: 'Email включен' },

    // Reminder filters
    allCats: { et: 'Kõik kassid', en: 'All cats', ru: 'Все кошки' },
    importantOnly: {
        et: 'Ainult tähtsad',
        en: 'Important only',
        ru: 'Только важные',
    },
    today: { et: 'Täna', en: 'Today', ru: 'Сегодня' },
    soon: { et: 'Lähipäevil', en: 'Soon', ru: 'Скоро' },
    later: { et: 'Hiljem', en: 'Later', ru: 'Позже' },

    // Reminder actions
    viewGuide: {
        et: 'Vaata juhendit',
        en: 'View guide',
        ru: 'Смотреть инструкцию',
    },
    bookAppointment: {
        et: 'Broneeri aeg',
        en: 'Book appointment',
        ru: 'Записаться',
    },
    uploadPhoto: {
        et: 'Laadi pilt üles',
        en: 'Upload photo',
        ru: 'Загрузить фото',
    },
    fillForm: { et: 'Täida ankeet', en: 'Fill the form', ru: 'Заполнить' },
    addNotes: { et: 'Lisa märkmed', en: 'Add notes', ru: 'Добавить заметки' },
    markDone: { et: 'Märgi tehtuks', en: 'Mark done', ru: 'Отметить' },

    // Empty states
    noTasks: {
        et: 'Kõik korras - hetkel pole ühtegi ülesannet.',
        en: 'All good - no tasks right now.',
        ru: 'Все хорошо - сейчас задач нет.',
    },
    noVisits: {
        et: 'Pole veel ühtegi külastust',
        en: 'No visits yet',
        ru: 'Еще нет визитов',
    },

    // Cat card
    openProfile: { et: 'Ava profiil', en: 'Open profile', ru: 'Открыть профиль' },
    months: { et: 'kuud', en: 'months', ru: 'месяцев' },
    conj: { et: 'ja', en: 'and', ru: 'и' },
    years: { et: 'aastat', en: 'years', ru: 'лет' },
    MALE: { et: 'isane', en: 'male', ru: 'самец' },
    FEMALE: { et: 'emane', en: 'female', ru: 'самка' },
    // Gender values as stored from the sheet (UPPER_SNAKE)
    ISANE: { et: 'isane', en: 'male', ru: 'самец' },
    EMANE: { et: 'emane', en: 'female', ru: 'самка' },

    // Status badges
    lookingForHome: { et: 'Otsib kodu', en: 'Looking for home', ru: 'Ищет дом' },
    notListed: { et: 'Pole veebis', en: 'Not listed', ru: 'Не опубликован' },
    reserved: { et: 'Broneeritud', en: 'Reserved', ru: 'Забронирован' },

    // Buttons
    save: { et: 'Salvesta', en: 'Save', ru: 'Сохранить' },
    cancel: { et: 'Tühista', en: 'Cancel', ru: 'Отменить' },
    saveAndUpdate: {
        et: 'Salvesta ja uuenda veebis',
        en: 'Save and update website',
        ru: 'Сохранить и обновить сайт',
    },
    submit: { et: 'Saada', en: 'Submit', ru: 'Отправить' },
    sendForConfirmation: {
        et: 'Saada kinnituseks',
        en: 'Send for confirmation',
        ru: 'Отправить на подтверждение',
    },
    markAsReserved: {
        et: 'Märgi broneerituks',
        en: 'Mark as reserved',
        ru: 'Отметить как забронировано',
    },

    // Success messages
    updateSuccess: {
        et: 'Valmis! Muudatused kajastuvad veebilehel.',
        en: 'Done! Updates are reflected on the website.',
        ru: 'Готово! Изменения отображаются на сайте.',
    },
    appointmentSuccess: {
        et: 'Aitäh! Vabatahtlik kinnitab sinu visiidi. Pärast visiiti palun lisa samale lehele kokkuvõte ja soovitused.',
        en: 'Thank you! A volunteer will confirm your visit. After the visit, please add notes and recommendations on this page.',
        ru: 'Спасибо! Волонтер подтвердит визит. После визита добавьте заметки и рекомендации на этой странице.',
    },

    // Medical
    vaccination: { et: 'Vaktsineerimine', en: 'Vaccination', ru: 'Вакцинация' },
    vetVisits: {
        et: 'Veterinaarkülastused',
        en: 'Vet visits',
        ru: 'Посещения ветеринара',
    },
    lastVaccination: {
        et: 'Viimane vaktsineerimine',
        en: 'Last vaccination',
        ru: 'Последняя вакцинация',
    },
    nextVaccination: {
        et: 'Järgmine vaktsineerimine',
        en: 'Next vaccination',
        ru: 'Следующая вакцинация',
    },
    registerNextVisit: {
        et: 'Registreeri järgmine veterinaariaeg',
        en: 'Register next vet visit',
        ru: 'Зарегистрировать следующий визит',
    },
    addFirstVisit: {
        et: 'Lisa esimene külastus',
        en: 'Add first visit',
        ru: 'Добавить первый визит',
    },
    addVetVisit: {
        et: 'Lisa veterinaarkülastus',
        en: 'Add vet visit',
        ru: 'Добавить визит',
    },
    bookAndRegister: {
        et: 'Broneeri aeg ja registreeri siin',
        en: 'Book and register here',
        ru: 'Запишитесь и зарегистрируйте здесь',
    },

    // Modal fields
    clinicName: { et: 'Kliinik', en: 'Clinic name', ru: 'Название клиники' },
    visitDate: { et: 'Külastuse kuupäev', en: 'Visit date', ru: 'Дата визита' },
    visitTime: { et: 'Kellaaeg', en: 'Time', ru: 'Время' },
    reason: { et: 'Põhjus', en: 'Reason', ru: 'Причина' },
    selectCat: { et: 'Vali kass', en: 'Select cat', ru: 'Выберите кота' },

    // Misc
    you: { et: 'Sina ise', en: 'You', ru: 'Вы' },
    dueSoon: { et: 'Varsti tähtaeg', en: 'Due soon', ru: 'Скоро' },
    overdue: { et: 'Tähtaeg ületatud', en: 'Overdue', ru: 'Просрочено' },
    done: { et: 'Tehtud', en: 'Done', ru: 'Готово' },
    notDone: { et: 'Tegemata', en: 'Not done', ru: 'Не сделано' },
    needsInfo: { et: 'Vajab infot', en: 'Needs info', ru: 'Нужна информация' },

    catDetails: {
        baseInfo: {
            et: 'Põhiandmed',
            en: 'Base information',
            ru: 'Основная информация',
        },
        characteristics: {
            et: 'Iseloom ja sobivus',
            en: 'Personality & fit',
            ru: 'Характер и совместимость',
        },
        listingInfo: {
            et: 'Kuulutuse pealkiri ja tekst',
            en: 'Listing title and text',
            ru: 'Заголовок и описание',
        },
        listingTitlePlaceholder: { et: 'Kuulutuse pealkiri', en: 'Listing title', ru: 'Заголовок объявления' },
        listingDescriptionPlaceholder: { et: 'Kirjelda kassi iseloomu, harjumusi ja mida ta armastab. Ole sõbralik ja praktiline!', en: 'Describe the cat\'s personality, habits, and what they love. Be friendly and practical!', ru: 'Опишите характер кота, привычки и что он любит. Будьте дружелюбны и практичны!' },
        listingTitle: { et: 'Pealkiri', en: 'Title', ru: 'Заголовок' },
        listingDescription: { et: 'Kirjeldus', en: 'Description', ru: 'Описание' },

        photos: { et: 'Pildid', en: 'Photos', ru: 'Фотографии' },
        category: { et: 'Kategooria', en: 'Category', ru: 'Категория' },

        // Form fields
        rescueId: { et: 'Päästenumber', en: 'Rescue ID', ru: 'ID спасения' },
        location: { et: 'Asukoht', en: 'Location', ru: 'Местоположение' },
        birthDate: { et: 'Sünniaeg', en: 'Birth date', ru: 'Дата рождения' },
        rescueDate: { et: 'Päästmise kuupäev', en: 'Rescue date', ru: 'Дата спасения' },
        gender: { et: 'Sugu', en: 'Gender', ru: 'Пол' },
        color: { et: 'Värv', en: 'Color', ru: 'Цвет' },
        furLength: { et: 'Karva pikkus', en: 'Fur length', ru: 'Длина шерсти' },
        chipNumber: { et: 'Kiibinumber', en: 'Chip number', ru: 'Номер чипа' },
        notes: { et: 'Märkmed', en: 'Notes', ru: 'Заметки' },
        timeInCare: { et: 'Aeg hoolduses', en: 'Time in care', ru: 'Время в уходе' },
        timeInCarePlaceholder: { et: 'Nt 3 kuud, 1 aasta', en: 'E.g., 3 months, 1 year', ru: 'Например, 3 месяца, 1 год' },
        chronicIllness: { et: 'Krooniline haigus', en: 'Chronic illness', ru: 'Хроническое заболевание' },
        chronicIllnessPlaceholder: { et: 'Kui pole, jäta tühjaks', en: 'If none, leave blank', ru: 'Если нет, оставьте пустым' },
        notesPlaceholder: { et: 'Täiendavad märkmed', en: 'Additional notes', ru: 'Дополнительные заметки' },
        rescueStory: { et: 'Päästmise lugu', en: 'Rescue story', ru: 'История спасения' },
        rescueStoryPlaceholder: { et: 'Kirjelda, kuidas kass meie MTÜ hoole alla sattus', en: 'Describe how the cat came under our NGO\'s care', ru: 'Опишите, как кошка попала под опеку нашей НКО' },
        name: { et: 'Kassi nimi', en: 'Cat name', ru: 'Имя кошки' },
        rankNr: { et: 'Reg. number', en: 'Reg. number', ru: 'Рег. номер' },
        datesAndHistory: { et: 'Kuupäevad ja asukoht', en: 'Dates and location', ru: 'Даты и местоположение' },
        healthInfo: { et: 'Terviseandmed', en: 'Health information', ru: 'Данные о здоровье' },
        spayedOrNeutered: { et: 'Lõigatud (steriliseeritud)', en: 'Spayed / neutered', ru: 'Стерилизован(а)' },
        chipRegisteredWithUs: { et: 'Kiip LLR-is MTÜ nimel', en: 'Chip registered to the NGO', ru: 'Чип зарегистрирован на НКО' },
        under1Year: { et: 'Alla 1-aastased', en: 'Under 1 year', ru: 'Младше 1 года' },
        over1Year: { et: 'Üle 1-aastased', en: 'Over 1 year', ru: 'Старше 1 года' },
        yes: { et: 'Jah', en: 'Yes', ru: 'Да' },
        no: { et: 'Ei', en: 'No', ru: 'Нет' },
        yesNoOptions: {
            JAH: { et: 'Jah', en: 'Yes', ru: 'Да' },
            EI: { et: 'Ei', en: 'No', ru: 'Нет' },
        },
        saved: { et: 'Valmis! Muudatused salvestatud.', en: 'Done! Changes saved.', ru: 'Готово! Изменения сохранены.' },
        unsavedChanges: {
            et: 'Salvestamata muudatused lähevad kaotsi. Kas avada teine profiil?',
            en: 'Unsaved changes will be lost. Open another profile?',
            ru: 'Несохранённые изменения будут потеряны. Открыть другой профиль?',
        },
        genderOptions: {
            ISANE: { et: 'Isane', en: 'Male', ru: 'Самец' },
            EMANE: { et: 'Emane', en: 'Female', ru: 'Самка' },
        },
        furLengthOptions: {
            LÜHIKARVALINE: { et: 'Lühike', en: 'Short', ru: 'Короткая' },
            POOLPIKK_KARV: { et: 'Poolpikk', en: 'Medium', ru: 'Средняя' },
            PIKAKARVALINE: { et: 'Pikk', en: 'Long', ru: 'Длинная' },
        },
        locationType: { et: 'Asukoha tüüp', en: 'Location type', ru: 'Тип местоположения' },
        locationTypeOptions: {
            HOIUKODU: { et: 'Hoiukodu', en: 'Foster home', ru: 'Временный дом' },
            KASSITUBA: { et: 'Kassituba', en: 'Cat room', ru: 'Кошачья комната' },
            ÕUES: { et: 'Õues', en: 'Outdoors', ru: 'На улице' },
        },
        town: { et: 'Asukoht (linn/piirkond)', en: 'Location (town/region)', ru: 'Местоположение (город/регион)' },
        townPlaceholder: { et: 'Nt Klooga, Harjumaa', en: 'E.g. Klooga, Harjumaa', ru: 'Напр. Клоога, Харьюмаа' },
        fosterHomeName: { et: 'Hoiukodu nimi', en: 'Foster home', ru: 'Временный дом' },
        careStatus: { et: 'Bron / ravi', en: 'Reservation / treatment', ru: 'Бронь / лечение' },
        careStatusOptions: {
            HOIUKODUS: { et: 'Hoiukodus', en: 'In foster home', ru: 'Во временном доме' },
            KLIINIKUS: { et: 'Kliinikus', en: 'At the clinic', ru: 'В клинике' },
            PROOVIKODUS: { et: 'Proovikodus', en: 'In trial home', ru: 'В пробном доме' },
            PÄRISKODUS: { et: 'Päriskodus', en: 'Adopted', ru: 'В постоянном доме' },
            RAVI_POOLELI: { et: 'Ravi pooleli', en: 'Treatment ongoing', ru: 'Лечение продолжается' },
        },
        none: { et: '— Tühi —', en: '— None —', ru: '— Пусто —' },
        contractSigned: { et: 'Leping olemas', en: 'Contract signed', ru: 'Договор есть' },
        indoorCat: { et: 'Kodukal', en: 'Indoor cat', ru: 'Домашняя кошка' },
        imageLink: { et: 'Pilt (link)', en: 'Photo (link)', ru: 'Фото (ссылка)' },
        catRoomArrivalDate: { et: 'Kassituppa saabumise kuupäev', en: 'Cat room arrival date', ru: 'Дата прибытия в кошачью комнату' },
        adoptionDate: { et: 'Koju saamise kuupäev', en: 'Adoption date', ru: 'Дата усыновления' },
        findLocation: { et: 'Leidmiskoht', en: 'Place found', ru: 'Место находки' },
        findLocationPlaceholder: { et: 'Linn / piirkond', en: 'Town / region', ru: 'Город / регион' },
        findLocationDetails: { et: 'Leidmiskoha täpsustus', en: 'Place found details', ru: 'Уточнение места находки' },
        findLocationDetailsPlaceholder: { et: 'Täpsem kirjeldus', en: 'More detailed description', ru: 'Более подробное описание' },
        lastOnFacebook: { et: 'Viimati FB-s', en: 'Last on Facebook', ru: 'Последний раз в FB' },
        lastOnWebsite: { et: 'Viimati kodulehel', en: 'Last on website', ru: 'Последний раз на сайте' },
        complexVaccine: { et: 'Kompleksvaktsiin', en: 'Combination vaccine', ru: 'Комплексная вакцина' },
        complexVaccineDate: { et: 'Kompleksvaktsiini kuupäev', en: 'Combination vaccine date', ru: 'Дата комплексной вакцины' },
        nextComplexVaccineDate: { et: 'Järgmise vaktsiini aeg', en: 'Next vaccine date', ru: 'Дата следующей вакцины' },
        rabiesVaccine: { et: 'Marutaudi vaktsiin', en: 'Rabies vaccine', ru: 'Вакцина от бешенства' },
        rabiesVaccineDate: { et: 'Marutaudi vaktsiini kuupäev', en: 'Rabies vaccine date', ru: 'Дата вакцины от бешенства' },
        nextRabiesVaccineDate: { et: 'Järgmine marutaudi aeg', en: 'Next rabies vaccine date', ru: 'Следующая вакцина от бешенства' },
        selectVaccine: { et: 'Vali vaktsiin', en: 'Select vaccine', ru: 'Выберите вакцину' },
        lastDewormingDate: { et: 'Ussirohu/turjatilga kp', en: 'Deworming / spot-on date', ru: 'Дата дегельминтизации' },
        dewormingName: { et: 'Ussirohu/turjatilga nimi', en: 'Deworming / spot-on product', ru: 'Препарат от паразитов' },
        dewormingNamePlaceholder: { et: 'Nt Profender, Milbemax', en: 'E.g. Profender, Milbemax', ru: 'Напр. Profender, Milbemax' },
        otherNotes: { et: 'Muu', en: 'Other', ru: 'Другое' },
        otherNotesPlaceholder: { et: 'Muu oluline info', en: 'Other important information', ru: 'Другая важная информация' },

        habitsOptions: {
            title: {
                et: 'Harjumused ja käitumine',
                en: 'Habits and behavior',
                ru: 'Привычки и поведение',
            },
            usesLitterbox: {
                et: 'Kasutab liivakasti hästi',
                en: 'Uses litter box well',
                ru: 'Хорошо использует лоток',
            },
            usesScratchingpost: {
                et: 'Kasutab kratsimispuud hästi',
                en: 'Uses scratching post well',
                ru: 'Хорошо использует когтеточку',
            },
            selectiveWithFood: {
                et: 'On valikuline toiduga, pirtsutab',
                en: 'Picky with food, splashes',
                ru: 'Привередлив с едой, разбрасывает',
            },
            adaptable: {
                et: 'Harjub kiirelt uue kohaga',
                en: 'Adapts quickly to new place',
                ru: 'Быстро привыкает к новому месту',
            },
            scratchesFurniture: {
                et: 'Kipub kratsima muud mööblit',
                en: 'Tends to scratch other furniture',
                ru: 'Склонен царапать другую мебель',
            },
            trusting: {
                et: 'Usaldab inimesi kiiresti',
                en: 'Trusts people quickly',
                ru: 'Быстро доверяет людям',
            },
        },
        likesOptions: {
            title: { et: 'Kassile meeldib', ru: 'Кошке нравится', en: 'Cat likes' },
            beingOnLap: { et: 'Süles olla', en: 'Being on lap', ru: 'Сидеть на коленях' },
            sleepsCuddling: {
                et: 'Kaisus magada',
                en: 'Sleep cuddling',
                ru: 'Спать в обнимку',
            },
            likesPetting: { et: 'Pai saada', en: 'Getting petted', ru: 'Получать ласку' },
            likesAttention: {
                et: 'Palju tähelepanu',
                en: 'Lots of attention',
                ru: 'Много внимания',
            },
            likesPlayingWithPeople: {
                et: 'Mängida mänguasjadega inimesega',
                en: 'Play with toys with human',
                ru: 'Играть с игрушками с человеком',
            },
            likesPlayingAlone: {
                et: 'Mängida mänguasjadega üksinda',
                en: 'Play with toys alone',
                ru: 'Играть с игрушками одна',
            },
        },
        personalityOptions: {
            title: { et: 'Iseloomujooned', ru: 'Черты характера', en: 'Personality traits' },
            bold: { et: 'Julge', en: 'Bold', ru: 'Смелый' },
            shy: { et: 'Arg', en: 'Shy', ru: 'Застенчивый' },
            active: { et: 'Aktiivne', en: 'Active', ru: 'Активный' },
            veryActive: { et: 'Väga aktiivne', en: 'Very active', ru: 'Очень активный' },
            calm: { et: 'Rahulik', en: 'Calm', ru: 'Спокойный' },
            friendly: { et: 'Sõbralik', en: 'Friendly', ru: 'Дружелюбный' },
            grumpy: { et: 'Pahur', en: 'Grumpy', ru: 'Ворчливый' },
            vocal: { et: 'Hellik', en: 'Vocal', ru: 'Разговорчивый' },
            dislikesTouching: {
                et: 'Ei lase puudutada ennast',
                en: "Doesn't allow touching",
                ru: 'Не позволяет прикасаться',
            },
            sociable: { et: 'Seltsiv', en: 'Sociable', ru: 'Общительный' },
            aloof: { et: 'Omaette hoidev', en: 'Aloof', ru: 'Отстраненный' },
            goodAppetite: { et: 'Hea isuga', en: 'Good appetite', ru: 'Хороший аппетит' },
            curious: { et: 'Uudishimulik', en: 'Curious', ru: 'Любопытный' },
            playful: { et: 'Mänguline', en: 'Playful', ru: 'Игривый' },
            stressed: { et: 'Stressis', en: 'Stressed', ru: 'В стрессе' },
            sensitive: { et: 'Õrnahingeline', en: 'Sensitive', ru: 'Чувствительный' },
            peaceful: { et: 'Rahumeelne', en: 'Peaceful', ru: 'Миролюбивый' },
            selfish: { et: 'Isekas', en: 'Selfish', ru: 'Эгоистичный' },
            hisses: { et: 'Sisiseb palju', en: 'Purrs a lot', ru: 'Много мурлычет' },
        },
        catCompatibilityOptions: {
            title: {
                et: 'Kuidas suhtub teistesse kassidesse?',
                en: 'How does it get along with other cats?',
                ru: 'Как относится к другим кошкам?',
            },
            LOVES_NEEDS_CAT: {
                et: 'Meeldivad väga, vajab kindlasti kõrvale kassi',
                en: 'Loves them, definitely needs another cat',
                ru: 'Очень нравятся, обязательно нужен другой кот рядом',
            },
            LIKES: { et: 'Meeldivad', en: 'Likes them', ru: 'Нравятся' },
            NEUTRAL: { et: 'Neutraalselt', en: 'Neutral', ru: 'Нейтрально' },
            SUSPICIOUS: { et: 'Umbusklik', en: 'Suspicious', ru: 'Подозрительно' },
            DISLIKES: { et: 'Ei meeldi', en: "Doesn't like", ru: 'Не нравятся' },
            NOT_MET: {
                et: 'Ei ole tutvunud teiste kassidega',
                en: "Hasn't met other cats",
                ru: 'Не встречался с другими кошками',
            },
            MUST_BE_ONLY: {
                et: 'Peab olema ainus kass peres',
                en: 'Must be the only cat',
                ru: 'Должен быть единственным котом в семье',
            },
        },
        dogCompatibilityOptions: {
            title: {
                et: 'Kuidas suhtub koertesse?',
                en: 'How does it get along with dogs?',
                ru: 'Как относится к собакам?',
            },
            LOVES: {
                et: 'Jumaldab koeri, tahaks väga koertega koju saada',
                en: 'Loves dogs, wants to go to a home with dogs',
                ru: 'Обожает собак, очень хочет попасть в дом с собаками',
            },
            GETS_ALONG: {
                et: 'Saab koertega hästi läbi',
                en: 'Gets along well with dogs',
                ru: 'Хорошо ладит с собаками',
            },
            NEUTRAL: { et: 'Neutraalselt', en: 'Neutral', ru: 'Нейтрально' },
            SUSPICIOUS: { et: 'Umbusklik', en: 'Suspicious', ru: 'Подозрительно' },
            DISLIKES: { et: 'Ei meeldi', en: "Doesn't like", ru: 'Не нравятся' },
            NOT_MET: { et: 'Pole tutvunud', en: "Hasn't met", ru: 'Не встречался' },
        },
        kidCompatibilityOptions: {
            title: {
                et: 'Kuidas suhtub lastesse?',
                en: 'How does it get along with kids?',
                ru: 'Как относится к детям?',
            },
            GOOD: { et: 'Hästi', en: 'Good', ru: 'Хорошо' },
            NEUTRAL: { et: 'Neutraalselt', en: 'Neutral', ru: 'Нейтрально' },
            SUSPICIOUS: { et: 'Umbusklik', en: 'Suspicious', ru: 'Подозрительно' },
            NOT_SUITABLE: {
                et: 'Ei sobi lastega',
                en: 'Not suitable with kids',
                ru: 'Не подходит для детей',
            },
            NOT_MET: {
                et: 'Ei ole kohanud lapsi, ei tea',
                en: "Hasn't met kids, don't know",
                ru: 'Не встречал детей, не знаю',
            },
        },
        indoorOutdoorOptions: {
            title: {
                et: 'Kas ta sobiks toa- või õuekassiks?',
                en: 'Indoor or outdoor cat?',
                ru: 'Подходит для дома или улицы?',
            },
            INDOOR: { et: 'Toakassiks', en: 'Indoor', ru: 'Домашняя' },
            OUTDOOR: { et: 'Õuekassiks', en: 'Outdoor', ru: 'Уличная' },
            BOTH: { et: 'Toa- ja õuekassiks', en: 'Both', ru: 'Домашняя и уличная' },
        },

        personalityAndCompatibility: {
            et: 'Iseloom ja sobivus',
            ru: 'Характер и Совместимость',
            en: 'Personality and Compatibility',
        },
        dailyDescription: {
            et: 'Kirjelda kassi mõne iseloomustava lausega',
            ru: 'Опишите кота несколькими характерными фразами',
            en: 'Describe the cat with a few characteristic sentences'
        },
        dailyDescriptionPlaceholder: {
            et: 'Nt milline on kiisu argipäev',
            ru: 'Например, как проходит обычный день кота',
            en: 'E.g. what is the cat\'s daily routine like'
        },
        specialRequirements: {
            et: 'Erisoovid uuele perele',
            ru: 'Особые требования к новой семье',
            en: 'Special requirements for new home'
        },
        specialRequirementsPlaceholder: {
            et: 'Nt vajab kõrvale kassi, ilma lasteta pere, rahulikuma eluviisiga pere, kass vajab suurt tähelepanu jne',
            ru: 'Например, нужен другой кот рядом, семья без детей, спокойная семья, кот требует много внимания и т.д.',
            en: 'E.g. needs another cat, no kids, calm family, needs lots of attention, etc.'
        }
    },
    photoGallery: {
        title: {
            et: 'Pildid',
            en: 'Photos',
            ru: 'Фотографии'
        },
        profilePic: {
            et: 'Profiilipilt',
            en: 'Profile picture',
            ru: 'Фото профиля'
        },
        delete: {
            et: 'Kustuta',
            en: 'Delete',
            ru: 'Удалить'
        },
        setAsProfile: {
            et: 'Profiilipilt',
            en: 'Profile pic',
            ru: 'Фото профиля'
        },
        dragDrop: {
            et: 'Lohista pildid siia või',
            en: 'Drag photos here or',
            ru: 'Перетащите фото сюда или'
        },
        browse: {
            et: 'vali failid',
            en: 'browse files',
            ru: 'выберите файлы'
        },
        maxFiles: {
            et: (n: number) => `Maksimaalselt ${n} pilti. JPG, PNG, WebP`,
            en: (n: number) => `Max ${n} photos. JPG, PNG, WebP`,
            ru: (n: number) => `Максимум ${n} фото. JPG, PNG, WebP`
        },
        noPhotos: {
            et: 'Pilte pole lisatud',
            en: 'No photos added',
            ru: 'Фотографии не добавлены'
        }
    },
    saveSuccess: {
        et: 'Andmed uuendatud!',
        en: 'Data updated!',
        ru: 'Данные обновлены!'
    },
    saveError: {
        et: 'Andmete uuendamine ebaõnnestus',
        en: 'Failed to update data',
        ru: 'Не удалось обновить данные'
    }

};
