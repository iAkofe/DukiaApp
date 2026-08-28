import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserType = 'tenant' | 'landlord' | 'service' | null;

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  userType: Exclude<UserType, null>;
}

// Local-only credential record. NOTE: this is a mock auth layer for demo
// purposes — passwords are stored in localStorage and are NOT secure.
interface Account extends User {
  password: string;
}

interface AuthState {
  userType: UserType;
  user: User | null;
  accounts: Account[];
  setUserType: (type: UserType) => void;
  signup: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    userType: Exclude<UserType, null>;
  }) => { ok: true } | { ok: false; error: string };
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  logout: () => void;
}

let idSeq = 0;
const makeId = () => `u_${Date.now().toString(36)}_${idSeq++}`;

const toUser = (a: Account): User => ({
  id: a.id,
  firstName: a.firstName,
  lastName: a.lastName,
  email: a.email,
  userType: a.userType,
});

// Pre-seeded demo accounts so each persona can log in immediately.
const SEED_ACCOUNTS: Account[] = [
  {
    id: 'demo_tenant_1',
    firstName: 'Chidinma',
    lastName: 'Adeyemi',
    email: 'tenant@dukia.com',
    userType: 'tenant',
    password: 'password123',
  },
  {
    id: 'demo_landlord_1',
    firstName: 'Emeka',
    lastName: 'Okafor',
    email: 'landlord@dukia.com',
    userType: 'landlord',
    password: 'password123',
  },
  {
    id: 'demo_service_1',
    firstName: 'Aisha',
    lastName: 'Bello',
    email: 'service@dukia.com',
    userType: 'service',
    password: 'password123',
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      userType: null,
      user: null,
      accounts: SEED_ACCOUNTS,

      setUserType: (type) => set({ userType: type }),

      signup: ({ firstName, lastName, email, password, userType }) => {
        const normalized = email.trim().toLowerCase();
        if (get().accounts.some((a) => a.email === normalized)) {
          return { ok: false, error: 'An account with this email already exists.' };
        }
        const account: Account = {
          id: makeId(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: normalized,
          userType,
          password,
        };
        set((state) => ({
          accounts: [...state.accounts, account],
          user: toUser(account),
          userType,
        }));
        return { ok: true };
      },

      login: (email, password) => {
        const normalized = email.trim().toLowerCase();
        const account = get().accounts.find((a) => a.email === normalized);
        if (!account || account.password !== password) {
          return { ok: false, error: 'Invalid email or password.' };
        }
        set({ user: toUser(account), userType: account.userType });
        return { ok: true };
      },

      logout: () => set({ user: null }),
    }),
    {
      name: 'dukia-auth',
      partialize: (state) => ({
        user: state.user,
        accounts: state.accounts,
        userType: state.userType,
      }),
      merge: (persisted: unknown, current: AuthState) => {
        const p = (typeof persisted === 'object' && persisted !== null) ? (persisted as Record<string, unknown>) : {};
        const pAccounts = Array.isArray(p.accounts) ? (p.accounts as Account[]) : [];
        const existingEmails = new Set(pAccounts.map((a) => a.email));
        const seedsToAdd = SEED_ACCOUNTS.filter((s) => !existingEmails.has(s.email));
        return {
          ...current,
          ...(p as Partial<AuthState>),
          accounts: [...pAccounts, ...seedsToAdd],
        };
      },
    }
  )
);
