import { create } from 'zustand';

// Game state store
export const useGameStore = create((set, get) => ({
  // Player state
  isPlaying: false,
  isPaused: false,
  isLoading: true,
  
  // Current zone
  currentZone: 'spawn',
  
  // Interaction state
  interactionTarget: null,
  showInteractionPrompt: false,
  
  // UI state
  showHUD: true,
  showPauseMenu: false,
  showModal: null, // 'skills' | 'project' | 'achievement' | null
  modalData: null,
  
  // Audio state
  musicEnabled: true,
  sfxEnabled: true,
  
  // Actions
  setPlaying: (isPlaying) => set({ isPlaying, isLoading: false }),
  setPaused: (isPaused) => set({ isPaused, showPauseMenu: isPaused }),
  setCurrentZone: (zone) => set({ currentZone: zone }),
  
  setInteraction: (target, show) => set({ 
    interactionTarget: target, 
    showInteractionPrompt: show 
  }),
  
  openModal: (type, data) => set({ showModal: type, modalData: data }),
  closeModal: () => set({ showModal: null, modalData: null }),
  
  togglePauseMenu: () => {
    const { showPauseMenu } = get();
    set({ showPauseMenu: !showPauseMenu, isPaused: !showPauseMenu });
  },
  
  toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
  toggleSfx: () => set((state) => ({ sfxEnabled: !state.sfxEnabled })),
  
  // Start the game
  startGame: () => set({ 
    isPlaying: true, 
    isLoading: false,
    isPaused: false,
    showPauseMenu: false
  }),
}));

export default useGameStore;
