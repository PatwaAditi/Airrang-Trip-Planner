const IATA_MAP = {
  'PARIS': 'CDG',
  'LONDON': 'LHR',
  'NEW YORK': 'JFK',
  'TOKYO': 'NRT',
  'DUBAI': 'DXB',
  'SINGAPORE': 'SIN',
  'MUMBAI': 'BOM',
  'DELHI': 'DEL',
  'BANGALORE': 'BLR',
  'SYDNEY': 'SYD',
  'ROME': 'FCO',
  'BERLIN': 'BER',
  'MADRID': 'MAD',
  'AMSTERDAM': 'AMS',
  'BANGKOK': 'BKK',
  'BALI': 'DPS',
  'PHUKET': 'HKT',
  'MALDIVES': 'MLE',
  'BARCELONA': 'BCN',
  'ISTANBUL': 'IST',
  'DUBLIN': 'DUB',
  'TORONTO': 'YYZ',
  'LOS ANGELES': 'LAX',
  'SAN FRANCISCO': 'SFO',
  'CHICAGO': 'ORD',
  'MIAMI': 'MIA',
  'LAS VEGAS': 'LAS',
  'HONG KONG': 'HKG',
  'SEOUL': 'ICN',
  'CAPE TOWN': 'CPT'
};

export const getIATA = (cityName) => {
  if (!cityName) return '';
  const upper = cityName.toUpperCase().trim();
  
  // Direct match
  if (IATA_MAP[upper]) return IATA_MAP[upper];
  
  // Partial match
  for (const [city, code] of Object.entries(IATA_MAP)) {
    if (upper.includes(city) || city.includes(upper)) return code;
  }
  
  // Fallback: first 3 letters if it looks like a code already
  if (upper.length === 3) return upper;
  
  return upper.substring(0, 3);
};
