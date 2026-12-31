import type { Profile } from '../../domain/entities/Profile';
import type { IPortfolioRepository } from '../../domain/repositories/IPortfolioRepository';

export function createGetProfileUseCase(repository: IPortfolioRepository) {
  return (): Profile => repository.getProfile();
}
