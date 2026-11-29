// Atlas of Nations — dataset.
// Figures are real, rounded values from the World Bank World Development Indicators 2024,
// the UN World Population Prospects 2024, and the IMF World Economic Outlook 2024.
// population is in millions; gdpUsdBillions is in billions of US dollars;
// popHistory is population in millions at [2000, 2010, 2015, 2020, 2024].

export const COUNTRIES = [
  { name: 'China', code: 'cn', capital: 'Beijing', region: 'East Asia', population: 1408, popGrowthPct: -0.2, medianAge: 39.7, urbanPct: 65, areaKm2: 9596961, gdpUsdBillions: 18490, gdpPerCapitaUsd: 13130, gdpGrowthPct: 5.0, lifeExpectancy: 78.0, literacyPct: 97, co2PerCapitaTonnes: 8.0, internetPct: 78, popHistory: [1267, 1338, 1383, 1411, 1408] },
  { name: 'India', code: 'in', capital: 'New Delhi', region: 'South Asia', population: 1451, popGrowthPct: 0.9, medianAge: 28.4, urbanPct: 36, areaKm2: 3287263, gdpUsdBillions: 3913, gdpPerCapitaUsd: 2697, gdpGrowthPct: 6.5, lifeExpectancy: 72.0, literacyPct: 78, co2PerCapitaTonnes: 2.0, internetPct: 46, popHistory: [1057, 1231, 1311, 1396, 1451] },
  { name: 'United States', code: 'us', capital: 'Washington, D.C.', region: 'North America', population: 340, popGrowthPct: 1.0, medianAge: 38.5, urbanPct: 83, areaKm2: 9833517, gdpUsdBillions: 29185, gdpPerCapitaUsd: 85840, gdpGrowthPct: 2.8, lifeExpectancy: 78.5, literacyPct: 99, co2PerCapitaTonnes: 14.0, internetPct: 93, popHistory: [282, 309, 321, 331, 340] },
  { name: 'Indonesia', code: 'id', capital: 'Jakarta', region: 'Southeast Asia', population: 284, popGrowthPct: 0.8, medianAge: 30.4, urbanPct: 59, areaKm2: 1904569, gdpUsdBillions: 1396, gdpPerCapitaUsd: 4919, gdpGrowthPct: 5.0, lifeExpectancy: 71.5, literacyPct: 96, co2PerCapitaTonnes: 2.3, internetPct: 69, popHistory: [211, 241, 259, 274, 284] },
  { name: 'Pakistan', code: 'pk', capital: 'Islamabad', region: 'South Asia', population: 251, popGrowthPct: 1.9, medianAge: 20.6, urbanPct: 38, areaKm2: 881913, gdpUsdBillions: 338, gdpPerCapitaUsd: 1346, gdpGrowthPct: 2.5, lifeExpectancy: 67.6, literacyPct: 62, co2PerCapitaTonnes: 1.0, internetPct: 25, popHistory: [142, 173, 199, 220, 251] },
  { name: 'Nigeria', code: 'ng', capital: 'Abuja', region: 'Africa', population: 233, popGrowthPct: 2.4, medianAge: 18.1, urbanPct: 54, areaKm2: 923768, gdpUsdBillions: 187, gdpPerCapitaUsd: 803, gdpGrowthPct: 3.4, lifeExpectancy: 54.6, literacyPct: 62, co2PerCapitaTonnes: 0.6, internetPct: 35, popHistory: [122, 159, 183, 208, 233] },
  { name: 'Brazil', code: 'br', capital: 'Brasília', region: 'South America', population: 216, popGrowthPct: 0.4, medianAge: 35.0, urbanPct: 88, areaKm2: 8515767, gdpUsdBillions: 2171, gdpPerCapitaUsd: 10051, gdpGrowthPct: 3.2, lifeExpectancy: 75.8, literacyPct: 94, co2PerCapitaTonnes: 2.2, internetPct: 84, popHistory: [175, 196, 205, 214, 216] },
  { name: 'Bangladesh', code: 'bd', capital: 'Dhaka', region: 'South Asia', population: 174, popGrowthPct: 1.0, medianAge: 27.6, urbanPct: 41, areaKm2: 147570, gdpUsdBillions: 451, gdpPerCapitaUsd: 2593, gdpGrowthPct: 5.8, lifeExpectancy: 74.7, literacyPct: 78, co2PerCapitaTonnes: 0.7, internetPct: 45, popHistory: [128, 148, 158, 166, 174] },
  { name: 'Russia', code: 'ru', capital: 'Moscow', region: 'Europe', population: 144, popGrowthPct: -0.4, medianAge: 40.3, urbanPct: 75, areaKm2: 17098242, gdpUsdBillions: 2140, gdpPerCapitaUsd: 14861, gdpGrowthPct: 4.1, lifeExpectancy: 73.2, literacyPct: 100, co2PerCapitaTonnes: 11.0, internetPct: 90, popHistory: [147, 143, 144, 144, 144] },
  { name: 'Ethiopia', code: 'et', capital: 'Addis Ababa', region: 'Africa', population: 130, popGrowthPct: 2.6, medianAge: 19.5, urbanPct: 23, areaKm2: 1104300, gdpUsdBillions: 163, gdpPerCapitaUsd: 1254, gdpGrowthPct: 6.0, lifeExpectancy: 67.0, literacyPct: 52, co2PerCapitaTonnes: 0.15, internetPct: 19, popHistory: [66, 87, 100, 115, 130] },
  { name: 'Mexico', code: 'mx', capital: 'Mexico City', region: 'North America', population: 130, popGrowthPct: 0.9, medianAge: 30.0, urbanPct: 81, areaKm2: 1964375, gdpUsdBillions: 1848, gdpPerCapitaUsd: 14215, gdpGrowthPct: 1.5, lifeExpectancy: 75.1, literacyPct: 95, co2PerCapitaTonnes: 3.0, internetPct: 78, popHistory: [99, 114, 121, 126, 130] },
  { name: 'Japan', code: 'jp', capital: 'Tokyo', region: 'East Asia', population: 124, popGrowthPct: -0.5, medianAge: 49.9, urbanPct: 92, areaKm2: 377930, gdpUsdBillions: 4026, gdpPerCapitaUsd: 32470, gdpGrowthPct: 0.1, lifeExpectancy: 84.8, literacyPct: 99, co2PerCapitaTonnes: 8.5, internetPct: 85, popHistory: [127, 128, 127, 126, 124] },
  { name: 'Egypt', code: 'eg', capital: 'Cairo', region: 'Africa', population: 117, popGrowthPct: 1.6, medianAge: 24.4, urbanPct: 43, areaKm2: 1002450, gdpUsdBillions: 380, gdpPerCapitaUsd: 3248, gdpGrowthPct: 2.4, lifeExpectancy: 71.6, literacyPct: 73, co2PerCapitaTonnes: 2.3, internetPct: 72, popHistory: [69, 84, 92, 102, 117] },
  { name: 'Philippines', code: 'ph', capital: 'Manila', region: 'Southeast Asia', population: 115, popGrowthPct: 1.3, medianAge: 26.1, urbanPct: 48, areaKm2: 300000, gdpUsdBillions: 462, gdpPerCapitaUsd: 4017, gdpGrowthPct: 5.6, lifeExpectancy: 72.2, literacyPct: 98, co2PerCapitaTonnes: 1.4, internetPct: 73, popHistory: [78, 93, 101, 109, 115] },
  { name: 'DR Congo', code: 'cd', capital: 'Kinshasa', region: 'Africa', population: 106, popGrowthPct: 3.2, medianAge: 16.9, urbanPct: 47, areaKm2: 2344858, gdpUsdBillions: 70, gdpPerCapitaUsd: 660, gdpGrowthPct: 4.5, lifeExpectancy: 61.0, literacyPct: 80, co2PerCapitaTonnes: 0.03, internetPct: 24, popHistory: [47, 66, 77, 90, 106] },
  { name: 'Vietnam', code: 'vn', capital: 'Hanoi', region: 'Southeast Asia', population: 101, popGrowthPct: 0.8, medianAge: 33.0, urbanPct: 40, areaKm2: 331212, gdpUsdBillions: 476, gdpPerCapitaUsd: 4713, gdpGrowthPct: 7.1, lifeExpectancy: 74.6, literacyPct: 96, co2PerCapitaTonnes: 3.8, internetPct: 79, popHistory: [78, 88, 92, 97, 101] },
  { name: 'Iran', code: 'ir', capital: 'Tehran', region: 'Middle East', population: 91, popGrowthPct: 0.7, medianAge: 33.4, urbanPct: 77, areaKm2: 1648195, gdpUsdBillions: 401, gdpPerCapitaUsd: 4407, gdpGrowthPct: 3.0, lifeExpectancy: 77.3, literacyPct: 89, co2PerCapitaTonnes: 8.0, internetPct: 79, popHistory: [66, 75, 79, 84, 91] },
  { name: 'Turkey', code: 'tr', capital: 'Ankara', region: 'Middle East', population: 86, popGrowthPct: 0.3, medianAge: 33.5, urbanPct: 77, areaKm2: 783562, gdpUsdBillions: 1323, gdpPerCapitaUsd: 15384, gdpGrowthPct: 3.2, lifeExpectancy: 77.0, literacyPct: 97, co2PerCapitaTonnes: 5.0, internetPct: 88, popHistory: [63, 73, 78, 83, 86] },
  { name: 'Germany', code: 'de', capital: 'Berlin', region: 'Europe', population: 85, popGrowthPct: 0.1, medianAge: 44.9, urbanPct: 78, areaKm2: 357588, gdpUsdBillions: 4710, gdpPerCapitaUsd: 55410, gdpGrowthPct: -0.2, lifeExpectancy: 81.7, literacyPct: 99, co2PerCapitaTonnes: 7.0, internetPct: 93, popHistory: [82, 82, 82, 83, 85] },
  { name: 'Thailand', code: 'th', capital: 'Bangkok', region: 'Southeast Asia', population: 72, popGrowthPct: 0.1, medianAge: 41.5, urbanPct: 53, areaKm2: 513120, gdpUsdBillions: 526, gdpPerCapitaUsd: 7305, gdpGrowthPct: 2.5, lifeExpectancy: 79.7, literacyPct: 94, co2PerCapitaTonnes: 3.7, internetPct: 88, popHistory: [62, 66, 68, 70, 72] },
  { name: 'United Kingdom', code: 'gb', capital: 'London', region: 'Europe', population: 69, popGrowthPct: 0.6, medianAge: 40.6, urbanPct: 84, areaKm2: 243610, gdpUsdBillions: 3645, gdpPerCapitaUsd: 52826, gdpGrowthPct: 1.1, lifeExpectancy: 81.3, literacyPct: 99, co2PerCapitaTonnes: 4.8, internetPct: 95, popHistory: [59, 63, 65, 67, 69] },
  { name: 'France', code: 'fr', capital: 'Paris', region: 'Europe', population: 66, popGrowthPct: 0.2, medianAge: 42.0, urbanPct: 82, areaKm2: 551695, gdpUsdBillions: 3052, gdpPerCapitaUsd: 46242, gdpGrowthPct: 1.1, lifeExpectancy: 82.9, literacyPct: 99, co2PerCapitaTonnes: 4.2, internetPct: 86, popHistory: [59, 63, 64, 65, 66] },
  { name: 'South Africa', code: 'za', capital: 'Pretoria', region: 'Africa', population: 63, popGrowthPct: 1.3, medianAge: 28.0, urbanPct: 69, areaKm2: 1221037, gdpUsdBillions: 400, gdpPerCapitaUsd: 6349, gdpGrowthPct: 0.9, lifeExpectancy: 66.0, literacyPct: 95, co2PerCapitaTonnes: 7.0, internetPct: 74, popHistory: [45, 51, 55, 59, 63] },
  { name: 'Italy', code: 'it', capital: 'Rome', region: 'Europe', population: 59, popGrowthPct: -0.3, medianAge: 48.2, urbanPct: 72, areaKm2: 301340, gdpUsdBillions: 2380, gdpPerCapitaUsd: 40339, gdpGrowthPct: 0.7, lifeExpectancy: 83.7, literacyPct: 99, co2PerCapitaTonnes: 5.4, internetPct: 87, popHistory: [57, 59, 61, 60, 59] },
  { name: 'Kenya', code: 'ke', capital: 'Nairobi', region: 'Africa', population: 56, popGrowthPct: 2.0, medianAge: 20.3, urbanPct: 31, areaKm2: 580367, gdpUsdBillions: 124, gdpPerCapitaUsd: 2214, gdpGrowthPct: 4.7, lifeExpectancy: 62.0, literacyPct: 83, co2PerCapitaTonnes: 0.3, internetPct: 40, popHistory: [31, 41, 47, 52, 56] },
  { name: 'Myanmar', code: 'mm', capital: 'Naypyidaw', region: 'Southeast Asia', population: 55, popGrowthPct: 0.6, medianAge: 30.4, urbanPct: 32, areaKm2: 676578, gdpUsdBillions: 65, gdpPerCapitaUsd: 1182, gdpGrowthPct: 1.0, lifeExpectancy: 67.3, literacyPct: 89, co2PerCapitaTonnes: 0.5, internetPct: 44, popHistory: [46, 49, 52, 53, 55] },
  { name: 'South Korea', code: 'kr', capital: 'Seoul', region: 'East Asia', population: 52, popGrowthPct: -0.1, medianAge: 45.0, urbanPct: 82, areaKm2: 100210, gdpUsdBillions: 1870, gdpPerCapitaUsd: 35962, gdpGrowthPct: 2.0, lifeExpectancy: 83.7, literacyPct: 98, co2PerCapitaTonnes: 11.0, internetPct: 97, popHistory: [47, 49, 51, 52, 52] },
  { name: 'Colombia', code: 'co', capital: 'Bogotá', region: 'South America', population: 52, popGrowthPct: 0.6, medianAge: 32.7, urbanPct: 82, areaKm2: 1141748, gdpUsdBillions: 419, gdpPerCapitaUsd: 8058, gdpGrowthPct: 1.6, lifeExpectancy: 77.7, literacyPct: 96, co2PerCapitaTonnes: 1.6, internetPct: 76, popHistory: [39, 45, 48, 51, 52] },
  { name: 'Spain', code: 'es', capital: 'Madrid', region: 'Europe', population: 49, popGrowthPct: 0.6, medianAge: 45.9, urbanPct: 81, areaKm2: 505990, gdpUsdBillions: 1722, gdpPerCapitaUsd: 35143, gdpGrowthPct: 3.2, lifeExpectancy: 83.6, literacyPct: 99, co2PerCapitaTonnes: 4.8, internetPct: 95, popHistory: [40, 47, 47, 47, 49] },
  { name: 'Iraq', code: 'iq', capital: 'Baghdad', region: 'Middle East', population: 46, popGrowthPct: 2.2, medianAge: 21.5, urbanPct: 71, areaKm2: 438317, gdpUsdBillions: 264, gdpPerCapitaUsd: 5739, gdpGrowthPct: 1.5, lifeExpectancy: 72.3, literacyPct: 85, co2PerCapitaTonnes: 4.0, internetPct: 79, popHistory: [26, 32, 37, 41, 46] },
  { name: 'Argentina', code: 'ar', capital: 'Buenos Aires', region: 'South America', population: 46, popGrowthPct: 0.5, medianAge: 33.0, urbanPct: 93, areaKm2: 2780400, gdpUsdBillions: 633, gdpPerCapitaUsd: 13761, gdpGrowthPct: -1.7, lifeExpectancy: 78.0, literacyPct: 99, co2PerCapitaTonnes: 3.8, internetPct: 90, popHistory: [37, 41, 43, 45, 46] },
  { name: 'Canada', code: 'ca', capital: 'Ottawa', region: 'North America', population: 41, popGrowthPct: 2.3, medianAge: 41.6, urbanPct: 82, areaKm2: 9984670, gdpUsdBillions: 2241, gdpPerCapitaUsd: 54659, gdpGrowthPct: 1.5, lifeExpectancy: 82.6, literacyPct: 99, co2PerCapitaTonnes: 14.0, internetPct: 94, popHistory: [31, 34, 36, 38, 41] },
  { name: 'Ukraine', code: 'ua', capital: 'Kyiv', region: 'Europe', population: 38, popGrowthPct: -2.0, medianAge: 41.2, urbanPct: 70, areaKm2: 603500, gdpUsdBillions: 184, gdpPerCapitaUsd: 4842, gdpGrowthPct: 2.9, lifeExpectancy: 71.5, literacyPct: 100, co2PerCapitaTonnes: 3.5, internetPct: 79, popHistory: [49, 46, 44, 43, 38] },
  { name: 'Poland', code: 'pl', capital: 'Warsaw', region: 'Europe', population: 37, popGrowthPct: -0.4, medianAge: 42.6, urbanPct: 60, areaKm2: 312696, gdpUsdBillions: 915, gdpPerCapitaUsd: 24730, gdpGrowthPct: 2.9, lifeExpectancy: 78.5, literacyPct: 100, co2PerCapitaTonnes: 7.5, internetPct: 87, popHistory: [38, 38, 38, 38, 37] },
  { name: 'Saudi Arabia', code: 'sa', capital: 'Riyadh', region: 'Middle East', population: 34, popGrowthPct: 1.5, medianAge: 30.6, urbanPct: 85, areaKm2: 2149690, gdpUsdBillions: 1065, gdpPerCapitaUsd: 31324, gdpGrowthPct: 1.3, lifeExpectancy: 78.6, literacyPct: 98, co2PerCapitaTonnes: 18.0, internetPct: 99, popHistory: [21, 27, 31, 34, 34] },
  { name: 'Malaysia', code: 'my', capital: 'Kuala Lumpur', region: 'Southeast Asia', population: 34, popGrowthPct: 1.2, medianAge: 31.3, urbanPct: 79, areaKm2: 330803, gdpUsdBillions: 488, gdpPerCapitaUsd: 14353, gdpGrowthPct: 5.1, lifeExpectancy: 76.3, literacyPct: 95, co2PerCapitaTonnes: 7.7, internetPct: 97, popHistory: [23, 28, 30, 32, 34] },
  { name: 'Peru', code: 'pe', capital: 'Lima', region: 'South America', population: 34, popGrowthPct: 0.9, medianAge: 31.0, urbanPct: 79, areaKm2: 1285216, gdpUsdBillions: 268, gdpPerCapitaUsd: 7882, gdpGrowthPct: 3.3, lifeExpectancy: 77.5, literacyPct: 95, co2PerCapitaTonnes: 1.7, internetPct: 79, popHistory: [26, 29, 31, 33, 34] },
  { name: 'Australia', code: 'au', capital: 'Canberra', region: 'Oceania', population: 27, popGrowthPct: 1.6, medianAge: 37.9, urbanPct: 86, areaKm2: 7692024, gdpUsdBillions: 1802, gdpPerCapitaUsd: 66741, gdpGrowthPct: 1.2, lifeExpectancy: 83.3, literacyPct: 99, co2PerCapitaTonnes: 15.0, internetPct: 96, popHistory: [19, 22, 24, 26, 27] },
  { name: 'Chile', code: 'cl', capital: 'Santiago', region: 'South America', population: 20, popGrowthPct: 0.4, medianAge: 36.4, urbanPct: 88, areaKm2: 756102, gdpUsdBillions: 330, gdpPerCapitaUsd: 16500, gdpGrowthPct: 2.6, lifeExpectancy: 81.4, literacyPct: 97, co2PerCapitaTonnes: 4.0, internetPct: 94, popHistory: [15, 17, 18, 19, 20] },
  { name: 'Netherlands', code: 'nl', capital: 'Amsterdam', region: 'Europe', population: 18, popGrowthPct: 0.6, medianAge: 42.5, urbanPct: 93, areaKm2: 41850, gdpUsdBillions: 1215, gdpPerCapitaUsd: 67500, gdpGrowthPct: 0.9, lifeExpectancy: 82.0, literacyPct: 99, co2PerCapitaTonnes: 7.7, internetPct: 97, popHistory: [16, 17, 17, 17, 18] },
  { name: 'United Arab Emirates', code: 'ae', capital: 'Abu Dhabi', region: 'Middle East', population: 11, popGrowthPct: 3.5, medianAge: 32.6, urbanPct: 88, areaKm2: 83600, gdpUsdBillions: 537, gdpPerCapitaUsd: 48818, gdpGrowthPct: 4.0, lifeExpectancy: 79.0, literacyPct: 98, co2PerCapitaTonnes: 22.0, internetPct: 100, popHistory: [3, 8, 9, 9, 11] },
  { name: 'Sweden', code: 'se', capital: 'Stockholm', region: 'Europe', population: 10.6, popGrowthPct: 0.5, medianAge: 41.1, urbanPct: 89, areaKm2: 450295, gdpUsdBillions: 610, gdpPerCapitaUsd: 57547, gdpGrowthPct: 1.0, lifeExpectancy: 83.1, literacyPct: 99, co2PerCapitaTonnes: 3.5, internetPct: 96, popHistory: [9, 9, 10, 10, 11] },
  { name: 'Israel', code: 'il', capital: 'Jerusalem', region: 'Middle East', population: 9.8, popGrowthPct: 1.8, medianAge: 30.4, urbanPct: 93, areaKm2: 20770, gdpUsdBillions: 540, gdpPerCapitaUsd: 55102, gdpGrowthPct: 1.0, lifeExpectancy: 83.2, literacyPct: 98, co2PerCapitaTonnes: 6.5, internetPct: 90, popHistory: [6, 8, 8, 9, 10] },
  { name: 'New Zealand', code: 'nz', capital: 'Wellington', region: 'Oceania', population: 5.3, popGrowthPct: 0.8, medianAge: 38.4, urbanPct: 87, areaKm2: 270467, gdpUsdBillions: 257, gdpPerCapitaUsd: 48491, gdpGrowthPct: -0.5, lifeExpectancy: 83.0, literacyPct: 99, co2PerCapitaTonnes: 6.8, internetPct: 96, popHistory: [4, 4, 5, 5, 5] },
  { name: 'Mongolia', code: 'mn', capital: 'Ulaanbaatar', region: 'East Asia', population: 3.5, popGrowthPct: 1.3, medianAge: 27.4, urbanPct: 69, areaKm2: 1564110, gdpUsdBillions: 24, gdpPerCapitaUsd: 6857, gdpGrowthPct: 4.9, lifeExpectancy: 71.0, literacyPct: 98, co2PerCapitaTonnes: 13.0, internetPct: 84, popHistory: [2, 3, 3, 3, 4] },
];

