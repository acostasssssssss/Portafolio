import type { Milestone } from '../../domain/entities/Milestone';
import type { IPortfolioRepository } from '../../domain/repositories/IPortfolioRepository';

export function createGetMilestonesUseCase(repository: IPortfolioRepository) {
  return (): Milestone[] =>
    [...repository.getMilestones()].sort((a, b) => a.order - b.order);
}
