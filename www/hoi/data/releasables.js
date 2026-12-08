// hoi/data/releasables.js
// Every country of today's map that is not independent on 1 January 1936: the lands of the
// empires, the Soviet and Yugoslav republics, the protectorates and mandates. Each can be
// released by its owner, freed at a peace conference, rise up against an occupier or be picked on
// the country select. Names follow the era where the country had another name (Gold Coast,
// Ceylon, Transjordan...). Leaders are the figure who led the land or its national movement in
// the late 1930s; where history names no one, a council stands in.
//   tag, name, short, cores (map country codes), ideology, leader, government, capital, extra

const P = {
  d: { d: 62, c: 8, f: 6, n: 24 },
  n: { d: 16, c: 6, f: 6, n: 72 },
  c: { d: 4, c: 76, f: 4, n: 16 },
  f: { d: 8, c: 4, f: 62, n: 26 },
};
const I = { d: 'democratic', n: 'neutrality', c: 'communism', f: 'fascism' };

const R = (tag, name, short, cores, ideo, leader, gov, capital, extra = {}) => ({
  tag, name, short, cores, ideology: I[ideo], pop: { ...P[ideo], ...(extra.pop || {}) }, leader, gov, capital, extra,
});

export const RELEASABLES = [
  // ---- Eastern Europe, the Caucasus and Central Asia ------------------------------------------
  R('UKR', "Ukrainian People's Republic", 'Ukraine', ['UA'], 'd', 'Andriy Livytskyi', 'Government in exile', [30.52, 50.45, 'Kyiv']),
  R('BLR', 'Belarusian Democratic Republic', 'Belarus', ['BY'], 'd', 'Vasil Zacharka', 'Rada in exile', [27.56, 53.9, 'Minsk']),
  R('MOL', 'Moldavian Democratic Republic', 'Moldova', ['MD'], 'd', 'Ion Inculet', 'National council', [28.86, 47.01, 'Chisinau']),
  R('GEO', 'Democratic Republic of Georgia', 'Georgia', ['GE'], 'd', 'Noe Zhordania', 'Government in exile', [44.79, 41.72, 'Tbilisi']),
  R('ARM', 'Republic of Armenia', 'Armenia', ['AM'], 'd', 'Simon Vratsian', 'Government in exile', [44.51, 40.18, 'Yerevan']),
  R('AZR', 'Azerbaijan Democratic Republic', 'Azerbaijan', ['AZ'], 'd', 'Mammad Amin Rasulzade', 'National centre in exile', [49.87, 40.41, 'Baku']),
  R('KAZ', 'Alash Republic', 'Kazakhstan', ['KZ'], 'd', 'Alikhan Bukeikhanov', 'Alash movement', [76.95, 43.24, 'Alma-Ata']),
  R('UZB', 'Uzbek Republic', 'Uzbekistan', ['UZ'], 'c', 'Fayzulla Khodzhayev', 'National communist republic', [69.24, 41.3, 'Tashkent']),
  R('TAJ', 'Tajik Republic', 'Tajikistan', ['TJ'], 'c', 'Nusratullo Maksum', 'National communist republic', [68.78, 38.56, 'Stalinabad']),
  R('TKM', 'Turkmen Republic', 'Turkmenistan', ['TM'], 'c', 'Gaygysyz Atabayev', 'National communist republic', [58.38, 37.95, 'Ashgabat']),
  R('KGZ', 'Kyrgyz Republic', 'Kyrgyzstan', ['KG'], 'c', 'Jusup Abdrakhmanov', 'National communist republic', [74.59, 42.87, 'Frunze']),

  // ---- The Balkans and the Mediterranean -----------------------------------------------------
  R('SLO', 'Slovak Republic', 'Slovakia', ['SK'], 'n', 'Andrej Hlinka', "Slovak People's Party", [17.11, 48.15, 'Bratislava'], { pop: { f: 22, n: 56 } }),
  R('CRO', 'Banovina of Croatia', 'Croatia', ['HR'], 'd', 'Vladko Macek', "Croatian Peasant Party", [15.98, 45.81, 'Zagreb'], { pop: { f: 14, d: 56 } }),
  R('SLV', 'Slovenia', 'Slovenia', ['SI'], 'n', 'Anton Korosec', "Slovene People's Party", [14.51, 46.06, 'Ljubljana']),
  R('SER', 'Kingdom of Serbia', 'Serbia', ['RS'], 'n', 'Milan Nedic', 'Military government', [20.46, 44.82, 'Belgrade']),
  R('BOS', 'Bosnia and Herzegovina', 'Bosnia', ['BA'], 'd', 'Mehmed Spaho', 'Yugoslav Muslim Organisation', [18.41, 43.86, 'Sarajevo']),
  R('MNT', 'Kingdom of Montenegro', 'Montenegro', ['ME'], 'n', 'Prince Mihailo', 'Royal house in exile', [18.92, 42.39, 'Cetinje']),
  R('MAC', 'Macedonia', 'Macedonia', ['MK'], 'n', 'Ivan Mihailov', 'Revolutionary organisation', [21.43, 42.0, 'Skopje']),
  R('KOS', 'Kosovo', 'Kosovo', ['XK'], 'n', 'Bedri Pejani', 'Kosovo Committee', [21.17, 42.66, 'Pristina']),
  R('CYP', 'Cyprus', 'Cyprus', ['CY', 'XC'], 'n', 'Leontios of Paphos', 'Ethnarchy', [33.36, 35.17, 'Nicosia']),
  R('MLT', 'Malta', 'Malta', ['MT'], 'd', 'Ugo Pasquale Mifsud', 'Crown colony', [14.51, 35.9, 'Valletta']),
  R('AND', 'Principality of Andorra', 'Andorra', ['AD'], 'n', 'Francesc Cairat', 'Co-principality', [1.52, 42.51, 'Andorra la Vella']),
  R('MCO', 'Principality of Monaco', 'Monaco', ['MC'], 'n', 'Louis II', 'Principality', [7.42, 43.74, 'Monaco']),
  R('LIE', 'Principality of Liechtenstein', 'Liechtenstein', ['LI'], 'n', 'Franz I', 'Principality', [9.52, 47.14, 'Vaduz']),

  // ---- The Middle East -----------------------------------------------------------------------
  R('EGY', 'Kingdom of Egypt', 'Egypt', ['EG'], 'n', 'Fuad I', 'Kingdom', [31.24, 30.04, 'Cairo'], { pop: { d: 40, n: 48 }, slots: 2 }),
  R('ISR', 'Israel', 'Israel', ['IL'], 'd', 'David Ben-Gurion', 'Jewish Agency', [35.21, 31.77, 'Jerusalem']),
  R('PAL', 'Palestine', 'Palestine', ['PS'], 'n', 'Amin al-Husseini', 'Arab Higher Committee', [35.2, 31.9, 'Ramallah']),
  R('JOR', 'Emirate of Transjordan', 'Transjordan', ['JO'], 'n', 'Abdullah I', 'Emirate', [35.93, 31.95, 'Amman']),
  R('SYR', 'Syrian Republic', 'Syria', ['SY'], 'n', 'Muhammad Ali al-Abid', 'Mandate republic', [36.29, 33.51, 'Damascus'], { pop: { d: 40, n: 44 } }),
  R('LEB', 'Lebanese Republic', 'Lebanon', ['LB'], 'd', 'Emile Edde', 'Mandate republic', [35.5, 33.89, 'Beirut']),
  R('KUW', 'Sheikhdom of Kuwait', 'Kuwait', ['KW'], 'n', 'Ahmad al-Jaber Al-Sabah', 'Sheikhdom', [47.98, 29.37, 'Kuwait City']),
  R('QAT', 'Qatar', 'Qatar', ['QA'], 'n', 'Abdullah bin Jassim Al Thani', 'Sheikhdom', [51.53, 25.29, 'Doha']),
  R('BAH', 'Bahrain', 'Bahrain', ['BH'], 'n', 'Hamad bin Isa Al Khalifa', 'Sheikhdom', [50.58, 26.23, 'Manama']),
  R('UAE', 'Trucial States', 'Trucial States', ['AE'], 'n', 'Shakhbut bin Sultan', 'Trucial sheikhdoms', [54.37, 24.45, 'Abu Dhabi']),

  // ---- East and South Asia -------------------------------------------------------------------
  R('KOR', 'Korea', 'Korea', ['KR', 'KP'], 'n', 'Kim Ku', 'Provisional government', [126.98, 37.57, 'Seoul'], { pop: { d: 30, c: 14, n: 50 } }),
  R('PRK', "Korean People's Republic", 'North Korea', ['KP'], 'c', 'Kim Il-sung', 'Partisan command', [125.75, 39.03, 'Pyongyang']),
  R('TAI', 'Formosa', 'Taiwan', ['TW'], 'n', 'Lin Hsien-tang', 'Home rule movement', [121.56, 25.04, 'Taipei'], { pop: { d: 34, n: 52 } }),
  R('PAK', 'Pakistan', 'Pakistan', ['PK'], 'd', 'Muhammad Ali Jinnah', 'Muslim League', [67.0, 24.86, 'Karachi']),
  R('BAN', 'Bengal', 'Bengal', ['BD'], 'd', 'A. K. Fazlul Huq', 'Krishak Praja Party', [90.41, 23.81, 'Dacca']),
  R('SRL', 'Ceylon', 'Ceylon', ['LK'], 'd', 'D. S. Senanayake', 'Crown colony', [79.86, 6.93, 'Colombo']),
  R('BRM', 'Burma', 'Burma', ['MM'], 'n', 'Ba Maw', 'Province of the Raj', [96.16, 16.8, 'Rangoon']),
  R('MDV', 'Sultanate of the Maldives', 'Maldives', ['MV'], 'n', 'Hassan Nooraddeen II', 'Sultanate', [73.51, 4.18, 'Male']),
  R('VIN', 'Empire of Annam', 'Vietnam', ['VN'], 'n', 'Bao Dai', 'Protectorate empire', [107.58, 16.46, 'Hue'], { pop: { c: 20, n: 62 } }),
  R('LAO', 'Kingdom of Laos', 'Laos', ['LA'], 'n', 'Sisavang Vong', 'Protectorate kingdom', [102.63, 17.97, 'Vientiane']),
  R('CAM', 'Kingdom of Cambodia', 'Cambodia', ['KH'], 'n', 'Sisowath Monivong', 'Protectorate kingdom', [104.92, 11.56, 'Phnom Penh']),
  R('MAL', 'Malaya', 'Malaya', ['MY'], 'n', 'Sultan Ibrahim', 'Malay States', [101.69, 3.14, 'Kuala Lumpur']),
  R('SIN', 'Singapore', 'Singapore', ['SG'], 'd', 'Song Ong Siang', 'Straits Settlement', [103.82, 1.35, 'Singapore']),
  R('BRU', 'Sultanate of Brunei', 'Brunei', ['BN'], 'n', 'Ahmad Tajuddin', 'Sultanate', [114.94, 4.89, 'Brunei Town']),
  R('INS', 'Indonesia', 'Indonesia', ['ID'], 'n', 'Sukarno', 'Nationalist movement', [106.85, -6.21, 'Batavia'], { pop: { d: 24, c: 10, n: 60 }, slots: 2 }),
  R('TIM', 'Timor', 'Timor', ['TL'], 'n', 'Aleixo Corte-Real', 'Council of liurai', [125.57, -8.56, 'Dili']),

  // ---- Oceania -------------------------------------------------------------------------------
  R('PNG', 'Papua', 'Papua', ['PG'], 'n', 'Ahuia Ova', 'Native council', [147.18, -9.44, 'Port Moresby']),
  R('SOL', 'Solomon Islands', 'Solomons', ['SB'], 'n', 'Jacob Vouza', 'Island council', [160.15, -9.1, 'Tulagi']),
  R('VAN', 'New Hebrides', 'New Hebrides', ['VU'], 'n', 'Council of Chiefs', 'Island council', [168.32, -17.73, 'Port Vila']),
  R('FIJ', 'Fiji', 'Fiji', ['FJ'], 'n', 'Lala Sukuna', 'Council of Chiefs', [178.44, -18.14, 'Suva']),
  R('SAM', 'Samoa', 'Samoa', ['WS'], 'n', 'Tupua Tamasese Lealofi III', 'Mau movement', [-171.76, -13.83, 'Apia']),
  R('TON', 'Kingdom of Tonga', 'Tonga', ['TO'], 'n', 'Salote Tupou III', 'Kingdom', [-175.2, -21.14, "Nuku'alofa"]),
  R('KIR', 'Gilbert Islands', 'Gilberts', ['KI'], 'n', 'Council of Chiefs', 'Island council', [173.0, 1.45, 'Tarawa']),
  R('TUV', 'Ellice Islands', 'Ellice Islands', ['TV'], 'n', 'Council of Chiefs', 'Island council', [179.19, -8.52, 'Funafuti']),
  R('NRU', 'Nauru', 'Nauru', ['NR'], 'n', 'Timothy Detudamo', 'Head chief', [166.92, -0.55, 'Yaren']),
  R('MIC', 'Caroline Islands', 'Micronesia', ['FM'], 'n', 'Council of Chiefs', 'Island council', [158.16, 6.92, 'Pohnpei']),
  R('MSH', 'Marshall Islands', 'Marshalls', ['MH'], 'n', 'Council of Chiefs', 'Island council', [169.6, 5.9, 'Jaluit']),
  R('PLW', 'Palau', 'Palau', ['PW'], 'n', 'Council of Chiefs', 'Island council', [134.48, 7.34, 'Koror']),

  // ---- North and West Africa -----------------------------------------------------------------
  R('ALG', 'Algeria', 'Algeria', ['DZ'], 'n', 'Messali Hadj', 'North African Star', [3.06, 36.75, 'Algiers'], { slots: 2 }),
  R('MOR', 'Sultanate of Morocco', 'Morocco', ['MA'], 'n', 'Mohammed ben Youssef', 'Sultanate', [-6.85, 34.02, 'Rabat']),
  R('TUN', 'Beylik of Tunis', 'Tunisia', ['TN'], 'n', 'Ahmad II', 'Beylik', [10.18, 36.81, 'Tunis']),
  R('LBA', 'Emirate of Cyrenaica', 'Libya', ['LY'], 'n', 'Idris', 'Senussi order in exile', [13.19, 32.89, 'Tripoli']),
  R('WSA', 'Western Sahara', 'Western Sahara', ['EH'], 'n', 'Council of the Tribes', 'Tribal assembly', [-13.2, 27.15, 'El Aaiun']),
  R('MRT', 'Mauritania', 'Mauritania', ['MR'], 'n', 'Sidi Ahmed ould Aida', 'Emirate of Adrar', [-13.05, 20.52, 'Atar']),
  R('SEN', 'Senegal', 'Senegal', ['SN'], 'd', 'Galandou Diouf', 'Four Communes', [-17.44, 14.69, 'Dakar']),
  R('GAM', 'Gambia', 'Gambia', ['GM'], 'd', 'Edward Francis Small', 'Crown colony', [-16.58, 13.45, 'Bathurst']),
  R('GNB', 'Portuguese Guinea', 'Guinea-Bissau', ['GW'], 'n', 'Council of Elders', 'Colony', [-15.6, 11.86, 'Bissau']),
  R('GUI', 'Guinea', 'Guinea', ['GN'], 'n', 'Yacine Diallo', 'Colony', [-13.71, 9.51, 'Conakry']),
  R('SIE', 'Sierra Leone', 'Sierra Leone', ['SL'], 'd', 'I. T. A. Wallace-Johnson', 'Youth League', [-13.23, 8.48, 'Freetown']),
  R('IVO', 'Ivory Coast', 'Ivory Coast', ['CI'], 'n', 'Felix Houphouet-Boigny', 'Colony', [-4.01, 5.36, 'Abidjan']),
  R('UPV', 'Upper Volta', 'Upper Volta', ['BF'], 'n', 'Mogho Naba Kom II', 'Mossi kingdom', [-1.53, 12.37, 'Ouagadougou']),
  R('MLI', 'French Sudan', 'Mali', ['ML'], 'n', 'Fily Dabo Sissoko', 'Colony', [-8.0, 12.64, 'Bamako']),
  R('NGR', 'Niger', 'Niger', ['NE'], 'n', 'Council of Sultans', 'Colony', [2.11, 13.51, 'Niamey']),
  R('CHA', 'Chad', 'Chad', ['TD'], 'n', 'Council of Sultans', 'Colony', [15.04, 12.13, 'Fort-Lamy']),
  R('NGA', 'Nigeria', 'Nigeria', ['NG'], 'd', 'Herbert Macaulay', 'National Democratic Party', [3.38, 6.52, 'Lagos'], { slots: 2 }),
  R('GOL', 'Gold Coast', 'Gold Coast', ['GH'], 'd', 'J. B. Danquah', 'Youth Conference', [-0.19, 5.6, 'Accra']),
  R('TOG', 'Togoland', 'Togo', ['TG'], 'n', 'Sylvanus Olympio', 'Mandate', [1.22, 6.13, 'Lome']),
  R('DAH', 'Dahomey', 'Dahomey', ['BJ'], 'n', 'Louis Hunkanrin', 'Colony', [2.6, 6.5, 'Porto-Novo']),

  // ---- Central, East and Southern Africa -----------------------------------------------------
  R('CMR', 'Cameroon', 'Cameroon', ['CM'], 'n', 'Charles Atangana', 'Mandate', [11.5, 3.85, 'Yaounde']),
  R('CAF', 'Ubangi-Shari', 'Ubangi-Shari', ['CF'], 'n', 'Barthelemy Boganda', 'Colony', [18.56, 4.36, 'Bangui']),
  R('GAB', 'Gabon', 'Gabon', ['GA'], 'n', "Leon M'ba", 'Colony', [9.45, 0.39, 'Libreville']),
  R('EQG', 'Spanish Guinea', 'Equatorial Guinea', ['GQ'], 'n', 'Council of Elders', 'Colony', [8.78, 3.75, 'Santa Isabel']),
  R('COG', 'Middle Congo', 'Middle Congo', ['CG'], 'n', 'Andre Matsoua', 'Amicale movement', [15.28, -4.27, 'Brazzaville']),
  R('COD', 'Congo', 'Congo', ['CD'], 'n', 'Simon Kimbangu', 'Colony', [15.31, -4.32, 'Leopoldville'], { slots: 2 }),
  R('ANG', 'Angola', 'Angola', ['AO'], 'n', 'Antonio de Assis Junior', 'Colony', [13.23, -8.84, 'Luanda']),
  R('STP', 'Sao Tome and Principe', 'Sao Tome', ['ST'], 'n', 'Council of Elders', 'Colony', [6.73, 0.34, 'Sao Tome']),
  R('CPV', 'Cape Verde', 'Cape Verde', ['CV'], 'n', 'Council of Elders', 'Colony', [-23.51, 14.93, 'Praia']),
  R('SUD', 'Sudan', 'Sudan', ['SD'], 'n', 'Abd al-Rahman al-Mahdi', 'Condominium', [32.53, 15.5, 'Khartoum']),
  R('SSD', 'South Sudan', 'South Sudan', ['SS'], 'n', 'Council of Chiefs', 'Southern provinces', [31.58, 4.85, 'Juba']),
  R('ERI', 'Eritrea', 'Eritrea', ['ER'], 'n', 'Ibrahim Sultan Ali', 'Colony', [38.93, 15.32, 'Asmara']),
  R('DJI', 'French Somaliland', 'Djibouti', ['DJ'], 'n', 'Council of Elders', 'Colony', [43.15, 11.59, 'Djibouti']),
  R('SOM', 'Somalia', 'Somalia', ['SO'], 'n', 'Council of Clan Elders', 'Colony', [45.32, 2.05, 'Mogadishu']),
  R('SML', 'British Somaliland', 'Somaliland', ['XS'], 'n', 'Council of Clan Elders', 'Protectorate', [44.06, 9.56, 'Hargeisa']),
  R('KEN', 'Kenya', 'Kenya', ['KE'], 'n', 'Jomo Kenyatta', 'Kikuyu Central Association', [36.82, -1.29, 'Nairobi']),
  R('UGA', 'Uganda', 'Uganda', ['UG'], 'n', 'Daudi Chwa II', 'Kingdom of Buganda', [32.58, 0.35, 'Kampala']),
  R('TNZ', 'Tanganyika', 'Tanganyika', ['TZ'], 'n', 'Kleist Sykes', 'African Association', [39.27, -6.79, 'Dar es Salaam']),
  R('RWA', 'Kingdom of Rwanda', 'Rwanda', ['RW'], 'n', 'Mutara III Rudahigwa', 'Kingdom', [29.75, -2.35, 'Nyanza']),
  R('BDI', 'Kingdom of Burundi', 'Burundi', ['BI'], 'n', 'Mwambutsa IV', 'Kingdom', [29.93, -3.43, 'Gitega']),
  R('MLW', 'Nyasaland', 'Nyasaland', ['MW'], 'n', 'Levi Mumba', 'Native associations', [35.32, -15.39, 'Zomba']),
  R('ZAM', 'Northern Rhodesia', 'Northern Rhodesia', ['ZM'], 'n', 'Yeta III', 'Barotse kingdom', [28.28, -15.42, 'Lusaka']),
  R('RHO', 'Southern Rhodesia', 'Southern Rhodesia', ['ZW'], 'd', 'Godfrey Huggins', 'Self-governing colony', [31.05, -17.83, 'Salisbury']),
  R('MOZ', 'Mozambique', 'Mozambique', ['MZ'], 'n', 'Council of Elders', 'Colony', [32.57, -25.97, 'Lourenco Marques']),
  R('NAM', 'South West Africa', 'South West Africa', ['NA'], 'n', 'Hosea Kutako', 'Mandate', [17.08, -22.56, 'Windhoek']),
  R('BOT', 'Bechuanaland', 'Bechuanaland', ['BW'], 'n', 'Tshekedi Khama', 'Protectorate', [26.71, -22.39, 'Serowe']),
  R('LES', 'Basutoland', 'Basutoland', ['LS'], 'n', 'Griffith Lerotholi', 'Paramount chieftaincy', [27.48, -29.31, 'Maseru']),
  R('SWZ', 'Swaziland', 'Swaziland', ['SZ'], 'n', 'Sobhuza II', 'Kingdom', [31.14, -26.31, 'Mbabane']),
  R('MAD', 'Madagascar', 'Madagascar', ['MG'], 'n', 'Jean Ralaimongo', 'Colony', [47.52, -18.88, 'Tananarive']),
  R('COM', 'Comoros', 'Comoros', ['KM'], 'n', 'Council of Sultans', 'Colony', [43.26, -11.7, 'Moroni']),
  R('MRU', 'Mauritius', 'Mauritius', ['MU'], 'd', 'Maurice Cure', 'Crown colony', [57.5, -20.16, 'Port Louis']),
  R('SEY', 'Seychelles', 'Seychelles', ['SC'], 'n', 'Council of Elders', 'Crown colony', [55.45, -4.62, 'Victoria']),

  // ---- The Caribbean and the Guianas ---------------------------------------------------------
  R('BHM', 'Bahamas', 'Bahamas', ['BS'], 'd', 'Etienne Dupuch', 'Crown colony', [-77.35, 25.06, 'Nassau']),
  R('BLZ', 'British Honduras', 'British Honduras', ['BZ'], 'd', 'Antonio Soberanis', 'Crown colony', [-88.2, 17.5, 'Belize']),
  R('JAM', 'Jamaica', 'Jamaica', ['JM'], 'd', 'Alexander Bustamante', 'Crown colony', [-76.79, 18.0, 'Kingston']),
  R('TRI', 'Trinidad and Tobago', 'Trinidad', ['TT'], 'd', 'Arthur Andrew Cipriani', 'Crown colony', [-61.52, 10.65, 'Port of Spain']),
  R('BAR', 'Barbados', 'Barbados', ['BB'], 'd', 'Grantley Adams', 'Crown colony', [-59.62, 13.1, 'Bridgetown']),
  R('DMA', 'Dominica', 'Dominica', ['DM'], 'd', 'Cecil Rawle', 'Crown colony', [-61.39, 15.3, 'Roseau']),
  R('GRD', 'Grenada', 'Grenada', ['GD'], 'd', 'T. A. Marryshow', 'Crown colony', [-61.75, 12.06, "St. George's"]),
  R('LCA', 'Saint Lucia', 'Saint Lucia', ['LC'], 'd', 'Council of Notables', 'Crown colony', [-60.99, 14.01, 'Castries']),
  R('SKN', 'Saint Kitts and Nevis', 'Saint Kitts', ['KN'], 'd', 'Council of Notables', 'Crown colony', [-62.72, 17.3, 'Basseterre']),
  R('ATG', 'Antigua and Barbuda', 'Antigua', ['AG'], 'd', 'V. C. Bird', 'Crown colony', [-61.85, 17.12, "St. John's"]),
  R('VCT', 'Saint Vincent', 'Saint Vincent', ['VC'], 'd', 'George McIntosh', 'Crown colony', [-61.22, 13.16, 'Kingstown']),
  R('GUY', 'British Guiana', 'British Guiana', ['GY'], 'd', 'Hubert Critchlow', 'Crown colony', [-58.16, 6.8, 'Georgetown']),
  R('SUR', 'Suriname', 'Suriname', ['SR'], 'd', 'Anton de Kom', 'Colony', [-55.2, 5.85, 'Paramaribo']),
];

// Flags of the era where today's would be wrong (vector specs painted by flags.js).
const W_ = '#ffffff';
export const RELEASE_FLAGS = {
  EGY: { t: 'solid', c: ['#0b7a3b'], o: [['crescent', W_, 0.42, 0.5, 0.2], ['star', W_, 0.62, 0.34, 0.045], ['star', W_, 0.66, 0.5, 0.045], ['star', W_, 0.62, 0.66, 0.045]] },
  BLR: { t: 'h', c: [W_, '#c8102e', W_] },
  SML: { t: 'h', c: ['#006a3d', W_, '#d21034'], o: [['star', '#111111', 0.5, 0.5, 0.07]] },
  TAI: { t: 'solid', c: ['#1f4fa0'], o: [['lion', '#f2c500', 0.5, 0.5, 0.2]] },
};
