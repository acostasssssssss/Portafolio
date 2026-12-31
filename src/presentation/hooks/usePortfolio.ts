import { useMemo } from 'react';
import { createGetMilestonesUseCase } from '../../application/useCases/getMilestones';
import { createGetProfileUseCase } from '../../application/useCases/getProfile';
import { createGetProjectsUseCase } from '../../application/useCases/getProjects';
import type { Milestone } from '../../domain/entities/Milestone';
import type { Profile } from '../../domain/entities/Profile';
import type { Project } from '../../domain/entities/Project';
import { useLanguage } from '../../infrastructure/i18n/languageStore';
import { getPortfolioRepository } from '../../infrastructure/repositories/StaticPortfolioRepository';

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  milestones: Milestone[];
}

export function usePortfolio(): PortfolioData {
  const { locale } = useLanguage();

  return useMemo(() => {
    const repository = getPortfolioRepository(locale);
    const getProfile = createGetProfileUseCase(repository);
    const getProjects = createGetProjectsUseCase(repository);
    const getMilestones = createGetMilestonesUseCase(repository);

    return {
      profile: getProfile(),
      projects: getProjects(),
      milestones: getMilestones(),
    };
  }, [locale]);
}
