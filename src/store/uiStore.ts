import { create } from 'zustand';

interface UIState {
  // Modal de creación/edición
  modalOpen: boolean;
  modalType: 'evento' | 'reserva' | 'pago' | 'area' | 'usuario' | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modalData: any | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  openModal: (type: UIState['modalType'], data?: any) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  modalOpen: false,
  modalType: null,
  modalData: null,
  openModal: (type, data = null) => set({ modalOpen: true, modalType: type, modalData: data }),
  closeModal: () => set({ modalOpen: false, modalType: null, modalData: null }),
}));