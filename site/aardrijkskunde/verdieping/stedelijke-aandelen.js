// Wereldbank, World Development Indicators; nationale definities per land.
export const stedelijkeAandelen = {
  "retrieved": "2026-12-12",
  "revision": "2026-11-11",
  "query": "https://api.worldbank.org/v2/country/NLD;BRA;ETH/indicator/SP.URB.TOTL.IN.ZS?format=json&date=1990:2024&per_page=200",
  "years": [
    "1990",
    "2005",
    "2020",
    "2024"
  ],
  "countries": [
    {
      "name": "Nederland",
      "values": {
        "2024": 95.6396517079336,
        "2020": 94.2532277765935,
        "2005": 83.5048949725161,
        "1990": 68.9873866123858
      }
    },
    {
      "name": "Brazilië",
      "values": {
        "2024": 87.8958549533146,
        "2020": 86.9112186503004,
        "2005": 82.9838799596945,
        "1990": 74.8699006951598
      }
    },
    {
      "name": "Ethiopië",
      "values": {
        "2024": 23.6222839355469,
        "2020": 21.6260051727295,
        "2005": 15.982967376709,
        "1990": 12.7641346261628
      }
    }
  ]
};
