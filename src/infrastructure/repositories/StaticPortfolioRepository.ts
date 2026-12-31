import type { Milestone } from '../../domain/entities/Milestone';
import type { Profile } from '../../domain/entities/Profile';
import type { Project } from '../../domain/entities/Project';
import type { IPortfolioRepository } from '../../domain/repositories/IPortfolioRepository';
import { getPortfolioData } from '../data/portfolioData';
import type { Locale } from '../i18n/translations';

export class StaticPortfolioRepository implements IPortfolioRepository {
  private readonly locale: Locale;

  constructor(locale: Locale = 'es') {
    this.locale = locale;
  }

  getProfile(): Profile {
    return getPortfolioData(this.locale).profile;
  }

  getProjects(): Project[] {
    return getPortfolioData(this.locale).projects;
  }

  getProjectById(id: string): Project | undefined {
    return getPortfolioData(this.locale).projects.find(
      (project) => project.id === id
    );
  }

  getMilestones(): Milestone[] {
    return getPortfolioData(this.locale).milestones;
  }
}

const repositoriesByLocale: Record<Locale, IPortfolioRepository> = {
  es: new StaticPortfolioRepository('es'),
  en: new StaticPortfolioRepository('en'),
};

export function getPortfolioRepository(locale: Locale): IPortfolioRepository {
  return repositoriesByLocale[locale];
}

export const portfolioRepository: IPortfolioRepository =
  repositoriesByLocale.es;
