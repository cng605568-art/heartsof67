// nations.js
// Country identities (names, capitals, colours, flags), the Ages-of-Conflict style AI
// (war declarations, named alliances, war exhaustion peace), stability, revolts / civil
// wars, liberation of conquered countries, capital collapse and the World History log.

import { GRID_W, GRID_H, GRID_N, WATER, ICE, NATION_LIMIT, cellOf, cellLonLat } from './map.js';

export const DAYS_PER_SEC = 5;
const START_UTC = Date.UTC(2027, 0, 1);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatDate(day) {
  const d = new Date(START_UTC + Math.floor(day) * 86400000);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

const THINK_DAYS = 8;
const TRUCE_DAYS = 900;
const MAX_ALLIANCE = 7;

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------
const DISPLAY_NAMES = {
  'United States of America': 'United States', 'Dem. Rep. Congo': 'DR Congo', 'Central African Rep.': 'Central African Republic',
  'Bosnia and Herz.': 'Bosnia and Herzegovina', 'Dominican Rep.': 'Dominican Republic', 'Eq. Guinea': 'Equatorial Guinea',
  'S. Sudan': 'South Sudan', 'W. Sahara': 'Western Sahara', 'N. Cyprus': 'Northern Cyprus', 'Solomon Is.': 'Solomon Islands',
  'Falkland Is.': 'Falkland Islands', 'Fr. S. Antarctic Lands': 'Kerguelen', 'Macedonia': 'North Macedonia', 'eSwatini': 'Eswatini',
};
const SHORT_NAMES = {
  'Central African Rep.': 'Central Africa', 'Bosnia and Herz.': 'Bosnia', 'United Arab Emirates': 'UAE',
  'Trinidad and Tobago': 'Trinidad', 'Dominican Rep.': 'Dominican Rep.', 'Papua New Guinea': 'Papua', 'Equatorial Guinea': 'Eq. Guinea',
  'Eq. Guinea': 'Eq. Guinea', 'N. Cyprus': 'N. Cyprus', 'Western Sahara': 'W. Sahara', 'W. Sahara': 'W. Sahara',
  'Macedonia': 'Macedonia', 'Solomon Is.': 'Solomon Is.', 'S. Sudan': 'South Sudan', 'Dem. Rep. Congo': 'DR Congo',
};
// Overseas dependencies start as part of their sovereign (they can later revolt free).
const DEPENDENCIES = {
  'Greenland': 'Denmark', 'Puerto Rico': 'United States of America', 'New Caledonia': 'France',
  'Falkland Is.': 'United Kingdom', 'Fr. S. Antarctic Lands': 'France',
};
// [capital, lat, lon]
const CAPITALS = {
  'Fiji': ['Suva', -18.14, 178.44], 'Tanzania': ['Dodoma', -6.17, 35.74], 'W. Sahara': ['Laayoune', 27.15, -13.2],
  'Canada': ['Ottawa', 45.42, -75.7], 'United States of America': ['Washington', 38.9, -77.04], 'Kazakhstan': ['Astana', 51.17, 71.45],
  'Uzbekistan': ['Tashkent', 41.3, 69.24], 'Papua New Guinea': ['Port Moresby', -9.44, 147.18], 'Indonesia': ['Jakarta', -6.21, 106.85],
  'Argentina': ['Buenos Aires', -34.6, -58.38], 'Chile': ['Santiago', -33.45, -70.67], 'Dem. Rep. Congo': ['Kinshasa', -4.32, 15.31],
  'Somalia': ['Mogadishu', 2.05, 45.32], 'Kenya': ['Nairobi', -1.29, 36.82], 'Sudan': ['Khartoum', 15.5, 32.56], 'Chad': ["N'Djamena", 12.13, 15.06],
  'Haiti': ['Port-au-Prince', 18.59, -72.31], 'Dominican Rep.': ['Santo Domingo', 18.49, -69.93], 'Russia': ['Moscow', 55.76, 37.62],
  'Bahamas': ['Nassau', 25.05, -77.35], 'Falkland Is.': ['Stanley', -51.7, -57.85], 'Norway': ['Oslo', 59.91, 10.75],
  'Greenland': ['Nuuk', 64.18, -51.72], 'Fr. S. Antarctic Lands': ['Port-aux-Français', -49.35, 70.22], 'Timor-Leste': ['Dili', -8.56, 125.57],
  'South Africa': ['Pretoria', -25.75, 28.19], 'Lesotho': ['Maseru', -29.31, 27.48], 'Mexico': ['Mexico City', 19.43, -99.13],
  'Uruguay': ['Montevideo', -34.9, -56.16], 'Brazil': ['Brasília', -15.79, -47.88], 'Bolivia': ['La Paz', -16.5, -68.15],
  'Peru': ['Lima', -12.05, -77.04], 'Colombia': ['Bogotá', 4.71, -74.07], 'Panama': ['Panama City', 8.98, -79.52],
  'Costa Rica': ['San José', 9.93, -84.08], 'Nicaragua': ['Managua', 12.11, -86.24], 'Honduras': ['Tegucigalpa', 14.07, -87.19],
  'El Salvador': ['San Salvador', 13.69, -89.22], 'Guatemala': ['Guatemala City', 14.63, -90.51], 'Belize': ['Belmopan', 17.25, -88.77],
  'Venezuela': ['Caracas', 10.48, -66.9], 'Guyana': ['Georgetown', 6.8, -58.16], 'Suriname': ['Paramaribo', 5.85, -55.2],
  'France': ['Paris', 48.86, 2.35], 'Ecuador': ['Quito', -0.18, -78.47], 'Puerto Rico': ['San Juan', 18.47, -66.11],
  'Jamaica': ['Kingston', 17.97, -76.79], 'Cuba': ['Havana', 23.11, -82.37], 'Zimbabwe': ['Harare', -17.83, 31.05],
  'Botswana': ['Gaborone', -24.63, 25.92], 'Namibia': ['Windhoek', -22.56, 17.08], 'Senegal': ['Dakar', 14.72, -17.47],
  'Mali': ['Bamako', 12.64, -8.0], 'Mauritania': ['Nouakchott', 18.08, -15.98], 'Benin': ['Porto-Novo', 6.5, 2.6],
  'Niger': ['Niamey', 13.51, 2.11], 'Nigeria': ['Abuja', 9.08, 7.4], 'Cameroon': ['Yaoundé', 3.85, 11.5], 'Togo': ['Lomé', 6.13, 1.22],
  'Ghana': ['Accra', 5.6, -0.19], "Côte d'Ivoire": ['Yamoussoukro', 6.83, -5.29], 'Guinea': ['Conakry', 9.64, -13.58],
  'Guinea-Bissau': ['Bissau', 11.86, -15.6], 'Liberia': ['Monrovia', 6.3, -10.8], 'Sierra Leone': ['Freetown', 8.48, -13.23],
  'Burkina Faso': ['Ouagadougou', 12.37, -1.52], 'Central African Rep.': ['Bangui', 4.39, 18.56], 'Congo': ['Brazzaville', -4.26, 15.24],
  'Gabon': ['Libreville', 0.42, 9.47], 'Eq. Guinea': ['Malabo', 3.75, 8.78], 'Zambia': ['Lusaka', -15.39, 28.32],
  'Malawi': ['Lilongwe', -13.96, 33.79], 'Mozambique': ['Maputo', -25.97, 32.57], 'eSwatini': ['Mbabane', -26.31, 31.14],
  'Angola': ['Luanda', -8.84, 13.23], 'Burundi': ['Gitega', -3.43, 29.93], 'Israel': ['Jerusalem', 31.77, 35.21],
  'Lebanon': ['Beirut', 33.89, 35.5], 'Madagascar': ['Antananarivo', -18.88, 47.51], 'Palestine': ['Ramallah', 31.9, 35.2],
  'Gambia': ['Banjul', 13.45, -16.58], 'Tunisia': ['Tunis', 36.81, 10.18], 'Algeria': ['Algiers', 36.75, 3.06],
  'Jordan': ['Amman', 31.95, 35.93], 'United Arab Emirates': ['Abu Dhabi', 24.45, 54.38], 'Qatar': ['Doha', 25.29, 51.53],
  'Kuwait': ['Kuwait City', 29.38, 47.99], 'Iraq': ['Baghdad', 33.31, 44.36], 'Oman': ['Muscat', 23.59, 58.41],
  'Vanuatu': ['Port Vila', -17.73, 168.32], 'Cambodia': ['Phnom Penh', 11.56, 104.93], 'Thailand': ['Bangkok', 13.76, 100.5],
  'Laos': ['Vientiane', 17.98, 102.63], 'Myanmar': ['Naypyidaw', 19.76, 96.08], 'Vietnam': ['Hanoi', 21.03, 105.85],
  'North Korea': ['Pyongyang', 39.04, 125.76], 'South Korea': ['Seoul', 37.57, 126.98], 'Mongolia': ['Ulaanbaatar', 47.89, 106.91],
  'India': ['New Delhi', 28.61, 77.21], 'Bangladesh': ['Dhaka', 23.81, 90.41], 'Bhutan': ['Thimphu', 27.47, 89.64],
  'Nepal': ['Kathmandu', 27.72, 85.32], 'Pakistan': ['Islamabad', 33.68, 73.05], 'Afghanistan': ['Kabul', 34.53, 69.17],
  'Tajikistan': ['Dushanbe', 38.56, 68.79], 'Kyrgyzstan': ['Bishkek', 42.87, 74.59], 'Turkmenistan': ['Ashgabat', 37.96, 58.33],
  'Iran': ['Tehran', 35.69, 51.39], 'Syria': ['Damascus', 33.51, 36.29], 'Armenia': ['Yerevan', 40.18, 44.51],
  'Sweden': ['Stockholm', 59.33, 18.07], 'Belarus': ['Minsk', 53.9, 27.56], 'Ukraine': ['Kyiv', 50.45, 30.52],
  'Poland': ['Warsaw', 52.23, 21.01], 'Austria': ['Vienna', 48.21, 16.37], 'Hungary': ['Budapest', 47.5, 19.04],
  'Moldova': ['Chișinău', 47.01, 28.86], 'Romania': ['Bucharest', 44.43, 26.1], 'Lithuania': ['Vilnius', 54.69, 25.28],
  'Latvia': ['Riga', 56.95, 24.11], 'Estonia': ['Tallinn', 59.44, 24.75], 'Germany': ['Berlin', 52.52, 13.4],
  'Bulgaria': ['Sofia', 42.7, 23.32], 'Greece': ['Athens', 37.98, 23.73], 'Turkey': ['Ankara', 39.93, 32.86],
  'Albania': ['Tirana', 41.33, 19.82], 'Croatia': ['Zagreb', 45.81, 15.98], 'Switzerland': ['Bern', 46.95, 7.45],
  'Luxembourg': ['Luxembourg', 49.61, 6.13], 'Belgium': ['Brussels', 50.85, 4.35], 'Netherlands': ['Amsterdam', 52.37, 4.9],
  'Portugal': ['Lisbon', 38.72, -9.14], 'Spain': ['Madrid', 40.42, -3.7], 'Ireland': ['Dublin', 53.35, -6.26],
  'New Caledonia': ['Nouméa', -22.28, 166.46], 'Solomon Is.': ['Honiara', -9.43, 159.95], 'New Zealand': ['Wellington', -41.29, 174.78],
  'Australia': ['Canberra', -35.28, 149.13], 'Sri Lanka': ['Colombo', 6.93, 79.86], 'China': ['Beijing', 39.9, 116.41],
  'Taiwan': ['Taipei', 25.03, 121.57], 'Italy': ['Rome', 41.9, 12.5], 'Denmark': ['Copenhagen', 55.68, 12.57],
  'United Kingdom': ['London', 51.51, -0.13], 'Iceland': ['Reykjavík', 64.15, -21.94], 'Azerbaijan': ['Baku', 40.41, 49.87],
  'Georgia': ['Tbilisi', 41.72, 44.79], 'Philippines': ['Manila', 14.6, 120.98], 'Malaysia': ['Kuala Lumpur', 3.14, 101.69],
  'Brunei': ['Bandar Seri Begawan', 4.9, 114.94], 'Slovenia': ['Ljubljana', 46.06, 14.51], 'Finland': ['Helsinki', 60.17, 24.94],
  'Slovakia': ['Bratislava', 48.15, 17.11], 'Czechia': ['Prague', 50.08, 14.44], 'Eritrea': ['Asmara', 15.32, 38.93],
  'Japan': ['Tokyo', 35.68, 139.69], 'Paraguay': ['Asunción', -25.26, -57.58], 'Yemen': ['Sanaa', 15.37, 44.19],
  'Saudi Arabia': ['Riyadh', 24.71, 46.68], 'N. Cyprus': ['North Nicosia', 35.19, 33.36], 'Cyprus': ['Nicosia', 35.17, 33.36],
  'Morocco': ['Rabat', 34.02, -6.83], 'Egypt': ['Cairo', 30.04, 31.24], 'Libya': ['Tripoli', 32.89, 13.19],
  'Ethiopia': ['Addis Ababa', 9.03, 38.74], 'Djibouti': ['Djibouti', 11.59, 43.15], 'Somaliland': ['Hargeisa', 9.56, 44.06],
  'Uganda': ['Kampala', 0.35, 32.58], 'Rwanda': ['Kigali', -1.95, 30.06], 'Bosnia and Herz.': ['Sarajevo', 43.86, 18.41],
  'Macedonia': ['Skopje', 42.0, 21.43], 'Serbia': ['Belgrade', 44.79, 20.45], 'Montenegro': ['Podgorica', 42.43, 19.26],
  'Kosovo': ['Pristina', 42.66, 21.17], 'Trinidad and Tobago': ['Port of Spain', 10.65, -61.52], 'S. Sudan': ['Juba', 4.86, 31.57],
};
// Muted cartographic colours for the big players; everything else is graph-coloured.
const COLOR_HINTS = {
  'France': '#4f73b8', 'United Kingdom': '#b9524f', 'Germany': '#7c8189', 'Russia': '#5e8e58', 'United States of America': '#5f92c8',
  'China': '#d6b04e', 'Japan': '#e2d3bd', 'Italy': '#68a660', 'Spain': '#d8b860', 'Brazil': '#4f9b6c', 'India': '#d78c4b',
  'Canada': '#c26a6a', 'Australia': '#c69a5c', 'Turkey': '#5d9e90', 'Iran': '#8a6fa8', 'Poland': '#c56f86', 'Sweden': '#5d87b6',
  'Mexico': '#7da35a', 'Argentina': '#8fb4d6', 'Egypt': '#cfae6b', 'Saudi Arabia': '#6f9e5a', 'Indonesia': '#c8716a',
};

// Flags: { t: 'h'|'v'|'solid'|'uk'|'stripes', c: colours, w: weights, o: overlays }  (viewBox 30x20)
const FLAGS = {
  'France': { t: 'v', c: ['#0055a4', '#ffffff', '#ef4135'] }, 'Italy': { t: 'v', c: ['#009246', '#ffffff', '#ce2b37'] },
  'Germany': { t: 'h', c: ['#000000', '#dd0000', '#ffce00'] }, 'Russia': { t: 'h', c: ['#ffffff', '#0039a6', '#d52b1e'] },
  'Netherlands': { t: 'h', c: ['#ae1c28', '#ffffff', '#21468b'] }, 'Belgium': { t: 'v', c: ['#000000', '#fdda24', '#ef3340'] },
  'Ireland': { t: 'v', c: ['#169b62', '#ffffff', '#ff883e'] }, 'Austria': { t: 'h', c: ['#ed2939', '#ffffff', '#ed2939'] },
  'Hungary': { t: 'h', c: ['#ce2939', '#ffffff', '#477050'] }, 'Bulgaria': { t: 'h', c: ['#ffffff', '#00966e', '#d62612'] },
  'Lithuania': { t: 'h', c: ['#fdb913', '#006a44', '#c1272d'] }, 'Estonia': { t: 'h', c: ['#0072ce', '#000000', '#ffffff'] },
  'Latvia': { t: 'h', c: ['#9e3039', '#ffffff', '#9e3039'], w: [2, 1, 2] }, 'Poland': { t: 'h', c: ['#ffffff', '#dc143c'] },
  'Ukraine': { t: 'h', c: ['#0057b7', '#ffd700'] }, 'Romania': { t: 'v', c: ['#002b7f', '#fcd116', '#ce1126'] },
  'Moldova': { t: 'v', c: ['#0046ae', '#ffd200', '#cc092f'] }, 'Chad': { t: 'v', c: ['#002664', '#fecb00', '#c60c30'] },
  'Mali': { t: 'v', c: ['#14b53a', '#fcd116', '#ce1126'] }, 'Guinea': { t: 'v', c: ['#ce1126', '#fcd116', '#009460'] },
  "Côte d'Ivoire": { t: 'v', c: ['#f77f00', '#ffffff', '#009e60'] }, 'Nigeria': { t: 'v', c: ['#008751', '#ffffff', '#008751'] },
  'Peru': { t: 'v', c: ['#d91023', '#ffffff', '#d91023'] }, 'Sierra Leone': { t: 'h', c: ['#1eb53a', '#ffffff', '#0072c6'] },
  'Gabon': { t: 'h', c: ['#009e60', '#fcd116', '#3a75c4'] }, 'Yemen': { t: 'h', c: ['#ce1126', '#ffffff', '#000000'] },
  'Egypt': { t: 'h', c: ['#ce1126', '#ffffff', '#000000'], o: [['disc', '#c09300', 0.5, 0.5, 0.12]] },
  'Iraq': { t: 'h', c: ['#ce1126', '#ffffff', '#000000'], o: [['rect', '#007a3d', 0.36, 0.44, 0.28, 0.12]] },
  'Syria': { t: 'h', c: ['#ce1126', '#ffffff', '#000000'], o: [['star', '#007a3d', 0.37, 0.5, 0.13], ['star', '#007a3d', 0.63, 0.5, 0.13]] },
  'Sudan': { t: 'h', c: ['#d21034', '#ffffff', '#000000'], o: [['tri', '#007229', 0.36]] },
  'Indonesia': { t: 'h', c: ['#ce1126', '#ffffff'] }, 'Armenia': { t: 'h', c: ['#d90012', '#0033a0', '#f2a800'] },
  'Luxembourg': { t: 'h', c: ['#ea141d', '#ffffff', '#00a3e0'] },
  'Colombia': { t: 'h', c: ['#fcd116', '#003893', '#ce1126'], w: [2, 1, 1] },
  'Ecuador': { t: 'h', c: ['#ffdd00', '#034ea2', '#ed1c24'], w: [2, 1, 1], o: [['disc', '#8c6a3c', 0.5, 0.5, 0.15]] },
  'Venezuela': { t: 'h', c: ['#ffcc00', '#00247d', '#cf142b'] }, 'Bolivia': { t: 'h', c: ['#d52b1e', '#f9e300', '#007934'] },
  'Spain': { t: 'h', c: ['#aa151b', '#f1bf00', '#aa151b'], w: [1, 2, 1], o: [['rect', '#aa151b', 0.24, 0.38, 0.08, 0.24]] },
  'Argentina': { t: 'h', c: ['#74acdf', '#ffffff', '#74acdf'], o: [['disc', '#f6b40e', 0.5, 0.5, 0.12]] },
  'India': { t: 'h', c: ['#ff9933', '#ffffff', '#138808'], o: [['ring', '#000080', 0.5, 0.5, 0.12]] },
  'Iran': { t: 'h', c: ['#239f40', '#ffffff', '#da0000'], o: [['disc', '#da0000', 0.5, 0.5, 0.1]] },
  'Mexico': { t: 'v', c: ['#006847', '#ffffff', '#ce1126'], o: [['disc', '#8c6239', 0.5, 0.5, 0.13]] },
  'Japan': { t: 'solid', c: ['#ffffff'], o: [['disc', '#bc002d', 0.5, 0.5, 0.3]] },
  'Bangladesh': { t: 'solid', c: ['#006a4e'], o: [['disc', '#f42a41', 0.45, 0.5, 0.3]] },
  'Laos': { t: 'h', c: ['#ce1126', '#002868', '#ce1126'], w: [1, 2, 1], o: [['disc', '#ffffff', 0.5, 0.5, 0.2]] },
  'South Korea': { t: 'solid', c: ['#ffffff'], o: [['disc', '#c60c30', 0.5, 0.5, 0.25], ['half', '#003478', 0.5, 0.5, 0.25]] },
  'North Korea': { t: 'h', c: ['#024fa2', '#ffffff', '#ed1c27', '#ffffff', '#024fa2'], w: [1, 0.2, 3, 0.2, 1], o: [['disc', '#ffffff', 0.35, 0.5, 0.2], ['star', '#ed1c27', 0.35, 0.5, 0.17]] },
  'Thailand': { t: 'h', c: ['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'], w: [1, 1, 2, 1, 1] },
  'Sweden': { t: 'solid', c: ['#006aa7'], o: [['nordic', '#fecc00', 0.2]] },
  'Norway': { t: 'solid', c: ['#ba0c2f'], o: [['nordic', '#ffffff', 0.26], ['nordic', '#00205b', 0.13]] },
  'Denmark': { t: 'solid', c: ['#c8102e'], o: [['nordic', '#ffffff', 0.15]] },
  'Finland': { t: 'solid', c: ['#ffffff'], o: [['nordic', '#002f6c', 0.22]] },
  'Iceland': { t: 'solid', c: ['#02529c'], o: [['nordic', '#ffffff', 0.26], ['nordic', '#dc1e35', 0.13]] },
  'Switzerland': { t: 'solid', c: ['#da291c'], o: [['plus', '#ffffff', 0.5, 0.17]] },
  'Georgia': { t: 'solid', c: ['#ffffff'], o: [['cross', '#ff0000', 0.18]] },
  'United Kingdom': { t: 'uk' },
  'United States of America': { t: 'stripes', c: ['#b22234', '#ffffff'], n: 13, canton: '#3c3b6e', cw: 0.4, ch: 7 / 13, dots: '#ffffff' },
  'Liberia': { t: 'stripes', c: ['#bf0a30', '#ffffff'], n: 11, canton: '#002868', cw: 0.33, ch: 5 / 11, o: [['star', '#ffffff', 0.165, 0.23, 0.11]] },
  'Malaysia': { t: 'stripes', c: ['#cc0001', '#ffffff'], n: 14, canton: '#010066', cw: 0.5, ch: 8 / 14, o: [['crescent', '#ffcc00', 0.17, 0.28, 0.17, '#010066'], ['star', '#ffcc00', 0.33, 0.28, 0.1]] },
  'China': { t: 'solid', c: ['#ee1c25'], o: [['star', '#ffff00', 0.18, 0.28, 0.18], ['star', '#ffff00', 0.34, 0.12, 0.06], ['star', '#ffff00', 0.4, 0.24, 0.06], ['star', '#ffff00', 0.4, 0.4, 0.06], ['star', '#ffff00', 0.34, 0.52, 0.06]] },
  'Vietnam': { t: 'solid', c: ['#da251d'], o: [['star', '#ffff00', 0.5, 0.5, 0.32]] },
  'Turkey': { t: 'solid', c: ['#e30a17'], o: [['crescent', '#ffffff', 0.38, 0.5, 0.25, '#e30a17'], ['star', '#ffffff', 0.56, 0.5, 0.11]] },
  'Tunisia': { t: 'solid', c: ['#e70013'], o: [['disc', '#ffffff', 0.5, 0.5, 0.27], ['crescent', '#e70013', 0.5, 0.5, 0.18, '#ffffff']] },
  'Algeria': { t: 'v', c: ['#006233', '#ffffff'], o: [['star', '#d21034', 0.53, 0.5, 0.13]] },
  'Pakistan': { t: 'solid', c: ['#01411c'], o: [['hoist', '#ffffff', 0.25], ['crescent', '#ffffff', 0.62, 0.52, 0.25, '#01411c'], ['star', '#ffffff', 0.7, 0.4, 0.08]] },
  'Saudi Arabia': { t: 'solid', c: ['#006c35'], o: [['rect', '#ffffff', 0.25, 0.68, 0.5, 0.06], ['rect', '#ffffff', 0.3, 0.32, 0.4, 0.14]] },
  'Brazil': { t: 'solid', c: ['#009c3b'], o: [['diamond', '#ffdf00'], ['disc', '#002776', 0.5, 0.5, 0.22]] },
  'Canada': { t: 'v', c: ['#d52b1e', '#ffffff', '#d52b1e'], w: [1, 2, 1], o: [['leaf', '#d52b1e']] },
  'Australia': { t: 'solid', c: ['#012169'], o: [['union'], ['star', '#ffffff', 0.25, 0.75, 0.13], ['star', '#ffffff', 0.75, 0.25, 0.07], ['star', '#ffffff', 0.86, 0.48, 0.07], ['star', '#ffffff', 0.66, 0.56, 0.07], ['star', '#ffffff', 0.75, 0.82, 0.07]] },
  'New Zealand': { t: 'solid', c: ['#012169'], o: [['union'], ['star', '#cc142b', 0.75, 0.25, 0.08], ['star', '#cc142b', 0.84, 0.47, 0.08], ['star', '#cc142b', 0.66, 0.5, 0.07], ['star', '#cc142b', 0.75, 0.8, 0.09]] },
  'Israel': { t: 'solid', c: ['#ffffff'], o: [['rect', '#0038b8', 0, 0.1, 1, 0.13], ['rect', '#0038b8', 0, 0.77, 1, 0.13], ['hexagram', '#0038b8', 0.5, 0.5, 0.22]] },
  'Greece': { t: 'h', c: ['#0d5eaf', '#ffffff', '#0d5eaf', '#ffffff', '#0d5eaf', '#ffffff', '#0d5eaf', '#ffffff', '#0d5eaf'], o: [['canton', '#0d5eaf', 0.37, 5 / 9, '#ffffff']] },
  'Portugal': { t: 'v', c: ['#006600', '#ff0000'], w: [2, 3], o: [['disc', '#ffcc00', 0.4, 0.5, 0.21]] },
  'Czechia': { t: 'h', c: ['#ffffff', '#d7141a'], o: [['tri', '#11457e', 0.5]] },
  'Philippines': { t: 'h', c: ['#0038a8', '#ce1126'], o: [['tri', '#ffffff', 0.45], ['disc', '#fcd116', 0.15, 0.5, 0.1]] },
  'Cuba': { t: 'h', c: ['#002a8f', '#ffffff', '#002a8f', '#ffffff', '#002a8f'], o: [['tri', '#cf142b', 0.45], ['star', '#ffffff', 0.15, 0.5, 0.12]] },
  'Kazakhstan': { t: 'solid', c: ['#00afca'], o: [['disc', '#fec50c', 0.5, 0.45, 0.2]] },
  'Ethiopia': { t: 'h', c: ['#078930', '#fcdd09', '#da121a'], o: [['disc', '#0f47af', 0.5, 0.5, 0.22], ['star', '#fcdd09', 0.5, 0.5, 0.15]] },
  'Ghana': { t: 'h', c: ['#ce1126', '#fcd116', '#006b3f'], o: [['star', '#000000', 0.5, 0.5, 0.16]] },
  'Kenya': { t: 'h', c: ['#000000', '#ffffff', '#bb0000', '#ffffff', '#006600'], w: [6, 1, 6, 1, 6], o: [['disc', '#bb0000', 0.5, 0.5, 0.18]] },
  'Somalia': { t: 'solid', c: ['#4189dd'], o: [['star', '#ffffff', 0.5, 0.5, 0.24]] },
  'Morocco': { t: 'solid', c: ['#c1272d'], o: [['star', '#006233', 0.5, 0.5, 0.24]] },
  'Libya': { t: 'h', c: ['#e70013', '#000000', '#239e46'], w: [1, 2, 1], o: [['crescent', '#ffffff', 0.48, 0.5, 0.15, '#000000'], ['star', '#ffffff', 0.57, 0.5, 0.06]] },
  'Afghanistan': { t: 'v', c: ['#000000', '#d32011', '#007a36'] },
  'Mongolia': { t: 'v', c: ['#c4272f', '#015197', '#c4272f'], o: [['disc', '#f9cf02', 0.17, 0.42, 0.09]] },
  'Taiwan': { t: 'solid', c: ['#fe0000'], o: [['canton', '#000095', 0.5, 0.5], ['disc', '#ffffff', 0.25, 0.25, 0.13]] },
  'Myanmar': { t: 'h', c: ['#fecb00', '#34b233', '#ea2839'], o: [['star', '#ffffff', 0.5, 0.55, 0.32]] },
  'Serbia': { t: 'h', c: ['#c6363c', '#0c4076', '#ffffff'] }, 'Croatia': { t: 'h', c: ['#ff0000', '#ffffff', '#171796'] },
  'Slovenia': { t: 'h', c: ['#ffffff', '#005da4', '#ed1c24'] }, 'Slovakia': { t: 'h', c: ['#ffffff', '#0b4ea2', '#ee1c25'] },
  'Belarus': { t: 'h', c: ['#c8313e', '#4aa657'], w: [2, 1] }, 'Azerbaijan': { t: 'h', c: ['#00b5e2', '#ef3340', '#509e2f'] },
  'Uzbekistan': { t: 'h', c: ['#0099b5', '#ffffff', '#1eb53a'] }, 'Tajikistan': { t: 'h', c: ['#cc0000', '#ffffff', '#006600'], w: [2, 3, 2] },
  'Kyrgyzstan': { t: 'solid', c: ['#e8112d'], o: [['disc', '#ffef00', 0.5, 0.5, 0.26]] },
  'Turkmenistan': { t: 'solid', c: ['#00843d'], o: [['rect', '#d22630', 0.1, 0, 0.16, 1]] },
  'Cameroon': { t: 'v', c: ['#007a5e', '#ce1126', '#fcd116'], o: [['star', '#fcd116', 0.5, 0.5, 0.15]] },
  'Senegal': { t: 'v', c: ['#00853f', '#fdef42', '#e31b23'], o: [['star', '#00853f', 0.5, 0.5, 0.15]] },
  'Niger': { t: 'h', c: ['#e05206', '#ffffff', '#0db02b'], o: [['disc', '#e05206', 0.5, 0.5, 0.12]] },
  'Burkina Faso': { t: 'h', c: ['#ef2b2d', '#009e49'], o: [['star', '#fcd116', 0.5, 0.5, 0.17]] },
  'Botswana': { t: 'h', c: ['#75aadb', '#ffffff', '#000000', '#ffffff', '#75aadb'], w: [4, 1, 2, 1, 4] },
  'Lesotho': { t: 'h', c: ['#00209f', '#ffffff', '#009543'] },
  'Madagascar': { t: 'h', c: ['#fc3d32', '#007e3a'], o: [['hoist', '#ffffff', 0.33]] },
  'Cambodia': { t: 'h', c: ['#032ea1', '#e00025', '#032ea1'], w: [1, 2, 1], o: [['rect', '#ffffff', 0.38, 0.38, 0.24, 0.24]] },
  'Paraguay': { t: 'h', c: ['#d52b1e', '#ffffff', '#0038a8'] },
  'Uruguay': { t: 'h', c: ['#ffffff', '#0038a8', '#ffffff', '#0038a8', '#ffffff', '#0038a8', '#ffffff', '#0038a8', '#ffffff'], o: [['canton', '#ffffff', 0.38, 5 / 9], ['disc', '#fcd116', 0.19, 0.28, 0.14]] },
  'Chile': { t: 'h', c: ['#ffffff', '#d52b1e'], o: [['canton', '#0039a6', 0.33, 0.5], ['star', '#ffffff', 0.165, 0.25, 0.12]] },
  'Honduras': { t: 'h', c: ['#0073cf', '#ffffff', '#0073cf'] }, 'El Salvador': { t: 'h', c: ['#0f47af', '#ffffff', '#0f47af'] },
  'Nicaragua': { t: 'h', c: ['#0067c6', '#ffffff', '#0067c6'] }, 'Guatemala': { t: 'v', c: ['#4997d0', '#ffffff', '#4997d0'] },
  'Costa Rica': { t: 'h', c: ['#002b7f', '#ffffff', '#ce1126', '#ffffff', '#002b7f'], w: [1, 1, 2, 1, 1] },
  'Haiti': { t: 'h', c: ['#00209f', '#d21034'] },
  'Suriname': { t: 'h', c: ['#377e3f', '#ffffff', '#b40a2d', '#ffffff', '#377e3f'], w: [2, 1, 4, 1, 2], o: [['star', '#ecc81d', 0.5, 0.5, 0.17]] },
  'Qatar': { t: 'solid', c: ['#8a1538'], o: [['hoist', '#ffffff', 0.3]] },
  'United Arab Emirates': { t: 'h', c: ['#00732f', '#ffffff', '#000000'], o: [['hoist', '#ff0000', 0.26]] },
  'Kuwait': { t: 'h', c: ['#007a3d', '#ffffff', '#ce1126'], o: [['tri', '#000000', 0.25]] },
  'Jordan': { t: 'h', c: ['#000000', '#ffffff', '#007a3d'], o: [['tri', '#ce1126', 0.45], ['star', '#ffffff', 0.15, 0.5, 0.06]] },
  'Palestine': { t: 'h', c: ['#000000', '#ffffff', '#007a3d'], o: [['tri', '#ce1126', 0.4]] },
  'Lebanon': { t: 'h', c: ['#ed1c24', '#ffffff', '#ed1c24'], w: [1, 2, 1], o: [['tree', '#00a651', 0.5, 0.5, 0.22]] },
  'Cyprus': { t: 'solid', c: ['#ffffff'], o: [['disc', '#d57800', 0.5, 0.45, 0.17]] },
  'Albania': { t: 'solid', c: ['#e41e20'], o: [['disc', '#000000', 0.5, 0.5, 0.2]] },
  'Macedonia': { t: 'solid', c: ['#d20000'], o: [['disc', '#ffe600', 0.5, 0.5, 0.2]] },
  'Kosovo': { t: 'solid', c: ['#244aa5'], o: [['disc', '#d0a650', 0.5, 0.52, 0.18]] },
  'Montenegro': { t: 'solid', c: ['#c40308'], o: [['disc', '#d3ae3b', 0.5, 0.5, 0.22]] },
  'Somaliland': { t: 'h', c: ['#006d21', '#ffffff', '#d21034'], o: [['star', '#000000', 0.5, 0.5, 0.11]] },
  'Angola': { t: 'h', c: ['#cc092f', '#000000'], o: [['disc', '#ffcb00', 0.5, 0.5, 0.17]] },
  'Malawi': { t: 'h', c: ['#000000', '#ce1126', '#339e35'], o: [['disc', '#ce1126', 0.5, 0.2, 0.12]] },
  'Uganda': { t: 'h', c: ['#000000', '#fcdc04', '#d90000', '#000000', '#fcdc04', '#d90000'], o: [['disc', '#ffffff', 0.5, 0.5, 0.19]] },
  'Rwanda': { t: 'h', c: ['#00a1de', '#fad201', '#20603d'], w: [2, 1, 1], o: [['disc', '#fad201', 0.8, 0.27, 0.11]] },
  'Gambia': { t: 'h', c: ['#ce1126', '#ffffff', '#0c1c8c', '#ffffff', '#3a7728'], w: [6, 1, 4, 1, 6] },
  'Papua New Guinea': { t: 'solid', c: ['#ce1126'], o: [['diag', '#000000']] },
  'Mauritania': { t: 'solid', c: ['#006233'], o: [['rect', '#d01c1f', 0, 0, 1, 0.15], ['rect', '#d01c1f', 0, 0.85, 1, 0.15], ['star', '#ffc400', 0.5, 0.55, 0.13]] },
  'Benin': { t: 'h', c: ['#fcd116', '#e8112d'], o: [['hoist', '#008751', 0.4]] },
  'Togo': { t: 'h', c: ['#006a4e', '#ffce00', '#006a4e', '#ffce00', '#006a4e'], o: [['canton', '#d21034', 0.4, 0.6], ['star', '#ffffff', 0.2, 0.3, 0.13]] },
  'Guinea-Bissau': { t: 'h', c: ['#fcd116', '#009e49'], o: [['hoist', '#ce1126', 0.33], ['star', '#000000', 0.165, 0.5, 0.1]] },
  'Zambia': { t: 'solid', c: ['#198a00'], o: [['rect', '#de2010', 0.64, 0.42, 0.12, 0.58], ['rect', '#000000', 0.76, 0.42, 0.12, 0.58], ['rect', '#ef7d00', 0.88, 0.42, 0.12, 0.58]] },
  'Zimbabwe': { t: 'h', c: ['#006400', '#ffd200', '#d40000', '#000000', '#d40000', '#ffd200', '#006400'], o: [['tri', '#ffffff', 0.4]] },
  'Mozambique': { t: 'h', c: ['#007168', '#ffffff', '#000000', '#ffffff', '#fce100'], w: [6, 1, 6, 1, 6], o: [['tri', '#d21034', 0.4]] },
  'South Africa': { t: 'h', c: ['#e03c31', '#ffffff', '#007749', '#ffffff', '#001489'], w: [5, 1, 4, 1, 5], o: [['tri', '#ffb612', 0.38], ['tri', '#000000', 0.32]] },
  'Djibouti': { t: 'h', c: ['#6ab2e7', '#12ad2b'], o: [['tri', '#ffffff', 0.4], ['star', '#d7141a', 0.14, 0.5, 0.08]] },
  'S. Sudan': { t: 'h', c: ['#000000', '#ffffff', '#da121a', '#ffffff', '#078930'], w: [6, 1, 6, 1, 6], o: [['tri', '#0f47af', 0.36], ['star', '#fcdd09', 0.12, 0.5, 0.08]] },
  'Dem. Rep. Congo': { t: 'solid', c: ['#007fff'], o: [['star', '#f7d618', 0.16, 0.25, 0.13]] },
  'Eq. Guinea': { t: 'h', c: ['#3e9a00', '#ffffff', '#e32118'], o: [['tri', '#0073ce', 0.25]] },
  'Timor-Leste': { t: 'solid', c: ['#dc241f'], o: [['tri', '#ffc726', 0.5], ['tri', '#000000', 0.33], ['star', '#ffffff', 0.11, 0.5, 0.08]] },
  'Bahamas': { t: 'h', c: ['#00778b', '#ffc72c', '#00778b'], o: [['tri', '#000000', 0.4]] },
  'W. Sahara': { t: 'h', c: ['#000000', '#ffffff', '#007a3d'], o: [['tri', '#c4111b', 0.33]] },
  'Oman': { t: 'h', c: ['#ffffff', '#db161b', '#008000'], o: [['hoist', '#db161b', 0.3]] },
  'Greenland': { t: 'h', c: ['#ffffff', '#d00c33'], o: [['disc', '#d00c33', 0.36, 0.5, 0.28], ['half', '#ffffff', 0.36, 0.5, 0.28]] },
};

const ALLIANCE_COLORS = [
  [217, 164, 65], [77, 143, 214], [200, 85, 61], [87, 167, 115], [155, 111, 208], [209, 107, 165],
  [63, 184, 175], [224, 123, 57], [138, 165, 60], [92, 107, 192], [190, 70, 110], [70, 160, 200],
];

// ---------------------------------------------------------------------------
// Colour helpers
// ---------------------------------------------------------------------------
export function hexToRgb(h) {
  const v = parseInt(h.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}
export function rgbToHex(c) {
  return '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function hslToRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255].map((v) => Math.round(v));
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  let h;
  if (mx === r) h = (g - b) / d + (g < b ? 6 : 0); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  return [h * 60, s, l];
}
function colorDist(a, b) {
  const rm = (a[0] + b[0]) / 2;
  const dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2];
  return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db);
}
let PALETTE = null;
function palette() {
  if (PALETTE) return PALETTE;
  PALETTE = [];
  const variants = [[0.34, 0.6], [0.4, 0.52], [0.28, 0.68], [0.36, 0.46]];
  for (let h = 0; h < 360; h += 12) for (const [s, l] of variants) PALETTE.push(hslToRgb(h, s, l));
  return PALETTE;
}
function pickDistinct(game, avoid, rng, bias = null) {
  const pal = palette();
  let best = pal[0], bestScore = -1;
  for (let k = 0; k < pal.length; k++) {
    const c = pal[k];
    let m = 999;
    for (const a of avoid) m = Math.min(m, colorDist(c, a));
    if (bias) m += Math.max(0, 120 - colorDist(c, bias)) * 0.2;
    const score = m + rng() * 40;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  return best.slice();
}

// ---------------------------------------------------------------------------
// Flags (inline SVG, no emoji)
// ---------------------------------------------------------------------------
function starPath(cx, cy, r) {
  let d = '';
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.42 : r;
    d += (k ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(2) + ',' + (cy + Math.sin(a) * rr).toFixed(2);
  }
  return d + 'Z';
}
const UNION = '<rect width="30" height="20" fill="#012169"/><path d="M0,0L30,20M30,0L0,20" stroke="#fff" stroke-width="4"/><path d="M0,0L30,20M30,0L0,20" stroke="#c8102e" stroke-width="1.5"/><path d="M15,0V20M0,10H30" stroke="#fff" stroke-width="6"/><path d="M15,0V20M0,10H30" stroke="#c8102e" stroke-width="3.4"/>';
const LEAF = 'M15,4.2L16.2,6.6L17.6,6L17.2,9L19.6,7.6L20.2,8.8L22,8.4L21.2,10.8L22.4,11.4L18.6,14L19,15.4L15.4,14.8L15.4,17L14.6,17L14.6,14.8L11,15.4L11.4,14L7.6,11.4L8.8,10.8L8,8.4L9.8,8.8L10.4,7.6L12.8,9L12.4,6L13.8,6.6Z';

export function flagSVG(nation, w = 30, h = 20) {
  const spec = nation.flag || generatedFlag(nation);
  let s = '';
  const W = 30, H = 20;
  if (spec.t === 'uk') s += UNION;
  else if (spec.t === 'stripes') {
    const n = spec.n, sh = H / n;
    for (let k = 0; k < n; k++) s += `<rect y="${(k * sh).toFixed(3)}" width="30" height="${(sh + 0.05).toFixed(3)}" fill="${spec.c[k % 2]}"/>`;
    s += `<rect width="${W * spec.cw}" height="${(H * spec.ch).toFixed(3)}" fill="${spec.canton}"/>`;
    if (spec.dots) for (let yy = 0; yy < 4; yy++) for (let xx = 0; xx < 5; xx++) s += `<circle cx="${1.3 + xx * 2.3 + (yy % 2) * 1.1}" cy="${1.4 + yy * 2.5}" r="0.5" fill="${spec.dots}"/>`;
  } else if (spec.t === 'solid') s += `<rect width="30" height="20" fill="${spec.c[0]}"/>`;
  else {
    const ws = spec.w || spec.c.map(() => 1);
    const tot = ws.reduce((a, b) => a + b, 0);
    let acc = 0;
    spec.c.forEach((col, k) => {
      const a = acc / tot, b = (acc + ws[k]) / tot;
      acc += ws[k];
      if (spec.t === 'h') s += `<rect y="${(a * H).toFixed(3)}" width="30" height="${((b - a) * H + 0.05).toFixed(3)}" fill="${col}"/>`;
      else s += `<rect x="${(a * W).toFixed(3)}" width="${((b - a) * W + 0.05).toFixed(3)}" height="20" fill="${col}"/>`;
    });
  }
  for (const o of spec.o || []) {
    const [k, c] = o;
    if (k === 'disc') s += `<circle cx="${o[2] * W}" cy="${o[3] * H}" r="${o[4] * H}" fill="${c}"/>`;
    else if (k === 'ring') s += `<circle cx="${o[2] * W}" cy="${o[3] * H}" r="${o[4] * H}" fill="none" stroke="${c}" stroke-width="0.9"/>`;
    else if (k === 'half') s += `<path d="M${o[2] * W - o[4] * H},${o[3] * H}A${o[4] * H},${o[4] * H} 0 0 0 ${o[2] * W + o[4] * H},${o[3] * H}Z" fill="${c}"/>`;
    else if (k === 'star') s += `<path d="${starPath(o[2] * W, o[3] * H, o[4] * H)}" fill="${c}"/>`;
    else if (k === 'tri') s += `<path d="M0,0L${o[2] * W},10L0,20Z" fill="${c}"/>`;
    else if (k === 'hoist') s += `<rect width="${o[2] * W}" height="20" fill="${c}"/>`;
    else if (k === 'rect') s += `<rect x="${o[2] * W}" y="${o[3] * H}" width="${o[4] * W}" height="${o[5] * H}" fill="${c}"/>`;
    else if (k === 'canton') {
      s += `<rect width="${o[2] * W}" height="${(o[3] * H).toFixed(3)}" fill="${c}"/>`;
      if (o[4]) { const cw = o[2] * W, ch = o[3] * H; s += `<path d="M${cw / 2},0V${ch}M0,${ch / 2}H${cw}" stroke="${o[4]}" stroke-width="${(ch / 5).toFixed(2)}"/>`; }
    } else if (k === 'nordic') s += `<path d="M10.8,0V20M0,10H30" stroke="${c}" stroke-width="${o[2] * H}"/>`;
    else if (k === 'cross') s += `<path d="M15,0V20M0,10H30" stroke="${c}" stroke-width="${o[2] * H}"/>`;
    else if (k === 'plus') { const L = o[2] * H, T = o[3] * H; s += `<path d="M15,${10 - L / 2}V${10 + L / 2}M${15 - L / 2},10H${15 + L / 2}" stroke="${c}" stroke-width="${T}"/>`; }
    else if (k === 'crescent') { const cx = o[2] * W, cy = o[3] * H, r = o[4] * H; s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx + r * 0.3}" cy="${cy}" r="${r * 0.8}" fill="${o[5]}"/>`; }
    else if (k === 'diamond') s += `<path d="M2.6,10L15,2.2L27.4,10L15,17.8Z" fill="${c}"/>`;
    else if (k === 'leaf') s += `<path d="${LEAF}" fill="${c}"/>`;
    else if (k === 'union') s += `<g transform="scale(0.5)">${UNION}</g>`;
    else if (k === 'diag') s += `<path d="M0,0L30,20L0,20Z" fill="${c}"/>`;
    else if (k === 'hexagram') { const cx = o[2] * W, cy = o[3] * H, r = o[4] * H; const tri = (rot) => [0, 1, 2].map((q) => { const a = rot + (q * 2 * Math.PI) / 3; return `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`; }).join(' '); s += `<polygon points="${tri(-Math.PI / 2)}" fill="none" stroke="${c}" stroke-width="0.9"/><polygon points="${tri(Math.PI / 2)}" fill="none" stroke="${c}" stroke-width="0.9"/>`; }
    else if (k === 'tree') { const cx = o[2] * W, cy = o[3] * H, r = o[4] * H; s += `<path d="M${cx},${cy - r}L${cx + r},${cy + r * 0.7}L${cx - r},${cy + r * 0.7}Z" fill="${c}"/>`; }
  }
  return `<svg viewBox="0 0 30 20" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}

function generatedFlag(n) {
  const base = n.color;
  const dark = base.map((v) => v * 0.55);
  const light = base.map((v) => v + (255 - v) * 0.7);
  const seed = (n.id * 2654435761) >>> 0;
  const style = seed % 4;
  const c1 = rgbToHex(base), c2 = rgbToHex(dark), c3 = rgbToHex(light);
  if (style === 0) return { t: 'h', c: [c2, c1, c2], w: [1, 2, 1], o: [['star', c3, 0.5, 0.5, 0.2]] };
  if (style === 1) return { t: 'v', c: [c1, c3, c2] };
  if (style === 2) return { t: 'solid', c: [c1], o: [['nordic', c3, 0.2]] };
  return { t: 'h', c: [c3, c1], o: [['tri', c2, 0.4]] };
}

// ---------------------------------------------------------------------------
// Nation objects
// ---------------------------------------------------------------------------
export function newNation(game, props) {
  const n = {
    id: game.nations.length,
    name: props.name, short: props.short || props.name, territory: props.territory || null,
    color: props.color || [150, 150, 150], flag: props.flag || null,
    capital: -1, capitalName: '', capInfo: props.capInfo || null, homeCapital: -1,
    cells: 0, coreCells: 0, peakCells: 0, homeSize: 0, foundCells: 0,
    alive: true, isRebel: !!props.isRebel, founded: game.day,
    strength: 1, aggression: props.aggression ?? 0.2 + game.rng() * 0.6,
    manpower: 0, maxManpower: 1, stability: 72,
    gold: props.gold ?? 0, oil: props.oil ?? 0, oilCells: 0, blockadeLoss: 0, navy: { d: 0, b: 0, t: 0 },
    warDamage: 0, air: { f: 0, b: 0, p: 0 },
    era: props.era ?? 0, research: props.research ?? 0, nukes: 0, puppetSince: -1,
    alliance: null, overlord: -1,
    enemies: new Set(), neighbors: new Map(), front: 0,
    nextThink: game.day + game.rng() * THINK_DAYS, capitalLostDay: -99999, warCooldown: game.day + 30 + game.rng() * 240,
    label: null, lastCaptor: -1, annexLogged: false,
  };
  game.nations.push(n);
  return n;
}

export function coreOf(n) { return Math.min(n.cells, n.coreCells + (n.isRebel || !n.territory ? n.foundCells : 0)); }

// Gold pays for ports, airbases, ships, planes and nukes; Oil (from oil fields, plus a trickle
// everywhere) fuels them. Naval blockades and strategic bombing (warDamage) cut both, and a
// puppet state hands 35% of its income to its overlord as tribute.
export const TRIBUTE = 0.35;
function updateEconomy(game, n, days) {
  const core = coreOf(n);
  let goldInc = (core * 0.06 + (n.cells - core) * 0.03) * (0.6 + n.stability / 250) * (1 - n.blockadeLoss) * (1 - n.warDamage);
  let oilInc = (n.oilCells * 1.1 + n.cells * 0.006) * (1 - n.blockadeLoss * 0.8) * Math.max(0, 1 - n.warDamage * 1.2);
  n.goldIncome = goldInc;
  if (n.overlord >= 0) {
    const o = game.nations[n.overlord];
    if (o && o.alive) {
      o.gold = Math.min(o.gold + goldInc * TRIBUTE * days, 4000 + o.cells * 12);
      o.oil = Math.min(o.oil + oilInc * TRIBUTE * days, 1500 + o.oilCells * 30);
      goldInc *= 1 - TRIBUTE;
      oilInc *= 1 - TRIBUTE;
    }
  }
  n.gold = Math.min(n.gold + goldInc * days, 4000 + n.cells * 12);
  n.oil = Math.min(n.oil + oilInc * days, 1500 + n.oilCells * 30);
  if (n.warDamage > 0) n.warDamage = Math.max(0, n.warDamage - 0.004 * days);
}

export function recomputeMax(n) {
  const core = coreOf(n);
  n.maxManpower = Math.max(200, (core + (n.cells - core) * 0.35) * 120 * n.strength * (0.55 + n.stability / 220));
}

export function createNations(game, world) {
  const { owner } = game;
  const byName = new Map();
  world.territories.forEach((t) => {
    const n = newNation(game, {
      name: DISPLAY_NAMES[t.name] || t.name,
      short: SHORT_NAMES[t.name] || DISPLAY_NAMES[t.name] || t.name,
      territory: t.name, flag: FLAGS[t.name] || null, capInfo: CAPITALS[t.name] || null,
    });
    byName.set(t.name, n);
  });
  for (const [dep, sov] of Object.entries(DEPENDENCIES)) {
    const d = byName.get(dep), s = byName.get(sov);
    if (!d || !s) continue;
    for (let i = 0; i < GRID_N; i++) if (owner[i] === d.id) owner[i] = s.id;
    d.alive = false;
  }
  recount(game);
  for (const n of game.nations) {
    n.homeSize = n.coreCells;
    if (n.capInfo) n.homeCapital = cellOf(n.capInfo[2], n.capInfo[1]);
    if (n.alive) assignCapital(game, n);
  }
  assignInitialColors(game);
  for (const n of game.nations) {
    recomputeMax(n);
    n.manpower = n.maxManpower * (0.8 + game.rng() * 0.2);
    n.peakCells = n.cells;
    n.gold = 100 + n.cells * 1.5;
    n.oil = 30 + n.oilCells * 10;
  }
}

export function recount(game) {
  for (const n of game.nations) { n.cells = 0; n.coreCells = 0; n.oilCells = 0; }
  const { owner, origin, nations, oil } = game;
  for (let i = 0; i < GRID_N; i++) {
    const o = owner[i];
    if (o >= NATION_LIMIT) continue;
    nations[o].cells++;
    if (origin[i] === o) nations[o].coreCells++;
    if (oil && oil[i]) nations[o].oilCells++;
  }
}

function nearestOwned(game, cell, id, maxR) {
  if (cell < 0) return -1;
  const { owner } = game;
  if (owner[cell] === id) return cell;
  const cx = cell % GRID_W, cy = (cell / GRID_W) | 0;
  for (let r = 1; r <= maxR; r++) {
    let best = -1, bd = 1e9;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) continue;
        const i = y * GRID_W + x;
        if (owner[i] === id) { const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
      }
    }
    if (best >= 0) return best;
  }
  return -1;
}

export function centralCell(game, id, filter = null) {
  const { owner } = game;
  let sx = 0, sy = 0, c = 0;
  for (let i = 0; i < GRID_N; i++) if (owner[i] === id && (!filter || filter(i))) { sx += i % GRID_W; sy += (i / GRID_W) | 0; c++; }
  if (!c) return -1;
  const mx = sx / c, my = sy / c;
  let best = -1, bd = 1e18;
  for (let i = 0; i < GRID_N; i++) {
    if (owner[i] !== id || (filter && !filter(i))) continue;
    const dx = (i % GRID_W) - mx, dy = ((i / GRID_W) | 0) - my;
    const d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}

function assignCapital(game, n) {
  let c = -1;
  if (n.homeCapital >= 0) c = nearestOwned(game, n.homeCapital, n.id, 14);
  if (c >= 0) { n.capital = c; n.capitalName = n.capInfo ? n.capInfo[0] : ''; return; }
  n.capital = centralCell(game, n.id);
  n.capitalName = n.capInfo && n.capital >= 0 ? n.capInfo[0] : '';
}

function assignInitialColors(game) {
  const { owner, nations } = game;
  const adj = nations.map(() => new Set());
  for (let i = 0; i < GRID_N; i++) {
    const a = owner[i];
    if (a >= NATION_LIMIT) continue;
    const x = i % GRID_W, y = (i / GRID_W) | 0;
    for (const [dx, dy] of [[1, 0], [0, 1], [2, 0], [0, 2], [1, 1], [-1, 1], [3, 0], [0, 3]]) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= GRID_W || yy >= GRID_H) continue;
      const b = owner[yy * GRID_W + xx];
      if (b < NATION_LIMIT && b !== a) { adj[a].add(b); adj[b].add(a); }
    }
  }
  const done = new Set();
  for (const n of nations) {
    if (n.territory && COLOR_HINTS[n.territory]) { n.color = hexToRgb(COLOR_HINTS[n.territory]); done.add(n.id); }
  }
  const order = nations.filter((n) => !done.has(n.id)).sort((a, b) => b.cells - a.cells);
  for (const n of order) {
    const avoid = [];
    for (const m of adj[n.id]) if (done.has(m)) avoid.push(nations[m].color);
    n.color = pickDistinct(game, avoid.length ? avoid : [[22, 44, 70]], game.rng);
    done.add(n.id);
  }
}

// ---------------------------------------------------------------------------
// Logging
// ---------------------------------------------------------------------------
export function log(game, text, type = 'info', ids = []) {
  const entry = { day: game.day, date: formatDate(game.day), text, type, ids };
  game.history.push(entry);
  if (game.history.length > 400) game.history.shift();
  game.emit('log', entry);
  return entry;
}

// ---------------------------------------------------------------------------
// Wars
// ---------------------------------------------------------------------------
export function pairKey(a, b) { return a < b ? a * 65536 + b : b * 65536 + a; }
export function getWar(game, a, b) { return game.wars.get(pairKey(a, b)); }
export function isAllied(game, a, b) {
  const A = game.nations[a], B = game.nations[b];
  if (A.overlord === b || B.overlord === a) return true;
  if (A.overlord >= 0 && A.overlord === B.overlord) return true;
  return !!(A.alliance && A.alliance === B.alliance);
}
export function isTruce(game, a, b) { return (game.truces.get(pairKey(a, b)) || -1) > game.day; }

export function declareWar(game, a, b, reason = 'border', leader = null) {
  if (a === b) return null;
  const na = game.nations[a], nb = game.nations[b];
  if (!na || !nb || !na.alive || !nb.alive) return null;
  const key = pairKey(a, b);
  if (game.wars.has(key)) return game.wars.get(key);
  if (game.runHook('beforeWar', na, nb, reason) === false) return null;
  if (na.alliance && na.alliance === nb.alliance) {
    log(game, `${na.name} betrays the ${na.alliance.name}`, 'alliance', [a]);
    leaveAlliance(game, na, true);
  }
  if (nb.overlord === a || na.overlord === b) {
    const puppet = nb.overlord === a ? nb : na;
    puppet.overlord = -1;
    game.requestRepaint();
  }
  const war = {
    key, a, b, start: game.day, startA: na.cells, startB: nb.cells,
    gainA: 0, gainB: 0, lastCapture: game.day, leader: leader ?? key, reason, exA: 0, exB: 0,
  };
  game.wars.set(key, war);
  na.enemies.add(b); nb.enemies.add(a);
  game.truces.delete(key);
  if (leader === null) {
    const verb = reason === 'god' ? 'is ordered to declare war on' : reason === 'naval' ? 'opens an overseas war against'
      : reason === 'revolt' ? 'fights for independence from' : reason === 'independence' ? 'throws off its puppet chains and declares independence from'
      : reason === 'coalition' ? 'leads its coalition to war against' : 'declares war on';
    if (reason !== 'revolt' && reason !== 'silent') log(game, `${na.name} ${verb} ${nb.name}`, 'war', [a, b]);
    callAllies(game, war);
  } else if (reason === 'alliance') {
    log(game, `${na.name} joins the war against ${nb.name}`, 'war', [a, b]);
  }
  game.emit('war', war);
  return war;
}

function callAllies(game, war) {
  const { nations } = game;
  const na = nations[war.a], nb = nations[war.b];
  const defenders = new Set();
  if (nb.alliance) for (const m of nb.alliance.members) defenders.add(m);
  for (const n of nations) if (n.alive && n.overlord === nb.id) defenders.add(n.id);
  if (nb.overlord >= 0) defenders.add(nb.overlord);
  defenders.delete(nb.id); defenders.delete(na.id);
  for (const d of defenders) {
    if (isAllied(game, d, na.id)) continue;
    const bound = nations[d].overlord === nb.id || nb.overlord === d;
    if (bound || game.rng() < 0.88) declareWar(game, d, na.id, 'alliance', war.key);
  }
  const attackers = new Set();
  if (na.alliance) for (const m of na.alliance.members) attackers.add(m);
  for (const n of nations) if (n.alive && n.overlord === na.id) attackers.add(n.id);
  attackers.delete(na.id); attackers.delete(nb.id);
  for (const m of attackers) {
    if (isAllied(game, m, nb.id) || isTruce(game, m, nb.id)) continue;
    const borders = nations[m].neighbors.has(nb.id);
    const coalition = na.alliance && na.alliance.coalition === nb.id;
    if (nations[m].overlord === na.id || coalition || game.rng() < (borders ? 0.6 : 0.2)) declareWar(game, m, nb.id, 'alliance', war.key);
  }
}

export function makePeace(game, a, b, kind = 'white', quiet = false) {
  const war = getWar(game, a, b);
  if (!war) return false;
  endWar(game, war, kind, quiet);
  if (war.leader === war.key) {
    for (const w of [...game.wars.values()]) if (w.leader === war.key) endWar(game, w, kind, true);
  }
  return true;
}

// Side wars dragged in by alliances, and wars where nobody ever took a cell, end without a
// headline so the history log stays readable.
function quietPeace(war, kind) {
  if (kind.startsWith('capitulate')) return false;
  return war.leader !== war.key || (war.gainA === 0 && war.gainB === 0);
}

function endWar(game, war, kind, quiet) {
  if (!game.wars.has(war.key)) return;
  game.wars.delete(war.key);
  const na = game.nations[war.a], nb = game.nations[war.b];
  na.enemies.delete(war.b); nb.enemies.delete(war.a);
  if (na.alive && nb.alive) game.truces.set(war.key, game.day + TRUCE_DAYS);
  na.warCooldown = Math.max(na.warCooldown, game.day + 150 + game.rng() * 220);
  nb.warCooldown = Math.max(nb.warCooldown, game.day + 150 + game.rng() * 220);
  if (!quiet && na.alive && nb.alive) {
    let text;
    const city = (game.rng() < 0.5 ? na.capitalName || nb.capitalName : nb.capitalName || na.capitalName) || 'the Front';
    if (kind === 'capitulate-a') text = `${na.name} capitulates to ${nb.name}`;
    else if (kind === 'capitulate-b') text = `${nb.name} capitulates to ${na.name}`;
    else if (kind === 'stalemate') text = `Bled dry by stalemate, ${na.name} and ${nb.name} sign the Treaty of ${city}`;
    else if (kind === 'treaty') text = `${na.name} and ${nb.name} sign the Treaty of ${city}, freezing the front line`;
    else if (kind === 'god') text = `Peace is imposed between ${na.name} and ${nb.name}`;
    else if (kind === 'puppet') text = '';
    else text = `Exhausted, ${na.name} and ${nb.name} agree to a negotiated peace in ${city}`;
    if (text) log(game, text, 'peace', [war.a, war.b]);
  }
  game.emit('peace', { war, kind });
}

function exhaustion(game, n, war, side) {
  const start = side === 'a' ? war.startA : war.startB;
  const gainSelf = side === 'a' ? war.gainA : war.gainB;
  const gainOther = side === 'a' ? war.gainB : war.gainA;
  const lostFrac = Math.max(0, gainOther - gainSelf) / Math.max(12, start);
  const mpLoss = 1 - Math.min(1, n.manpower / Math.max(1, n.maxManpower));
  const years = (game.day - war.start) / 365;
  return Math.max(0, Math.min(100, mpLoss * 58 + lostFrac * 150 + years * 9));
}

function evaluateWars(game) {
  for (const war of [...game.wars.values()]) {
    if (!game.wars.has(war.key)) continue;
    const na = game.nations[war.a], nb = game.nations[war.b];
    if (!na.alive || !nb.alive) { endWar(game, war, 'white', true); continue; }
    war.exA = exhaustion(game, na, war, 'a');
    war.exB = exhaustion(game, nb, war, 'b');
    const age = game.day - war.start;
    if (age < 20) continue;
    const idle = game.day - war.lastCapture;
    let kind = null;
    // A long, bloody war where the front barely moved ends in a negotiated treaty that keeps
    // whatever each side holds, instead of grinding on to total extinction.
    const net = Math.abs(war.gainA - war.gainB);
    const base = Math.max(12, Math.min(war.startA, war.startB));
    if (war.exA > 80 && war.exB < 60) kind = 'capitulate-a';
    else if (war.exB > 80 && war.exA < 60) kind = 'capitulate-b';
    else if (age < 60) continue;
    else if (age > 240 && net < base * 0.06 && war.exA > 40 && war.exB > 40) kind = 'treaty';
    else if (war.exA > 68 && war.exB > 68) kind = 'white';
    else if (idle > 160) kind = 'stalemate';
    if (!kind) continue;
    if (kind.startsWith('capitulate')) {
      const loser = kind === 'capitulate-a' ? na : nb, winner = kind === 'capitulate-a' ? nb : na;
      if (game.runHook('capitulation', winner, loser, war)) continue;
    } else if (game.runHook('peaceDeal', na, nb, war, kind)) continue;
    makePeace(game, war.a, war.b, kind, quietPeace(war, kind));
  }
}

// ---------------------------------------------------------------------------
// Alliances
// ---------------------------------------------------------------------------
function regionOf(n) {
  if (n.capital < 0) return 'Grand';
  const [lon, lat] = cellLonLat(n.capital);
  const R = [
    ['Baltic', 53, 61, 20, 31], ['Nordic', 55, 72, -25, 32], ['Iberian', 35, 44.5, -10, 4], ['Alpine', 45, 48.6, 6, 17],
    ['Atlantic', 49, 61, -11, -1], ['Western', 43, 55, -5, 10], ['Carpathian', 47, 51, 17, 27], ['Balkan', 39, 46, 13, 30],
    ['Danubian', 43, 49, 16, 30], ['Slavic', 46, 62, 23, 45], ['Caucasian', 38, 44, 40, 50], ['Levantine', 29, 37.5, 34, 39],
    ['Mediterranean', 30, 43, -6, 36], ['Gulf', 22, 30.5, 46, 57], ['Persian', 25, 40, 44, 63], ['Arabian', 12, 32, 34, 60],
    ['Maghreb', 27, 38, -17, 12], ['Nile', 3, 32, 24, 38], ['Sahel', 8, 27, -18, 24], ['Horn', -2, 18, 38, 52],
    ['Guinean', -1, 10, -15, 12], ['Great Lakes', -10, 4, 28.5, 42], ['Congolese', -10, 8, 10, 32], ['Zambezi', -36, -10, 10, 52],
    ['Siberian', 50, 80, 60, 180], ['Steppe', 37, 56, 50, 88], ['Mongol', 41, 52, 87, 122], ['Himalayan', 26, 36, 70, 97],
    ['Indus', 23, 37, 60, 78], ['Indian', 5, 30, 68, 92], ['Pacific Rim', 30, 46, 124, 146], ['Celestial', 18, 42, 97, 125],
    ['Mekong', 8, 24, 96, 110], ['Nusantara', -11, 8, 94, 128], ['Melanesian', -25, 0, 128, 180], ['Austral', -50, -25, 110, 180],
    ['Central American', 7, 19, -93, -77], ['Caribbean', 10, 27, -86, -59], ['Mesoamerican', 14, 33, -118, -86],
    ['Andean', -45, 12, -82, -64], ['Platine', -40, -20, -65, -45], ['Amazonian', -20, 7, -65, -34], ['North American', 25, 75, -170, -50],
  ];
  for (const [name, la0, la1, lo0, lo1] of R) if (lat >= la0 && lat <= la1 && lon >= lo0 && lon <= lo1) return name;
  return 'Grand';
}

function allianceName(game, a, b) {
  const R = regionOf(a);
  const capA = a.capitalName || a.short, capB = b.capitalName || b.short;
  const pick = (arr) => arr[Math.floor(game.rng() * arr.length)];
  const options = [
    `${R} Pact`, `${R} Entente`, `${R} Accord`, `${R} Concord`, `${R} League`, `${R} Coalition`,
    `${R} Defense Treaty`, `${R} Union`, `Treaty of ${capA}`, `${capA} Pact`, `League of ${capA}`, `${capA}–${capB} Axis`,
  ];
  for (let tries = 0; tries < 12; tries++) {
    const name = pick(options);
    if (!game.alliances.some((x) => x.name === name)) return name;
  }
  const ord = ['Second', 'Third', 'Fourth', 'Fifth', 'New'];
  return `${pick(ord)} ${pick(options)}`;
}

export function createAlliance(game, a, b) {
  if (a.alliance || b.alliance) return null;
  const al = {
    id: game.allianceSeq++, name: allianceName(game, a, b),
    color: ALLIANCE_COLORS[game.allianceSeq % ALLIANCE_COLORS.length].slice(),
    members: new Set([a.id, b.id]), founded: game.day, founder: a.id,
  };
  game.alliances.push(al);
  a.alliance = al; b.alliance = al;
  log(game, `${a.name} and ${b.name} found the ${al.name}`, 'alliance', [a.id, b.id]);
  game.emit('alliance', { type: 'create', alliance: al });
  game.requestRepaint('alliance');
  return al;
}

export function joinAlliance(game, al, n) {
  if (n.alliance || al.members.size >= MAX_ALLIANCE) return false;
  for (const m of al.members) if (game.nations[m].enemies.has(n.id)) return false;
  al.members.add(n.id);
  n.alliance = al;
  log(game, `${n.name} joins the ${al.name}`, 'alliance', [n.id]);
  game.emit('alliance', { type: 'join', alliance: al, nation: n });
  game.requestRepaint('alliance');
  return true;
}

export function leaveAlliance(game, n, quiet = false) {
  const al = n.alliance;
  if (!al) return;
  al.members.delete(n.id);
  n.alliance = null;
  if (!quiet && n.alive) log(game, `${n.name} leaves the ${al.name}`, 'alliance', [n.id]);
  if (al.members.size < 2) dissolveAlliance(game, al);
  game.requestRepaint('alliance');
}

// Several members at once, custom name (used for anti-blob coalitions). Members leave their
// previous alliances.
export function formAlliance(game, members, name, extra = {}) {
  const list = members.filter((n) => n && n.alive && n.overlord < 0);
  if (list.length < 2) return null;
  for (const n of list) if (n.alliance) leaveAlliance(game, n, true);
  const al = {
    id: game.allianceSeq++, name,
    color: (extra.color || ALLIANCE_COLORS[game.allianceSeq % ALLIANCE_COLORS.length]).slice(),
    members: new Set(list.map((n) => n.id)), founded: game.day, founder: list[0].id, ...extra,
  };
  game.alliances.push(al);
  for (const n of list) n.alliance = al;
  game.emit('alliance', { type: 'create', alliance: al });
  game.requestRepaint('alliance');
  return al;
}

export function dissolveAlliance(game, al) {
  for (const m of al.members) game.nations[m].alliance = null;
  al.members.clear();
  const i = game.alliances.indexOf(al);
  if (i >= 0) game.alliances.splice(i, 1);
  log(game, `The ${al.name} is dissolved`, 'alliance', []);
  game.emit('alliance', { type: 'dissolve', alliance: al });
}

function power(game, n) { return n.manpower + 1; }
function blocPower(game, n) {
  let p = power(game, n);
  if (n.alliance) for (const m of n.alliance.members) if (m !== n.id) p += power(game, game.nations[m]) * 0.45;
  return p;
}

function considerAlliance(game, n) {
  if (n.overlord >= 0) return;
  const { nations } = game;
  let threat = null, tr = 0;
  for (const [id, contact] of n.neighbors) {
    if (contact < 2) continue;
    const t = nations[id];
    if (!t.alive || isAllied(game, n.id, id)) continue;
    const r = blocPower(game, t) / blocPower(game, n);
    if (r > tr) { tr = r; threat = t; }
  }
  if (!threat || tr < 1.5 || game.rng() > 0.13) return;
  if (n.alliance && n.alliance.members.size >= MAX_ALLIANCE) return;
  const cands = new Set([...n.neighbors.keys(), ...threat.neighbors.keys()]);
  let best = null, bestScore = 0;
  for (const id of cands) {
    if (id === n.id || id === threat.id) continue;
    const c = nations[id];
    if (!c.alive || c.overlord >= 0 || n.enemies.has(id) || isAllied(game, id, threat.id) || isAllied(game, id, n.id)) continue;
    if (c.alliance && n.alliance) continue;
    if (c.alliance && c.alliance.members.size >= MAX_ALLIANCE) continue;
    let score = Math.log10(power(game, c) + 10);
    if (threat.neighbors.has(id)) score *= 1.5;
    if (n.neighbors.has(id)) score *= 1.25;
    if (c.enemies.has(threat.id)) score *= 1.6;
    score *= 0.6 + game.rng() * 0.8;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  if (!best) return;
  if (best.alliance && !n.alliance) joinAlliance(game, best.alliance, n);
  else if (n.alliance && !best.alliance) joinAlliance(game, n.alliance, best);
  else if (!n.alliance && !best.alliance) createAlliance(game, n, best);
}

// ---------------------------------------------------------------------------
// War AI
// ---------------------------------------------------------------------------
function considerWar(game, n) {
  if (n.overlord >= 0) return;
  const maxWars = n.cells > 900 ? 2 : 1;
  if (n.enemies.size >= maxWars || game.day < n.warCooldown) return;
  if (n.manpower < n.maxManpower * 0.6 || n.stability < 32) return;
  const { nations } = game;
  let best = null, bestScore = 0;
  const myP = blocPower(game, n);
  for (const [id, contact] of n.neighbors) {
    if (contact < 2) continue;
    const t = nations[id];
    if (!t.alive || n.enemies.has(id) || isAllied(game, n.id, id) || isTruce(game, n.id, id)) continue;
    let score = myP / blocPower(game, t);
    if (t.enemies.size) score *= 1.3;
    if (t.stability < 35) score *= 1.2;
    if (t.territory && n.territory && t.cells < n.cells * 0.12) score *= 1.15;
    score *= 0.55 + n.aggression;
    if (score > bestScore) { bestScore = score; best = t; }
  }
  if (best && bestScore > 1.5 && game.rng() < 0.022 + n.aggression * 0.05) declareWar(game, n.id, best.id, 'border');
}

// ---------------------------------------------------------------------------
// Stability, revolts, liberation, civil war
// ---------------------------------------------------------------------------
function updateStability(game, n) {
  const core = Math.max(coreOf(n), 1);
  const nonCore = n.cells - core;
  const over = nonCore / Math.max(core, 15);
  let target = 80 - Math.min(50, over * 28) - Math.min(25, n.cells / 350);
  let maxEx = 0;
  for (const e of n.enemies) {
    const w = getWar(game, n.id, e);
    if (w) maxEx = Math.max(maxEx, w.a === n.id ? w.exA : w.exB);
  }
  target -= maxEx * 0.28;
  if (game.day - n.capitalLostDay < 400) target -= 22;
  if (n.overlord >= 0) target -= 4;
  target = Math.max(0, Math.min(96, target));
  n.stability += (target - n.stability) * 0.14;
}

function foreignCores(game, n) {
  const { owner, origin, nations } = game;
  const m = new Map();
  for (let i = 0; i < GRID_N; i++) {
    if (owner[i] !== n.id) continue;
    const o = origin[i];
    if (o === n.id || o >= nations.length) continue;
    m.set(o, (m.get(o) || 0) + 1);
  }
  return m;
}

function transferCells(game, from, to, test) {
  const { owner } = game;
  let moved = 0;
  game.scriptedTransfer = true;
  for (let i = 0; i < GRID_N; i++) if (owner[i] === from && test(i)) { game.setOwner(i, to, -1); moved++; }
  game.scriptedTransfer = false;
  return moved;
}

function reviveNation(game, t) {
  t.alive = true;
  t.enemies = new Set(); t.neighbors = new Map();
  t.alliance = null; t.overlord = -1;
  t.stability = 64; t.strength = 1; t.capitalLostDay = -99999;
  t.annexLogged = false; t.lastCaptor = -1;
  t.founded = game.day; t.nextThink = game.day + THINK_DAYS;
  t.gold = 150; t.oil = 20; t.blockadeLoss = 0; t.navy = { d: 0, b: 0, t: 0 };
  t.warDamage = 0; t.air = { f: 0, b: 0, p: 0 };
}

export function liberate(game, parent, territoryId, opts = {}) {
  const t = game.nations[territoryId];
  if (!t || t.id === parent.id) return false;
  const { origin } = game;
  const before = parent.cells;
  const wasAlive = t.alive;
  if (!wasAlive) { reviveNation(game, t); t.era = Math.max(t.era, parent.era); t.research = Math.max(t.research, parent.research * 0.8); }
  const moved = transferCells(game, parent.id, t.id, (i) => origin[i] === t.id);
  if (!moved) { if (!wasAlive) t.alive = false; return false; }
  if (!wasAlive) {
    assignCapital(game, t);
    recomputeMax(t);
    t.manpower = t.maxManpower * 0.85;
    t.peakCells = Math.max(t.peakCells, t.cells);
  } else {
    recomputeMax(t);
    t.manpower += Math.min(t.maxManpower, moved * 70);
  }
  parent.manpower *= Math.max(0.3, 1 - (moved / Math.max(1, before)) * 0.9);
  parent.stability = Math.min(90, parent.stability + 16);
  ensureCapital(game, parent);
  const text = wasAlive
    ? `${t.short} lands rise up against ${parent.name} and rejoin ${t.name}`
    : `${t.name} rises up and declares independence from ${parent.name}`;
  if (!opts.quiet) log(game, text, 'revolt', [t.id, parent.id]);
  declareWar(game, t.id, parent.id, 'revolt');
  if (t.capital >= 0) game.fx?.ring((t.capital % GRID_W) + 0.5, ((t.capital / GRID_W) | 0) + 0.5, { color: [232, 96, 72], radius: 14, life: 1.6 });
  game.requestRepaint();
  game.labelsDirty = 999;
  return true;
}

function rebelName(game, n, dir) {
  const S = n.short;
  const opts = [`Free ${S}`, `${dir} ${S}`, `${S} Republic`, `People's Republic of ${S}`, `${dir} ${S} Republic`,
    `${S} Liberation Front`, `New ${S}`, `${S} Federation`, `Provisional ${S}`, `${S} Commune`];
  const taken = new Set(game.nations.filter((x) => x.alive).map((x) => x.name));
  for (let k = 0; k < 20; k++) {
    const nm = opts[Math.floor(game.rng() * opts.length)];
    if (!taken.has(nm)) return nm;
  }
  return `${dir} ${S} ${['II', 'III', 'IV', 'V'][Math.floor(game.rng() * 4)]}`;
}

