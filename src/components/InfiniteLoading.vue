<template>
  <div ref="root" class="infinite-loading">
    <slot v-if="status === 'complete'" name="no-more" />
    <slot v-if="status === 'complete' && empty" name="no-results" />
    <slot v-if="status === 'loading'" name="loading" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      status: "ready",
      empty: false,
      observer: null
    };
  },
  mounted() {
    this.observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && this.status === "ready") {
          this.status = "loading";
          this.$emit("infinite", {
            loaded: () => {
              this.status = "ready";
            },
            complete: () => {
              this.status = "complete";
              this.observer.disconnect();
            }
          });
        }
      },
      { rootMargin: "200px" }
    );
    this.observer.observe(this.$refs.root);
  },
  unmounted() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
};
</script>

<style scoped>
.infinite-loading {
  width: 100%;
  min-height: 20px;
}
</style>
