import fetch from 'node-fetch';

type RestCountry = {
  currencies?: Record<string, unknown>;
  flag?: string;
};

export const getDestinationInfo = async (
  countryName: string
): Promise<{ currency: string; flag: string }> => {
  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );

    if (!response.ok) {
      throw new Error('Country not found');
    }

    const data = (await response.json()) as RestCountry[];

    if (data.length === 0) {
      throw new Error('No country data found');
    }

    const country = data[0]!;

    if (!country.currencies) {
      throw new Error('Currency data not available');
    }

    const currencyKeys = Object.keys(country.currencies);

    if (currencyKeys.length === 0) {
      throw new Error('No currency found');
    }

    const currency = currencyKeys[0];

    if (!currency) {
      throw new Error('Currency key missing');
    }

    return {
      currency,
      flag: country.flag ?? 'No flag available'
    };
  } catch (error) {
    throw new Error('Could not fetch country data');
  }
};