export function civilWar(game, n, opts = {}) {
  const { owner } = game;
  const cells = [];
  for (let i = 0; i < GRID_N; i++) if (owner[i] === n.id) cells.push(i);
  if (cells.length < 8) return false;
  const capX = n.capital >= 0 ? n.capital % GRID_W : 0, capY = n.capital >= 0 ? (n.capital / GRID_W) | 0 : 0;
  let seed = cells[0], far = -1;
  for (let k = 0; k < 70; k++) {
    const c = cells[Math.floor(game.rng() * cells.length)];
    const d = (c % GRID_W - capX) ** 2 + (((c / GRID_W) | 0) - capY) ** 2;
    if (d > far) { far = d; seed = c; }
  }
  const target = Math.max(4, Math.floor(n.cells * (0.15 + game.rng() * 0.13)));
  const region = [];
  const seen = new Set([seed]);
  const q = [seed];
  while (q.length && region.length < target) {
    const i = q.shift();
    if (i === n.capital) continue;
    region.push(i);
    const x = i % GRID_W;
    for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
      if (j < 0 || j >= GRID_N || seen.has(j) || owner[j] !== n.id) continue;
      seen.add(j); q.push(j);
    }
  }
  if (region.length < 3) return false;
  let rx = 0, ry = 0;
  for (const i of region) { rx += i % GRID_W; ry += (i / GRID_W) | 0; }
  rx /= region.length; ry /= region.length;
  const dx = rx - capX, dy = ry - capY;
  const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'Eastern' : 'Western') : (dy > 0 ? 'Southern' : 'Northern');
  const [h, s, l] = rgbToHsl(n.color);
  let color = hslToRgb((h + 28 + game.rng() * 40) % 360, Math.min(0.6, s + 0.05), Math.max(0.4, Math.min(0.68, l + (game.rng() < 0.5 ? -0.1 : 0.1))));
  if (colorDist(color, n.color) < 90) color = pickDistinct(game, [n.color], game.rng);
  const r = newNation(game, { name: rebelName(game, n, dir), isRebel: true, color, era: n.era, research: n.research * 0.9 });
  r.short = r.name.length > 18 ? r.name.replace("People's Republic of ", '').replace(' Liberation Front', ' Front') : r.name;
  game.map?.refreshNationColor(r.id);
  game.scriptedTransfer = true;
  for (const i of region) game.setOwner(i, r.id, -1);
  game.scriptedTransfer = false;
  r.foundCells = r.cells;
  r.capital = centralCell(game, r.id);
  r.capitalName = '';
  const frac = region.length / Math.max(1, cells.length);
  recomputeMax(r);
  r.manpower = Math.max(r.maxManpower * 0.7, n.manpower * frac * 1.15);
  n.manpower *= 1 - frac * 0.75;
  n.stability = Math.min(90, n.stability + 20);
  r.stability = 60;
  r.gold = n.gold * frac; n.gold -= r.gold;
  r.oil = n.oil * frac; n.oil -= r.oil;
  r.peakCells = r.cells;
  if (!opts.quiet) log(game, `Civil war in ${n.name}! The ${r.name} rises against the government`, 'revolt', [r.id, n.id]);
  declareWar(game, r.id, n.id, 'revolt');
  game.fx?.ring(rx + 0.5, ry + 0.5, { color: [232, 96, 72], radius: 16, life: 1.6 });
  game.labelsDirty = 999;
  return r;
}

