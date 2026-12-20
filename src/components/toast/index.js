import { reactive } from "vue";

export const toastState = reactive({
  show: false,
  message: "",
  color: "#49b1f5",
  icon: ""
});

let timer;

export function showToast(options, duration = 2000) {
  const type = options.type || "normal";
  toastState.message = options.message;
  toastState.color =
    type === "error"
      ? "#F56C6C"
      : type === "success"
        ? "#52C41A"
        : type === "warning" || type === "warnning"
          ? "#F57C00"
          : "#49b1f5";
  toastState.icon =
    type === "error"
      ? "iconfont iconcuowu"
      : type === "success"
        ? "iconfont iconchenggong"
        : "";
  toastState.show = true;
  clearTimeout(timer);
  timer = setTimeout(() => {
    toastState.show = false;
  }, duration);
}

export default {
  install(app) {
    app.config.globalProperties.$toast = showToast;
  }
};
