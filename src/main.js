import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import store from "./store/index.js";
import vuetify from "./plugins/vuetify.js";
import axios from "axios";
import dayjs from "dayjs";
import NProgress from "nprogress";
import Toast from "./components/toast/index.js";
import InfiniteLoading from "./components/InfiniteLoading.vue";
import SocialShare from "./components/SocialShare.vue";
import defaultImage from "./utils/image.js";
import "animate.css";
import "nprogress/nprogress.css";
import "highlight.js/styles/atom-one-dark.css";
import "@mdi/font/css/materialdesignicons.css";
import "./assets/css/index.css";
import "./assets/css/iconfont.css";
import "./assets/css/markdown.css";

const app = createApp(App);

app.config.globalProperties.$filters = {
  date(value) {
    return dayjs(value).format("YYYY-MM-DD");
  },
  year(value) {
    return dayjs(value).format("YYYY");
  },
  hour(value) {
    return dayjs(value).format("HH:mm:ss");
  },
  time(value) {
    return dayjs(value).format("YYYY-MM-DD HH:mm:ss");
  },
  num(value) {
    return value >= 1000 ? (value / 1000).toFixed(1) + "k" : value;
  }
};

app.config.globalProperties.axios = axios;
app.config.globalProperties.$img = defaultImage;
app.config.globalProperties.$imagePreview = function ({ images, index }) {
  store.commit("previewImage", {
    images: images.map(image => defaultImage(image, "photo")),
    index
  });
};

app.component("infinite-loading", InfiniteLoading);
app.component("share", SocialShare);

app.use(router);
app.use(store);
app.use(vuetify);
app.use(Toast);

router.beforeEach((to, from, next) => {
  NProgress.start();
  if (to.meta.title) {
    document.title = to.meta.title;
  }
  next();
});

router.afterEach(() => {
  window.scrollTo({ top: 0, behavior: "instant" });
  NProgress.done();
});

axios.interceptors.response.use(
  response => {
    if (response.data && response.data.code === 50000) {
      app.config.globalProperties.$toast({ type: "error", message: "系统异常" });
    }
    return response;
  },
  error => Promise.reject(error)
);

app.mount("#app");