export function triggerRevolt(game, n, forced = false) {
  if (!n.alive || n.cells < 4) return false;
  const held = [...foreignCores(game, n).entries()].filter(([, c]) => c >= 4).sort((a, b) => b[1] - a[1]);
  if (held.length && game.rng() < 0.85) {
    // Badly unstable empires shed several conquered countries in one wave.
    const wave = !forced && n.stability < 18 ? Math.min(held.length, 2 + Math.floor(game.rng() * 2)) : 1;
    let freed = 0;
    for (let k = 0; k < wave; k++) {
      const pickIdx = Math.floor(game.rng() * Math.min(3, held.length));
      const [tid] = held.splice(pickIdx, 1)[0];
      if (liberate(game, n, tid)) freed++;
      if (!held.length) break;
    }
    if (freed) return true;
  }
  return !!civilWar(game, n);
}

function tryRevolt(game, n) {
  if (n.cells < 24 || n.stability >= 50) return false;
  if (game.rng() > (50 - n.stability) / 85) return false;
  return triggerRevolt(game, n);
}

// ---------------------------------------------------------------------------
// Capital fall / collapse / death
// ---------------------------------------------------------------------------
export function ensureCapital(game, n) {
  if (!n.alive || n.cells === 0) return;
  if (n.capital >= 0 && game.owner[n.capital] === n.id) return;
  relocateCapital(game, n);
}

