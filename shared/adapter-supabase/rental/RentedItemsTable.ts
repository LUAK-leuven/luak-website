export const table = 'RentedItems';

export const returnedAmount = 'returned_amount';
export const rentedAmount = 'rented_amount';
export const lostAmount = 'lost_amount';
export const availabilityColumns = `${returnedAmount}, ${rentedAmount}, ${lostAmount}`;

export const availability = `${table}(${availabilityColumns})`;