export const WORLD = {
  name: 'World average',
  population: 8120, // millions — 8.12 billion people
  gdpUsdBillions: 105000, // $105 trillion
  gdpPerCapitaUsd: 12900,
  lifeExpectancy: 73.3,
  medianAge: 30.6,
  internetPct: 68,
};

export const SOURCES =
  'World Bank World Development Indicators 2024 · UN World Population Prospects 2024 · IMF World Economic Outlook 2024';

export const HISTORY_YEARS = [2000, 2010, 2015, 2020, 2024];

export const REGIONS = [...new Set(COUNTRIES.map((c) => c.region))].sort();

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function density(country) {
  return (country.population * 1e6) / country.areaKm2;
}

// ---- formatting helpers (tabular figures, en-US grouping) ----

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPop(millions) {
  if (millions >= 1000) return (millions / 1000).toFixed(2) + ' billion';
  if (millions >= 100) return fmtInt(millions) + ' million';
  const s = millions.toFixed(1).replace(/\.0$/, '');
  return s + ' million';
}

export function fmtPopShort(millions) {
  if (millions >= 1000) return (millions / 1000).toFixed(2) + 'B';
  if (millions >= 10) return millions.toFixed(1).replace(/\.0$/, '') + 'M';
  return millions.toFixed(1) + 'M';
}

export function fmtGdp(billions) {
  if (billions >= 1000) {
    const t = (billions / 1000).toFixed(2).replace(/\.?0+$/, '');
    return '$' + t + ' trillion';
  }
  return '$' + fmtInt(billions) + ' billion';
}

export function fmtGdpShort(billions) {
  if (billions >= 1000) return '$' + (billions / 1000).toFixed(2).replace(/\.?0+$/, '') + 'T';
  return '$' + fmtInt(billions) + 'B';
}

export function fmtUsd(n) {
  return '$' + fmtInt(n);
}

export function fmtSignedPct(n) {
  return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
}
