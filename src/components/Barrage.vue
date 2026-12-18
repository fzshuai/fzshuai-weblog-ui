<template>
  <div class="barrage">
    <div
      v-for="(item, index) of items"
      :key="index"
      class="barrage-item"
      :style="{
        top: (index % lanes) * 42 + 'px',
        animationDuration: duration + 's',
        animationDelay: (index % 6) * 1.5 + 's'
      }"
    >
      <slot :item="item"></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    items: {
      type: Array,
      default: () => []
    },
    duration: {
      type: Number,
      default: 14
    },
    lanes: {
      type: Number,
      default: 8
    }
  }
};
</script>

<style scoped>
.barrage {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.barrage-item {
  position: absolute;
  left: 100%;
  white-space: nowrap;
  animation-name: barrage-move;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
@keyframes barrage-move {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-100vw - 100%));
  }
}
</style>
