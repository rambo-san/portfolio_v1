export type Language = 'en' | 'ml';

export interface WeddingTranslations {
  topBlessing: string;
  hero: {
    theWeddingOf: string;
    brideName: string;
    ampersand: string;
    groomName: string;
    date: string;
    muhurtham: string;
    invitationLine: string;
  };
  countdown: {
    heading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    completed: string;
  };
  program: {
    heading: string;
    events: {
      time: string;
      title: string;
      description: string;
    }[];
  };
  venue: {
    heading: string;
    name: string;
    date: string;
    time: string;
    directions: string;
    addCalendar: string;
    shareWhatsApp: string;
    copyLink: string;
    linkCopied: string;
  };
  blessing: {
    line1: string;
    line2: string;
    signoff: string;
    family: string;
    specialMentionsLabel?: string;
    specialMentions?: string;
  };
  langSwitch: string;
}

export const translations: Record<Language, WeddingTranslations> = {
  en: {
    topBlessing: 'Jishnu weds Anjana',
    hero: {
      theWeddingOf: 'THE WEDDING OF',
      brideName: 'Anjana',
      ampersand: '&',
      groomName: 'Jishnu',
      date: '13th September 2026',
      muhurtham: 'Muhurtham  11:51 AM  to  12:10 PM',
      invitationLine:
        'Together with our families, we joyfully invite you to celebrate the beginning of our new journey together.',
    },
    countdown: {
      heading: 'Counting Down to Our Day',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      completed: 'The Celebrations Have Begun',
    },
    program: {
      heading: 'Order of Ceremonies',
      events: [
        {
          time: '10:30 AM',
          title: 'Guests Welcomed with Garlands',
          description:
            'Arrival and welcome at the venue with traditional nadaswaram and floral reception.',
        },
        {
          time: '11:51 AM to 12:10 PM',
          title: 'Muhurtham & Thalikettu',
          description:
            'The sacred tying of the Thali amidst vedic chants, the lighting of the Nilavilakku, and the exchange of garlands by the bride and groom.',
        },
        {
          time: '12:15 PM',
          title: 'Sadhya',
          description:
            'A grand vegetarian feast served on fresh banana leaves with rice, sambar, avial, olan, payasam, and over twenty-five traditional delicacies.',
        },
      ],
    },
    venue: {
      heading: 'Venue & Directions',
      name: 'Sree Vadakkumnathan Subhramanya Swami Temple, Ambalakkadavu, Pandalam',
      date: 'Sunday, 13 September 2026',
      time: '10:30 AM onwards',
      directions: 'Open in Google Maps',
      addCalendar: 'Save to Calendar',
      shareWhatsApp: 'Share via WhatsApp',
      copyLink: 'Copy Invitation Link',
      linkCopied: 'Copied!',
    },
    blessing: {
      line1:
        'Two souls, woven together by destiny, begin their journey in the warmth of love and the light of tradition.',
      line2:
        'Your gracious presence and heartfelt blessings would mean the world to us on this auspicious day.',
      signoff: 'With warm regards,',
      family: 'Rambo, Gopalan, Myaaman, Kuppuz, Kannan, Unni mon, Nuts, Appootty',
      specialMentionsLabel: 'Special Mentions,',
      specialMentions: 'Paaru, Myaami, Nandu, Ponnu, Lekshmi',
    },
    langSwitch: 'മലയാളം',
  },
  ml: {
    topBlessing: 'ജിഷ്ണു weds അഞ്ജന',
    hero: {
      theWeddingOf: 'മംഗല്യ പത്രിക',
      brideName: 'അഞ്ജന',
      ampersand: '&',
      groomName: 'ജിഷ്ണു',
      date: '2026 സെപ്റ്റംബർ 13',
      muhurtham: 'മുഹൂർത്തം  രാവിലെ 11:51 മുതൽ  12:10 വരെ',
      invitationLine:
        'ഈശ്വരാനുഗ്രഹത്താൽ ഞങ്ങളുടെ പ്രിയപ്പെട്ടവരുടെ മംഗല്യ മഹോത്സവത്തിലേക്ക് തങ്ങളെയും കുടുംബത്തെയും ഹൃദ്യമായി സസ്നേഹം ക്ഷണിക്കുന്നു.',
    },
    countdown: {
      heading: 'മംഗല്യ ദിനത്തിലേക്ക് ഇനി...',
      days: 'ദിവസം',
      hours: 'മണിക്കൂർ',
      minutes: 'മിനിറ്റ്',
      seconds: 'സെക്കൻഡ്',
      completed: 'വിവാഹ മംഗള ചടങ്ങുകൾ ആരംഭിച്ചു!',
    },
    program: {
      heading: 'ചടങ്ങുകളുടെ ക്രമം',
      events: [
        {
          time: '10:30 AM',
          title: 'അതിഥി സ്വീകരണം',
          description:
            'നാദസ്വരത്തിന്റെ അകമ്പടിയോടെ പുഷ്പാലങ്കാരവും പരമ്പരാഗത സ്വീകരണവും.',
        },
        {
          time: '11:51 AM - 12:10 PM',
          title: 'മുഹൂർത്തം & താലികെട്ട്',
          description:
            'വേദമന്ത്രങ്ങളുടെ അകമ്പടിയിൽ നിലവിളക്ക് തെളിച്ച്, മാലയിടലും വിശുദ്ധമായ താലികെട്ടും നടക്കുന്നു.',
        },
        {
          time: '12:15 PM',
          title: 'സദ്യ',
          description:
            'വാഴയിലയിൽ ചോറ്, സാമ്പാർ, അവിയൽ, ഓലൻ, പായസം തുടങ്ങി ഇരുപത്തഞ്ചിലധികം വിഭവങ്ങൾ.',
        },
      ],
    },
    venue: {
      heading: 'വേദി & വഴികാട്ടി',
      name: 'ശ്രീ വടക്കുംനാഥൻ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം, അമ്പലക്കടവ്, പന്തളം',
      date: '2026 സെപ്റ്റംബർ 13, ഞായർ',
      time: 'രാവിലെ 10:30 മുതൽ',
      directions: 'Google Maps-ൽ കാണുക',
      addCalendar: 'കലണ്ടറിൽ ചേർക്കുക',
      shareWhatsApp: 'WhatsApp-ൽ പങ്കിടുക',
      copyLink: 'ലിങ്ക് പകർത്തുക',
      linkCopied: 'കോപ്പി ചെയ്തു!',
    },
    blessing: {
      line1:
        'രണ്ട് ഹൃദയങ്ങൾ ഒന്നാകുന്ന ഈ പുണ്യവേളയിൽ, നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവും ഞങ്ങളുടെ ഏറ്റവും വലിയ സൗഭാഗ്യമാണ്.',
      line2:
        'ഈ ശുഭ ദിനത്തിൽ തങ്ങളും കുടുംബവും ഒത്തുചേരുമെന്ന പ്രതീക്ഷയോടെ...',
      signoff: 'സ്നേഹപൂർവ്വം,',
      family: 'റാംബോ, ഗോപാലൻ, മ്യാമൻ, കുപ്പൂസ്, കണ്ണൻ, ഉണ്ണി മോൻ, നട്സ്, അപ്പൂട്ടി',
      specialMentionsLabel: 'പ്രത്യേക സ്നേഹത്തോടെ,',
      specialMentions: 'പാറു, മ്യാമി, നന്ദു, പൊന്നു, ലക്ഷ്മി',
    },
    langSwitch: 'English',
  },
};
