import type { Project } from '../../domain/entities/Project';
import type { IPortfolioRepository } from '../../domain/repositories/IPortfolioRepository';

export function createGetProjectsUseCase(repository: IPortfolioRepository) {
  return (): Project[] =>
    [...repository.getProjects()].sort((a, b) => a.index.localeCompare(b.index, undefined, { numeric: true }));
}
