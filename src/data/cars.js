// Sample stock. Replace with your real cars, or fetch them from an API later.
// price is in lakh rupees.
export const CARS = [
  { id: 1, name: 'Maruti Suzuki Swift VXi', brand: 'Maruti Suzuki', price: 5.25, specs: '2019 · 38,000 km · Petrol · Manual · 1st owner',    color: '#D93A1F', tint: '#FDE3DD', tag: 'Hatchback' },
  { id: 2, name: 'Hyundai Creta SX',        brand: 'Hyundai',       price: 9.4,  specs: '2018 · 62,000 km · Diesel · Automatic · 1st owner', color: '#2E5AAC', tint: '#DCE6F7', tag: 'SUV' },
  { id: 3, name: 'Honda City ZX',           brand: 'Honda',         price: 6.9,  specs: '2017 · 54,000 km · Petrol · Manual · 2nd owner',    color: '#6B7280', tint: '#E4E7EC', tag: 'Sedan' },
  { id: 4, name: 'Tata Nexon XZ+',          brand: 'Tata',          price: 8.1,  specs: '2020 · 29,000 km · Petrol · Manual · 1st owner',    color: '#1F8A70', tint: '#D8F0E8', tag: 'Compact SUV' },
  { id: 5, name: 'Mahindra XUV500 W8',      brand: 'Mahindra',      price: 7.2,  specs: '2016 · 81,000 km · Diesel · Manual · 2nd owner',    color: '#0E1726', tint: '#DDE1E8', tag: 'SUV' },
  { id: 6, name: 'Toyota Innova Crysta',    brand: 'Toyota',        price: 16.5, specs: '2018 · 72,000 km · Diesel · Manual · 1st owner',    color: '#B9852A', tint: '#F6E9CC', tag: 'MPV' },
];

export const BRANDS = ['All', 'Maruti Suzuki', 'Hyundai', 'Honda', 'Tata', 'Mahindra', 'Toyota'];
export const BUDGETS = ['Any', 'Under ₹8 L', '₹8 to 15 L', 'Above ₹15 L'];

export function inBudget(price, budget) {
  switch (budget) {
    case 'Under ₹8 L':  return price < 8;
    case '₹8 to 15 L':  return price >= 8 && price <= 15;
    case 'Above ₹15 L': return price > 15;
    default:            return true;
  }
}
