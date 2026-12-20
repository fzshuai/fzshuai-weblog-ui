<template>
  <div ref="shareRef" class="social-share">
    <a
      v-for="site in sites"
      :key="site"
      :class="['share-item', 'share-' + site, { active: site === 'wechat' && wechatVisible }]"
      :title="names[site]"
      @click.prevent="share(site)"
    >
      <i :class="icons[site]" />
      <transition name="fade">
        <div
          v-if="site === 'wechat' && wechatVisible"
          :class="['wechat-qrcode', 'is-' + placement]"
          :style="popupStyle"
          @click.stop
        >
          <h4>微信扫一扫分享</h4>
          <div class="qrcode">
            <img v-if="qrcodeUrl" :src="qrcodeUrl" alt="微信分享二维码" />
            <div v-else class="qrcode-loading">二维码生成中...</div>
          </div>
          <div class="help">
            <p>打开微信「扫一扫」</p>
            <p>即可将文章分享至朋友圈</p>
          </div>
        </div>
      </transition>
    </a>
  </div>
</template>

<script>
import QRCode from "qrcode";

export default {
  props: {
    config: {
      type: Object,
      default: () => ({ sites: [] })
    }
  },
  data() {
    return {
      wechatVisible: false,
      qrcodeUrl: "",
      placement: "top",
      // 弹窗中心相对 .social-share 的水平偏移（px），null 时沿用样式的居中
      popupLeft: null,
      // 小三角相对弹窗中心的偏移（px），保证小三角始终指向微信图标
      arrowOffset: 0
    };
  },
  computed: {
    popupStyle() {
      const style = { "--arrow-offset": this.arrowOffset + "px" };
      if (this.popupLeft != null) {
        style.left = this.popupLeft + "px";
      }
      return style;
    },
    sites() {
      return this.config.sites || [];
    },
    names() {
      return { qzone: "QQ空间", wechat: "微信", weibo: "微博", qq: "QQ" };
    },
    icons() {
      return {
        qzone: "mdi mdi-star-circle",
        wechat: "mdi mdi-wechat",
        weibo: "iconfont iconweibo",
        qq: "mdi mdi-qqchat"
      };
    }
  },
  watch: {
    "$route.fullPath"() {
      this.wechatVisible = false;
    }
  },
  mounted() {
    document.addEventListener("click", this.handleDocumentClick);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleDocumentClick);
  },
  methods: {
    async share(site) {
      if (site === "wechat") {
        await this.toggleWechat();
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
    },
    async toggleWechat() {
      if (this.wechatVisible) {
        this.wechatVisible = false;
        return;
      }
      const shareEl = this.$refs.shareRef;
      if (!shareEl) return;
      // 弹窗尺寸需与样式保持一致
      const POPUP_WIDTH = 152;
      const POPUP_HEIGHT = 200;
      const EDGE_GAP = 8;
      const shareRect = shareEl.getBoundingClientRect();
      const wechatEl = shareEl.querySelector(".share-wechat");
      const iconRect = wechatEl ? wechatEl.getBoundingClientRect() : shareRect;
      // 根据上下可用空间决定弹出方向，优先向上
      const spaceAbove = shareRect.top;
      const spaceBelow = window.innerHeight - shareRect.bottom;
      this.placement =
        spaceAbove >= POPUP_HEIGHT
          ? "top"
          : spaceBelow >= POPUP_HEIGHT
            ? "bottom"
            : spaceAbove >= spaceBelow
              ? "top"
              : "bottom";
      // 水平方向以微信图标为中心，但不能超出最近一个会裁剪溢出内容的祖先（如 v-card 默认 overflow hidden）和视口
      const clipRect = this.getClipRect(shareEl);
      const half = POPUP_WIDTH / 2;
      const iconCenter = iconRect.left + iconRect.width / 2;
      const minCenter = Math.max(clipRect.left, 0) + half + EDGE_GAP;
      const maxCenter = Math.min(clipRect.right, window.innerWidth) - half - EDGE_GAP;
      const center = Math.min(Math.max(iconCenter, minCenter), maxCenter);
      this.popupLeft = center - shareRect.left;
      this.arrowOffset = Math.max(-(half - 16), Math.min(half - 16, iconCenter - center));
      this.wechatVisible = true;
      if (this.qrcodeUrl) return;
      try {
        // 按 2 倍尺寸生成，高分屏下更清晰
        this.qrcodeUrl = await QRCode.toDataURL(window.location.href, {
          width: 260,
          margin: 1,
          errorCorrectionLevel: "M"
        });
      } catch (e) {
        this.wechatVisible = false;
        this.$toast({ type: "error", message: "二维码生成失败，请稍后重试" });
      }
    },
    /** 最近一个会裁剪溢出内容的祖先元素（如 v-card 默认 overflow hidden）的边界，没有则取视口 */
    getClipRect(el) {
      let node = el.parentElement;
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node);
        if (/(hidden|clip|auto|scroll)/.test(style.overflow + style.overflowX + style.overflowY)) {
          return node.getBoundingClientRect();
        }
        node = node.parentElement;
      }
      return { left: 0, right: window.innerWidth };
    },
    handleDocumentClick(event) {
      if (!this.$refs.shareRef || !this.$refs.shareRef.contains(event.target)) {
        this.wechatVisible = false;
      }
    }
  }
};
</script>

