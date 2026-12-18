<template>
  <div class="social-share">
    <a
      v-for="site in sites"
      :key="site"
      :title="names[site]"
      @click.prevent="share(site)"
    >
      <i :class="icons[site]" />
    </a>
  </div>
</template>

<script>
export default {
  props: {
    config: {
      type: Object,
      default: () => ({ sites: [] })
    }
  },
  computed: {
    sites() {
      return this.config.sites || [];
    },
    names() {
      return { qzone: "QQ空间", wechat: "微信", weibo: "微博", qq: "QQ" };
    },
    icons() {
      return {
        qzone: "iconfont iconqq",
        wechat: "iconfont iconerweima",
        weibo: "iconfont iconweibo",
        qq: "iconfont iconqq"
      };
    }
  },
  methods: {
    share(site) {
      if (site === "wechat") {
        this.$toast({ type: "warnning", message: "请使用微信扫一扫分享" });
        return;
      }
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(document.title);
      const links = {
        qzone: `https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=${url}&title=${title}`,
        weibo: `https://service.weibo.com/share/share.php?url=${url}&title=${title}`,
        qq: `https://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${title}`
      };
      window.open(links[site], "_blank", "width=600,height=500");
    }
  }
};
</script>

<style scoped>
.social-share {
  display: flex;
  align-items: center;
  gap: 10px;
}
.social-share a {
  color: #8a8a8a;
  cursor: pointer;
}
.social-share a:hover {
  color: #00a1d6;
}
</style>
