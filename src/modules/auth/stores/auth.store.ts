import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as null | { id: string; email: string; name: string },
    token: null as string | null,
  }),
  actions: {
    setUser(user: { id: string; email: string; name: string }) {
      this.user = user;
    },
  },
});
