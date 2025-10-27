import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MenuItem } from '@shared/schema';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  eateryId: string | null;
  eateryName: string | null;
  addItem: (menuItem: MenuItem, eateryId: string, eateryName: string) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalAmount: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      eateryId: null,
      eateryName: null,
      
      addItem: (menuItem, eateryId, eateryName) => {
        const state = get();
        
        // If cart has items from different eatery, clear it
        if (state.eateryId && state.eateryId !== eateryId) {
          set({
            items: [{ menuItem, quantity: 1 }],
            eateryId,
            eateryName,
          });
          return;
        }
        
        const existingItem = state.items.find(item => item.menuItem.id === menuItem.id);
        
        if (existingItem) {
          set({
            items: state.items.map(item =>
              item.menuItem.id === menuItem.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            items: [...state.items, { menuItem, quantity: 1 }],
            eateryId,
            eateryName,
          });
        }
      },
      
      removeItem: (menuItemId) => {
        const state = get();
        const newItems = state.items.filter(item => item.menuItem.id !== menuItemId);
        
        set({
          items: newItems,
          eateryId: newItems.length === 0 ? null : state.eateryId,
          eateryName: newItems.length === 0 ? null : state.eateryName,
        });
      },
      
      updateQuantity: (menuItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(menuItemId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.menuItem.id === menuItemId
              ? { ...item, quantity }
              : item
          ),
        });
      },
      
      clearCart: () => {
        set({ items: [], eateryId: null, eateryName: null });
      },
      
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
      
      getTotalAmount: () => {
        return get().items.reduce((sum, item) => 
          sum + (parseFloat(item.menuItem.price) * item.quantity), 0
        );
      },
    }),
    {
      name: 'sac-state-cart',
    }
  )
);