function relocateCapital(game, n) {
  const { owner, nations } = game;
  const held = foreignCores(game, n);
  let best = -1, bestCount = 0;
  if (n.homeCapital >= 0 && owner[n.homeCapital] === n.id) best = n.id;
  else {
    for (const [tid, count] of held) {
      const t = nations[tid];
      if (t.homeCapital >= 0 && owner[t.homeCapital] === n.id && count > bestCount) { bestCount = count; best = tid; }
    }
  }
  if (best >= 0) {
    const t = nations[best];
    n.capital = t.homeCapital;
    n.capitalName = t.capInfo ? t.capInfo[0] : '';
  } else {
    n.capital = centralCell(game, n.id);
    n.capitalName = '';
  }
}

function annexAll(game, loser, winner) {
  loser.annexLogged = true;
  transferCells(game, loser.id, winner.id, () => true);
}

function processCapitalFall(game, loserId, winnerId) {
  const L = game.nations[loserId], W = game.nations[winnerId];
  if (!L.alive) return;
  if (!W || !W.alive) { ensureCapital(game, L); return; }
  if (L.capital >= 0 && game.owner[L.capital] === loserId) return;
  if (game.runHook('capitalCaptured', L, W)) { ensureCapital(game, L); return; }
  const capName = L.capitalName || `the ${L.short} capital`;
  const cx = L.capital >= 0 ? (L.capital % GRID_W) + 0.5 : 0, cy = L.capital >= 0 ? ((L.capital / GRID_W) | 0) + 0.5 : 0;
  game.fx?.ring(cx, cy, { color: [236, 196, 96], radius: 18, life: 1.8 });
  game.emit('capitalCaptured', { loser: L, winner: W });
  if (L.cells <= 30 || W.cells > L.cells * 5) {
    log(game, `${W.name} takes ${capName} and annexes ${L.name}`, 'annex', [W.id, L.id]);
    annexAll(game, L, W);
    return;
  }
  log(game, `${capName} falls to ${W.name}! ${L.name} is collapsing`, 'collapse', [L.id, W.id]);
  const R = Math.max(5, Math.sqrt(L.cells) * 0.5);
  const R2 = R * R;
  transferCells(game, L.id, W.id, (i) => ((i % GRID_W) + 0.5 - cx) ** 2 + (((i / GRID_W) | 0) + 0.5 - cy) ** 2 <= R2);
  if (!L.alive || L.cells === 0) return;
  relocateCapital(game, L);
  L.stability = Math.max(0, L.stability - 30);
  L.capitalLostDay = game.day;
  L.manpower *= 0.7;
  const held = [...foreignCores(game, L).entries()].filter(([, c]) => c >= 6).sort((a, b) => b[1] - a[1]).slice(0, 2);
  for (const [tid] of held) if (game.rng() < 0.7) liberate(game, L, tid);
  if (L.capital >= 0) log(game, `${L.name} moves its government to ${L.capitalName || 'a provisional capital'}`, 'info', [L.id]);
}