<style scoped>
.social-share {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}
.social-share a {
  color: #8a8a8a;
  cursor: pointer;
  transition: color 0.2s;
}
.social-share a:hover,
.social-share a.active {
  color: #00a1d6;
}
.social-share .share-qzone {
  color: #fdbe3d;
}
.social-share .share-qzone:hover,
.social-share .share-qzone.active {
  color: #f5b52e;
}
.social-share .share-wechat {
  color: #7bc549;
}
.social-share .share-wechat:hover,
.social-share .share-wechat.active {
  color: #67b238;
}
.social-share .share-qq {
  color: #56b6e7;
}
.social-share .share-qq:hover,
.social-share .share-qq.active {
  color: #3fa5db;
}
.social-share .share-weibo {
  color: #ff763b;
}
.social-share .share-weibo:hover,
.social-share .share-weibo.active {
  color: #f2601f;
}

.wechat-qrcode {
  position: absolute;
  z-index: 9;
  left: 50%;
  transform: translateX(-50%);
  width: 152px;
  padding-bottom: 6px;
  color: #666;
  font-size: 11px;
  text-align: center;
  background-color: #fff;
  border: 1px solid #eee;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}
.wechat-qrcode.is-top {
  bottom: 40px;
}
.wechat-qrcode.is-bottom {
  top: 40px;
}
.wechat-qrcode::after {
  content: "";
  position: absolute;
  left: calc(50% + var(--arrow-offset, 0px));
  margin-left: -6px;
  width: 0;
  height: 0;
  border-width: 6px;
  border-style: solid;
}
.wechat-qrcode.is-top::after {
  bottom: -12px;
  border-color: #fff transparent transparent transparent;
}
.wechat-qrcode.is-bottom::after {
  top: -12px;
  border-color: transparent transparent #fff transparent;
}
.wechat-qrcode h4 {
  height: 22px;
  margin: 0;
  padding: 0;
  color: #777;
  font-size: 11px;
  font-weight: normal;
  line-height: 22px;
  background-color: #f3f3f3;
  border-radius: 4px 4px 0 0;
}
.wechat-qrcode .qrcode {
  width: 130px;
  height: 130px;
  margin: 8px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.wechat-qrcode .qrcode img {
  width: 130px;
  height: 130px;
}
.wechat-qrcode .qrcode-loading {
  color: #999;
}
.wechat-qrcode .help p {
  /* 覆盖 Vuetify 全局 p { margin-bottom: 16px !important }，否则两行文案会被撑开 */
  margin: 0 !important;
  font-weight: normal;
  line-height: 14px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
