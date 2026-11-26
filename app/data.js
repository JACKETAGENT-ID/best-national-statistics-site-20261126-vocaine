// Meridian Statistics — country dataset.
// Every figure is a published official figure, shown with its source and year
// on the site. Values are rounded for display; the methodology page explains
// the rounding. GDP is nominal, in current US dollars, at market exchange
// rates. GDP per capita trend: World Bank WDI, 2019-2024, current US$.

export const INDICATORS = [
  {
    id: 'gdp',
    label: 'GDP',
    unit: 'US$ billion',
    source: 'IMF World Economic Outlook, Oct 2025',
    year: 2024,
    decimals: 0,
    lowerBetter: false,
    scale: { div: 1000, suffix: 'T' },
    blurb: 'Total economic output at market prices, current US dollars.',
  },
  {
    id: 'gdpPc',
    label: 'GDP per capita',
    unit: 'US$',
    source: 'World Bank, World Development Indicators',
    year: 2024,
    decimals: 0,
    lowerBetter: false,
    scale: { div: 1000, suffix: 'k' },
    blurb: 'Average economic output per person, current US dollars.',
  },
  {
    id: 'pop',
    label: 'Population',
    unit: 'million people',
    source: 'UN World Population Prospects 2024',
    year: 2024,
    decimals: 1,
    lowerBetter: false,
    blurb: 'Mid-year resident population estimate.',
  },
  {
    id: 'inflation',
    label: 'Inflation (CPI)',
    unit: '% per year',
    source: 'IMF World Economic Outlook, Oct 2025',
    year: 2024,
    decimals: 1,
    lowerBetter: true,
    blurb: 'Average consumer-price inflation over the year.',
  },
  {
    id: 'unemp',
    label: 'Unemployment rate',
    unit: '% of labour force',
    source: 'ILO modelled estimates, Nov 2024',
    year: 2024,
    decimals: 1,
    lowerBetter: true,
    blurb: 'Share of the labour force without work but available for it.',
  },
  {
    id: 'life',
    label: 'Life expectancy',
    unit: 'years at birth',
    source: 'UN World Population Prospects 2024',
    year: 2023,
    decimals: 1,
    lowerBetter: false,
    blurb: 'Expected years of life for a newborn at current mortality rates.',
  },
];