function killNation(game, id, killerId) {
  const n = game.nations[id];
  if (!n.alive) return;
  const killer = killerId >= 0 ? game.nations[killerId] : null;
  for (const e of [...n.enemies]) { const w = getWar(game, id, e); if (w) endWar(game, w, 'white', true); }
  if (n.alliance) leaveAlliance(game, n, true);
  for (const m of game.nations) if (m.overlord === id) m.overlord = -1;
  n.alive = false;
  n.capital = -1;
  n.label = null;
  n.manpower = 0;
  n.gold = 0; n.oil = 0; n.blockadeLoss = 0; n.navy = { d: 0, b: 0, t: 0 };
  n.warDamage = 0; n.air = { f: 0, b: 0, p: 0 }; n.nukes = 0;
  n.overlord = -1; n.puppetSince = -1;
  if (!n.annexLogged) log(game, killer ? `${n.name} has been conquered by ${killer.name}` : `${n.name} has ceased to exist`, 'annex', killer ? [killer.id, id] : [id]);
  game.emit('nationDied', { nation: n, killer });
  game.labelsDirty = 999;
}

export function processPending(game) {
  while (game.pendingCapital.length) {
    const [l, w] = game.pendingCapital.shift();
    processCapitalFall(game, l, w);
  }
  while (game.pendingDeath.length) {
    const [d, k] = game.pendingDeath.shift();
    if (game.nations[d].cells === 0) killNation(game, d, k);
  }
}

