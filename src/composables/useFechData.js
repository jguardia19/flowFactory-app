import { ref } from "vue";
import { api } from "src/boot/axios";

export function useFetch() {
  let data = ref([]);
  let status = ref(null);
  let error = ref("");

  async function getData(url) {
    try {
      if (url) {
        const response = await api.get(url);
        if (response.status == 200 || response.status == 201) {
          console.log(response.data);
          data.value = response.data;
          status.value = response.status;
        }
      } else {
        return;
      }
    } catch (e) {
      consoe.log(e);
      error.value = e.response.message;
      status.value.value = e.response.status;
    }
  }

  return {
    data,
    error,
    status,
    getData,
  };
}
