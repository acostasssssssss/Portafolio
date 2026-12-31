import type { Milestone } from '../../domain/entities/Milestone';
import type { Profile } from '../../domain/entities/Profile';
import type { Project } from '../../domain/entities/Project';
import type { IPortfolioRepository } from '../../domain/repositories/IPortfolioRepository';
import { milestonesData, profileData, projectsData } from '../data/portfolioData';

export class StaticPortfolioRepository implements IPortfolioRepository {
  getProfile(): Profile {
    return profileData;
  }

  getProjects(): Project[] {
    return projectsData;
  }

  getProjectById(id: string): Project | undefined {
    return projectsData.find((project) => project.id === id);
  }

  getMilestones(): Milestone[] {
    return milestonesData;
  }
}

export const portfolioRepository: IPortfolioRepository = new StaticPortfolioRepository();