// ---------------------------------------------------------------------------
// Spawning (God mode)
// ---------------------------------------------------------------------------
const SYL_A = ['Val', 'Nor', 'Kar', 'Ost', 'Mar', 'Tal', 'Ber', 'Sar', 'Lun', 'Dra', 'Vel', 'Zan', 'Kor', 'Al', 'Eri', 'Thal', 'Mor', 'Sel', 'Ruv', 'Tor', 'Ardh', 'Esk', 'Iv', 'Oru'];
const SYL_B = ['a', 'e', 'i', 'o', 'an', 'or', 'el', 'ar', 'in', 'ov', 'ad'];
const SYL_C = ['dia', 'nia', 'stan', 'land', 'ria', 'via', 'mark', 'gard', 'ica', 'heim', 'ovia', 'esh', 'mor', 'ania'];
function randomName(game) {
  const p = (a) => a[Math.floor(game.rng() * a.length)];
  const taken = new Set(game.nations.map((x) => x.name));
  for (let k = 0; k < 30; k++) {
    const nm = p(SYL_A) + p(SYL_B) + p(SYL_C);
    if (!taken.has(nm)) return nm;
  }
  return p(SYL_A) + p(SYL_C) + ' ' + game.nations.length;
}

export function spawnNation(game, cell, opts = {}) {
  const { owner } = game;
  if (cell < 0 || owner[cell] >= NATION_LIMIT) return null;
  const radius = opts.radius || 4;
  const cx = cell % GRID_W, cy = (cell / GRID_W) | 0;
  const prev = new Set();
  const region = [];
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy > radius * radius) continue;
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) continue;
      const i = y * GRID_W + x;
      if (owner[i] >= NATION_LIMIT) continue;
      region.push(i);
    }
  }
  if (!region.length) return null;
  const avoid = [];
  for (const i of region) { prev.add(owner[i]); }
  for (const p of prev) avoid.push(game.nations[p].color);
  let era = 0;
  for (const p of prev) era = Math.max(era, game.nations[p].era || 0);
  const n = newNation(game, { name: opts.name || randomName(game), color: pickDistinct(game, avoid, game.rng), isRebel: true, aggression: 0.75, era });
  game.map?.refreshNationColor(n.id);
  game.scriptedTransfer = true;
  for (const i of region) game.setOwner(i, n.id, -1);
  game.scriptedTransfer = false;
  n.foundCells = n.cells;
  n.capital = cell;
  n.capitalName = '';
  n.strength = opts.strength || 1.6;
  recomputeMax(n);
  n.manpower = n.maxManpower * 1.4;
  n.peakCells = n.cells;
  n.gold = 400; n.oil = 60;
  log(game, `${n.name} emerges from the chaos`, 'spawn', [n.id]);
  for (const p of prev) {
    const pn = game.nations[p];
    if (pn.alive) { declareWar(game, n.id, p, 'silent'); ensureCapital(game, pn); }
  }
  game.fx?.ring(cx + 0.5, cy + 0.5, { color: [245, 240, 225], radius: radius * 2.5, life: 1.4 });
  game.labelsDirty = 999;
  return n;
}

