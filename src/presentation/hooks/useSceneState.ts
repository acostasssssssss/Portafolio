import { useSyncExternalStore } from 'react';
import type { Milestone } from '../../domain/entities/Milestone';
import type { Project } from '../../domain/entities/Project';

export type SceneSection = 'hero' | 'gallery' | 'timeline' | 'about' | 'contact';

export interface SceneState {
  activeSection: SceneSection;
  activeGalleryIndex: number;
  activeTimelineIndex: number;
  selectedProject: Project | null;
  selectedMilestone: Milestone | null;
  hoveredId: string | null;
}

export interface SceneActions {
  setActiveSection: (section: SceneSection) => void;
  setActiveGalleryIndex: (index: number) => void;
  setActiveTimelineIndex: (index: number) => void;
  selectProject: (project: Project | null) => void;
  selectMilestone: (milestone: Milestone | null) => void;
  setHoveredId: (id: string | null) => void;
  closeModals: () => void;
}

type Listener = () => void;

const initialState: SceneState = {
  activeSection: 'gallery',
  activeGalleryIndex: 0,
  activeTimelineIndex: 0,
  selectedProject: null,
  selectedMilestone: null,
  hoveredId: null,
};

let state: SceneState = initialState;
const listeners = new Set<Listener>();

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function updateState(partial: Partial<SceneState>): void {
  const nextEntries = Object.entries(partial) as [keyof SceneState, SceneState[keyof SceneState]][];
  const hasChanged = nextEntries.some(([key, value]) => !Object.is(state[key], value));
  if (!hasChanged) return;

  state = { ...state, ...partial };
  emitChange();
}

const actions: SceneActions = {
  setActiveSection: (activeSection) => {
    updateState({ activeSection });
  },
  setActiveGalleryIndex: (activeGalleryIndex) => {
    updateState({ activeGalleryIndex });
  },
  setActiveTimelineIndex: (activeTimelineIndex) => {
    updateState({ activeTimelineIndex });
  },
  selectProject: (selectedProject) => {
    updateState({
      selectedProject,
      selectedMilestone: selectedProject ? null : state.selectedMilestone,
    });
  },
  selectMilestone: (selectedMilestone) => {
    updateState({
      selectedMilestone,
      selectedProject: selectedMilestone ? null : state.selectedProject,
    });
  },
  setHoveredId: (hoveredId) => {
    updateState({ hoveredId });
  },
  closeModals: () => {
    updateState({
      selectedProject: null,
      selectedMilestone: null,
    });
  },
};

export const sceneStore = {
  getSnapshot: (): SceneState => state,
  subscribe: (listener: Listener): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  ...actions,
};

export function useSceneState(): SceneState & SceneActions {
  const snapshot = useSyncExternalStore(
    sceneStore.subscribe,
    sceneStore.getSnapshot,
    sceneStore.getSnapshot
  );

  return {
    ...snapshot,
    ...actions,
  };
}
