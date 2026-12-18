<template>
  <v-snackbar
    v-model="toastState.show"
    location="top"
    :timeout="2000"
    :color="toastState.color"
  >
    <i v-if="toastState.icon" :class="toastState.icon" style="margin-right: 10px" />{{ toastState.message }}
  </v-snackbar>
</template>

<script>
import { toastState } from "./index.js";

export default {
  data() {
    return { toastState };
  }
};
</script>
