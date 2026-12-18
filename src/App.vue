<template>
  <v-app id="app">
    <!-- 导航栏 -->
    <TopNavBar></TopNavBar>
    <!-- 侧边导航栏 -->
    <SideNavBar></SideNavBar>
    <!-- 内容 -->
    <v-main>
      <router-view :key="$route.fullPath" />
    </v-main>
    <!-- 页脚 -->
    <Footer></Footer>
    <!-- 返回顶部 -->
    <BackTop></BackTop>
    <!-- 搜索模态框 -->
    <searchModel></searchModel>
    <!-- 登录模态框 -->
    <LoginModel></LoginModel>
    <!-- 注册模态框 -->
    <RegisterModel></RegisterModel>
    <!-- 忘记密码模态框 -->
    <ForgetModel></ForgetModel>
    <!-- 绑定邮箱模态框 -->
    <EmailModel></EmailModel>
    <!-- 音乐播放器 -->
    <Player v-if="blogInfo.websiteConfig.isMusicPlayer == 1 && !isMobile" />
    <!-- 聊天室 -->
    <ChatRoom v-if="blogInfo.websiteConfig.isChatRoom == 1"></ChatRoom>
    <!-- 图片预览 -->
    <vue-easy-lightbox
      :visible="preview.visible"
      :imgs="preview.images"
      :index="preview.index"
      @hide="closePreview"
    ></vue-easy-lightbox>
    <!-- 全局提示 -->
    <Toast></Toast>
  </v-app>
</template>

<script>
import TopNavBar from "./components/layout/TopNavBar.vue";
import SideNavBar from "./components/layout/SideNavBar.vue";
import Footer from "./components/layout/Footer.vue";
import BackTop from "./components/BackTop.vue";
import searchModel from "./components/model/SearchModel.vue";
import LoginModel from "./components/model/LoginModel.vue";
import RegisterModel from "./components/model/RegisterModel.vue";
import ForgetModel from "./components/model/ForgetModel.vue";
import EmailModel from "./components/model/EmailModel.vue";
import Player from "./components/zw-player/player.vue";
import ChatRoom from "./components/ChatRoom.vue";
import Toast from "./components/toast/Toast.vue";
import VueEasyLightbox from "vue-easy-lightbox";
import "vue-easy-lightbox/external-css/vue-easy-lightbox.css";

export default {
  components: {
    TopNavBar,
    SideNavBar,
    Footer,
    BackTop,
    searchModel,
    LoginModel,
    RegisterModel,
    ForgetModel,
    EmailModel,
    Player,
    ChatRoom,
    Toast,
    VueEasyLightbox
  },
  created() {
    this.getBlogInfo();
    this.axios.post("/api/blog/blogInfo/report");
  },
  methods: {
    getBlogInfo() {
      this.axios.get("/api/blog/blogInfo").then(({ data }) => {
        this.$store.commit("checkBlogInfo", data.data);
      });
    },
    closePreview() {
      this.$store.commit("closePreview");
    }
  },
  computed: {
    blogInfo() {
      return this.$store.state.blogInfo;
    },
    preview() {
      return this.$store.state.preview;
    },
    isMobile() {
      return navigator.userAgent.match(
        /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
      );
    }
  }
};
</script>
