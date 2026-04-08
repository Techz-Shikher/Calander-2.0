export interface HouseConfig {
  name: string;
  color: string;
  accentColor: string;
  textColor: string;
  borderColor: string;
  backgroundColor: string;
}

export const HOUSE_COLORS: Record<string, HouseConfig> = {
  gryffindor: {
    name: 'Gryffindor',
    color: '#740001',
    accentColor: '#D3A625',
    textColor: '#FFFFFF',
    borderColor: '#D3A625',
    backgroundColor: '#7A0001',
  },
  slytherin: {
    name: 'Slytherin',
    color: '#1A472A',
    accentColor: '#2A8F3F',
    textColor: '#FFFFFF',
    borderColor: '#C7C94E',
    backgroundColor: '#0E1A13',
  },
  ravenclaw: {
    name: 'Ravenclaw',
    color: '#0E1A40',
    accentColor: '#946B2D',
    textColor: '#FFFFFF',
    borderColor: '#946B2D',
    backgroundColor: '#0E1A40',
  },
  hufflepuff: {
    name: 'Hufflepuff',
    color: '#3C2415',
    accentColor: '#F0C75F',
    textColor: '#FFFFFF',
    borderColor: '#F0C75F',
    backgroundColor: '#3C2415',
  },
};

export const HOUSES = ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'] as const;

export const getHouseForDay = (date: Date): typeof HOUSES[number] => {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return HOUSES[dayOfYear % HOUSES.length];
};
