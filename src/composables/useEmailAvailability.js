import { ref } from "vue";

export function useEmailAvailabilityOnBlur(apiFn) {
  const email = ref("");
  const disponible = ref(null);
  const loading = ref(false);

  const check = async () => {
    if (!email.value) return;

    loading.value = true;
    try {
      const result = await apiFn(email.value);
      disponible.value = result;
    } catch (e) {
      disponible.value = false;
    } finally {
      loading.value = false;
    }
  };

  return {
    email,
    disponible,
    loading,
    check,
  };
}
