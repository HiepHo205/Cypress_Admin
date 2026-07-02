import { ref } from "vue";

export function useAuth() {
  const user = ref(null);
  const loading = ref(false);

  return {
    user,
    loading,
  };
}
