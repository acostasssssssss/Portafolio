import { useMemo } from 'react';
import { createGetMilestonesUseCase } from '../../application/useCases/getMilestones';
import { createGetProfileUseCase } from '../../application/useCases/getProfile';
import { createGetProjectsUseCase } from '../../application/useCases/getProjects';
import type { Milestone } from '../../domain/entities/Milestone';
import type { Profile } from '../../domain/entities/Profile';
import type { Project } from '../../domain/entities/Project';
import { portfolioRepository } from '../../infrastructure/repositories/StaticPortfolioRepository';

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  milestones: Milestone[];
}

const getProfile = createGetProfileUseCase(portfolioRepository);
const getProjects = createGetProjectsUseCase(portfolioRepository);
const getMilestones = createGetMilestonesUseCase(portfolioRepository);

export function usePortfolio(): PortfolioData {
  const profile = useMemo(() => getProfile(), []);
  const projects = useMemo(() => getProjects(), []);
  const milestones = useMemo(() => getMilestones(), []);

  return useMemo(
    () => ({ profile, projects, milestones }),
    [profile, projects, milestones]
  );
}