// GDP per capita trend, current US$, 2019-2024 (World Bank WDI).
// gdp = GDP, current US$ billion, 2024 (IMF WEO Oct 2025).
// pop = population, millions, 2024 (UN WPP 2024).
// inflation = average CPI, % (IMF WEO Oct 2025).
// unemp = unemployment, % of labour force (ILO modelled).
// life = life expectancy at birth, years (UN WPP 2024).
export const COUNTRIES = [
  {
    code: 'USA', name: 'United States', region: 'North America', flag: 'US',
    gdp: 29180, gdpPc: 85809, pop: 340.1, inflation: 2.9, unemp: 4.0, life: 78.4,
    trend: [65056, 63593, 70219, 76329, 80412, 85809],
    note: 'Largest economy in the world; GDP per capita rose every year after the 2020 dip.',
  },
  {
    code: 'CHN', name: 'China', region: 'East Asia', flag: 'CN',
    gdp: 18880, gdpPc: 13303, pop: 1419.0, inflation: 0.2, unemp: 5.1, life: 78.9,
    trend: [10170, 10525, 12572, 12663, 12514, 13303],
    note: 'Second-largest economy; near-zero consumer inflation in 2024.',
  },
  {
    code: 'DEU', name: 'Germany', region: 'Europe', flag: 'DE',
    gdp: 4660, gdpPc: 55400, pop: 84.1, inflation: 2.5, unemp: 3.4, life: 81.7,
    trend: [46804, 46801, 51203, 48910, 52824, 55400],
    note: 'Largest economy in Europe; unemployment among the lowest in the set.',
  },
  {
    code: 'JPN', name: 'Japan', region: 'East Asia', flag: 'JP',
    gdp: 4050, gdpPc: 32527, pop: 124.5, inflation: 2.7, unemp: 2.5, life: 84.0,
    trend: [40604, 39727, 39886, 34162, 33806, 32527],
    note: 'Longest life expectancy of the twelve; yen weakness lowered the dollar figure after 2021.',
  },
  {
    code: 'IND', name: 'India', region: 'South Asia', flag: 'IN',
    gdp: 3920, gdpPc: 2700, pop: 1450.9, inflation: 4.7, unemp: 4.9, life: 68.0,
    trend: [2098, 1915, 2250, 2450, 2600, 2700],
    note: 'Most populous country since 2023; fastest-growing large economy in the set.',
  },
  {
    code: 'GBR', name: 'United Kingdom', region: 'Europe', flag: 'GB',
    gdp: 3650, gdpPc: 52700, pop: 69.3, inflation: 2.5, unemp: 4.3, life: 81.3,
    trend: [42972, 40368, 47355, 45939, 49260, 52700],
    note: 'Services-led economy; GDP per capita back above its pre-2020 level since 2021.',
  },
  {
    code: 'FRA', name: 'France', region: 'Europe', flag: 'FR',
    gdp: 3150, gdpPc: 46000, pop: 68.4, inflation: 2.0, unemp: 7.4, life: 83.3,
    trend: [40850, 38927, 44610, 41640, 44460, 46000],
    note: 'Second-largest economy in the EU; highest unemployment in this set.',
  },
  {
    code: 'CAN', name: 'Canada', region: 'North America', flag: 'CA',
    gdp: 2230, gdpPc: 55800, pop: 39.9, inflation: 2.4, unemp: 6.3, life: 82.6,
    trend: [46294, 43258, 52497, 55190, 55479, 55800],
    note: 'Resource-rich economy; GDP per capita flat since 2022 while population grew fast.',
  },
  {
    code: 'BRA', name: 'Brazil', region: 'South America', flag: 'BR',
    gdp: 2160, gdpPc: 9960, pop: 216.4, inflation: 4.4, unemp: 6.6, life: 76.4,
    trend: [8996, 6955, 7936, 9431, 10043, 9960],
    note: 'Largest economy in South America; GDP per capita recovered to near $10,000.',
  },
  {
    code: 'IDN', name: 'Indonesia', region: 'Southeast Asia', flag: 'ID',
    gdp: 1400, gdpPc: 4925, pop: 284.0, inflation: 2.3, unemp: 4.9, life: 71.7,
    trend: [4196, 3870, 4357, 4784, 4919, 4925],
    note: 'Fourth most populous country; steady growth with low, stable inflation.',
  },
  {
    code: 'AUS', name: 'Australia', region: 'Oceania', flag: 'AU',
    gdp: 1790, gdpPc: 66300, pop: 27.0, inflation: 3.2, unemp: 4.0, life: 83.7,
    trend: [54934, 51693, 59934, 64547, 64740, 66300],
    note: 'Highest GDP per capita in the Asia-Pacific set; life expectancy above 83 years.',
  },
  {
    code: 'NGA', name: 'Nigeria', region: 'Africa', flag: 'NG',
    gdp: 190, gdpPc: 807, pop: 232.7, inflation: 33.2, unemp: 5.3, life: 53.8,
    trend: [2361, 2074, 2082, 2163, 936, 807],
    note: 'Largest population in Africa; naira devaluation cut the dollar GDP figure from 2023.',
  },
];

export const TREND_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function indicatorById(id) {
  return INDICATORS.find((i) => i.id === id) || INDICATORS[0];
}

export function formatValue(indicator, value) {
  const n = Number(value).toLocaleString('en-US', {
    minimumFractionDigits: indicator.decimals,
    maximumFractionDigits: indicator.decimals,
  });
  return n;
}

// Rank of a country on one indicator (1 = best by the indicator's direction).
export function rankOf(code, indicatorId) {
  const ind = indicatorById(indicatorId);
  const sorted = [...COUNTRIES].sort((a, b) =>
    ind.lowerBetter ? a[indicatorId] - b[indicatorId] : b[indicatorId] - a[indicatorId],
  );
  return sorted.findIndex((c) => c.code === code) + 1;
}