// ---------------------------------------------------------------------------
// Per-frame update
// ---------------------------------------------------------------------------
export function updateNations(game, days) {
  if (days <= 0) { processPending(game); return; }
  const { nations } = game;
  for (const n of nations) {
    if (!n.alive) continue;
    recomputeMax(n);
    const regen = n.maxManpower * 0.0065 * days * (n.enemies.size ? 0.8 : 1.1);
    if (n.manpower < n.maxManpower) n.manpower = Math.min(n.maxManpower, n.manpower + regen);
    else n.manpower -= (n.manpower - n.maxManpower) * Math.min(1, 0.03 * days);
    updateEconomy(game, n, days);
  }
  game.warEvalTimer -= days;
  if (game.warEvalTimer <= 0) { game.warEvalTimer = 4; evaluateWars(game); }
  for (const n of nations) {
    if (!n.alive || n.nextThink > game.day) continue;
    n.nextThink = game.day + THINK_DAYS * (0.8 + game.rng() * 0.4);
    updateStability(game, n);
    ensureCapital(game, n);
    if (tryRevolt(game, n)) continue;
    if (n.overlord >= 0 && !nations[n.overlord].alive) n.overlord = -1;
    considerAlliance(game, n);
    considerWar(game, n);
    game.runHook('think', n);
  }
  processPending(game);
}

