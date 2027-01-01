import type { InventoryRepository } from '#shared/domain/inventory/repository';
import type { RentalItemRepository } from '#shared/domain/rental/RentalItem';
import type { RentalRepository } from '#shared/domain/rental/repository';
import type { TopoRepository } from '#shared/domain/topo/repository';

export const topoRepositoryMock = (
  overrides: Partial<TopoRepository>,
): TopoRepository => ({
  getDetails: unused,
  getTopoLibrary: unused,
  createForExistingRentalItem: unused,
  createWithNewRentalItem: unused,
  getDistinctTopoLibraryValues: unused,
  findExisting: unused,
  ...overrides,
});

export const inventoryRepositoryMock = (
  overrides: Partial<InventoryRepository> = {},
): InventoryRepository => ({
  getInventoryDetails: unused,
  getGearItem: unused,
  getRetirements: unused,
  create: unused,
  ...overrides,
});

export const rentalRepositoryMock = (
  overrides: Partial<RentalRepository> = {},
): RentalRepository => ({
  getRentalsFor: unused,
  getAllRentals: unused,
  save: unused,
  ...overrides,
});

export const rentalItemRepositoryMock = (
  overrides: Partial<RentalItemRepository> = {},
): RentalItemRepository => ({
  getAllRentalGearItems: unused,
  getAllRentalTopoItems: unused,
  create: unused,
  ...overrides,
});

const unused = () => Promise.reject(new Error('Not used in this test'));
