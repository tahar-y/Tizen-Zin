import citiesData from '../data/cities.json';

// Get unique list of Wilayas
export const getWilayas = () => {
  const wilayaMap = new Map();
  citiesData.forEach(city => {
    wilayaMap.set(city.wilaya_code, city.wilaya_name);
  });
  
  return Array.from(wilayaMap, ([code, name]) => ({ code, name }))
    .sort((a, b) => parseInt(a.code) - parseInt(b.code));
};

// Get Communes (Baladiyas) for a specific Wilaya code
export const getCommunesForWilaya = (wilayaCode) => {
  return citiesData
    .filter(city => city.wilaya_code === wilayaCode)
    .map(city => city.commune_name)
    .sort((a, b) => a.localeCompare(b, 'ar'));
};