// ---------------------------------------------------------------------------
// Delete a country (God Mode): its land is absorbed by the neighbours, spreading inward from
// every border. Islands nobody touches go to the nation with the nearest capital.
// ---------------------------------------------------------------------------
export function deleteNation(game, id) {
  const n = game.nations[id];
  if (!n || !n.alive) return false;
  const { owner } = game;
  const assign = new Int32Array(GRID_N).fill(-1);
  const q = [];
  for (let i = 0; i < GRID_N; i++) {
    if (owner[i] !== id) continue;
    const x = i % GRID_W;
    for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
      if (j < 0 || j >= GRID_N) continue;
      const o = owner[j];
      if (o < NATION_LIMIT && o !== id && game.nations[o].alive) { assign[i] = o; q.push(i); break; }
    }
  }
  for (let h = 0; h < q.length; h++) {
    const i = q[h];
    const x = i % GRID_W;
    for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
      if (j < 0 || j >= GRID_N || owner[j] !== id || assign[j] >= 0) continue;
      assign[j] = assign[i];
      q.push(j);
    }
  }
  let fallback = -1;
  if (n.capital >= 0) {
    const cx = n.capital % GRID_W, cy = (n.capital / GRID_W) | 0;
    let bd = Infinity;
    for (const m of game.nations) {
      if (!m.alive || m.id === id || m.capital < 0) continue;
      let dx = Math.abs((m.capital % GRID_W) - cx);
      if (dx > GRID_W / 2) dx = GRID_W - dx;
      const d = dx * dx + (((m.capital / GRID_W) | 0) - cy) ** 2;
      if (d < bd) { bd = d; fallback = m.id; }
    }
  }
  n.annexLogged = true;
  log(game, `${n.name} is erased from the map`, 'god', [id]);
  game.scriptedTransfer = true;
  for (let i = 0; i < GRID_N; i++) {
    if (owner[i] !== id) continue;
    const to = assign[i] >= 0 ? assign[i] : fallback;
    if (to >= 0) game.setOwner(i, to, -1);
  }
  game.scriptedTransfer = false;
  for (const m of game.nations) if (m.alive && m.id !== id) ensureCapital(game, m);
  processPending(game);
  if (n.alive) { for (const m of game.nations) if (m.overlord === id) m.overlord = -1; }
  game.requestRepaint();
  game.labelsDirty = 999;
  return true;
}
