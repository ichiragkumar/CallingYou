import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState, User, Org, OrgMember, OnboardingState } from "@/types";

interface AuthStore extends AuthState {
  login: (token: string, user: User, org: Org | null, memberships: OrgMember[]) => void;
  logout: () => void;
  setOrg: (org: Org) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      org: null,
      memberships: [],
      token: null,
      isAuthenticated: false,
      isLoading: true,
      login: (token, user, org, memberships) =>
        set({ token, user, org, memberships, isAuthenticated: true, isLoading: false }),
      logout: () =>
        set({ token: null, user: null, org: null, memberships: [], isAuthenticated: false, isLoading: false }),
      setOrg: (org) => set({ org }),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: "callingyou-auth",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        org: state.org,
        memberships: state.memberships,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

interface OnboardingStore {
  state: OnboardingState;
  setStep: (step: number) => void;
  markOrgCreated: () => void;
  markVerticalSelected: () => void;
  markAgentConfigured: () => void;
  markIntegrationConfigured: () => void;
  markTeamInvited: () => void;
  reset: () => void;
}

const initialOnboardingState: OnboardingState = {
  step: 1,
  totalSteps: 5,
  orgCreated: false,
  verticalSelected: false,
  agentConfigured: false,
  integrationConfigured: false,
  teamInvited: false,
};

export const useOnboardingStore = create<OnboardingStore>()((set) => ({
  state: initialOnboardingState,
  setStep: (step) => set((s) => ({ state: { ...s.state, step } })),
  markOrgCreated: () => set((s) => ({ state: { ...s.state, orgCreated: true, step: 2 } })),
  markVerticalSelected: () => set((s) => ({ state: { ...s.state, verticalSelected: true, step: 3 } })),
  markAgentConfigured: () => set((s) => ({ state: { ...s.state, agentConfigured: true, step: 4 } })),
  markIntegrationConfigured: () => set((s) => ({ state: { ...s.state, integrationConfigured: true, step: 5 } })),
  markTeamInvited: () => set((s) => ({ state: { ...s.state, teamInvited: true } })),
  reset: () => set({ state: initialOnboardingState }),
}));
