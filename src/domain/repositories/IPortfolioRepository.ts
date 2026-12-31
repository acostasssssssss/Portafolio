import type { Milestone } from '../entities/Milestone';
import type { Profile } from '../entities/Profile';
import type { Project } from '../entities/Project';

export interface IPortfolioRepository {
  getProfile(): Profile;
  getProjects(): Project[];
  getProjectById(id: string): Project | undefined;
  getMilestones(): Milestone[];
}
