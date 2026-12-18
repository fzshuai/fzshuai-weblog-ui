<template>
  <div>
    <div class="banner" :style="cover">
      <h1 class="banner-title">个人中心</h1>
    </div>
    <v-card class="blog-container">
      <div>
        <span class="info-title">基本信息</span>
      </div>
      <v-row class="info-wrapper">
        <v-col md="3" cols="12">
          <v-avatar size="140">
            <img :src="$img(this.$store.state.avatar, 'avatar')" />
          </v-avatar>
        </v-col>
        <v-col md="7" cols="12">
          <v-text-field
            v-model="userInfo.nickname"
            label="昵称"
            placeholder="请输入您的昵称"
          />
          <v-text-field
            v-model="userInfo.webSite"
            class="mt-7"
            label="个人网站"
            placeholder="http://你的网址"
          />
          <v-text-field
            v-model="userInfo.intro"
            class="mt-7"
            label="简介"
            placeholder="介绍下自己吧"
          />
          <v-btn variant="outlined" class="mt-5" @click="updateUserInfo">
            修改
          </v-btn>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {
        userId: this.$store.state.userId,
        nickname: this.$store.state.nickname,
        intro: this.$store.state.intro,
        webSite: this.$store.state.webSite,
        loginType: this.$store.state.loginType
      }
    };
  },
  methods: {
    updateUserInfo() {
      this.axios.put("/api/system/user/info", this.userInfo).then(({ data }) => {
        if (data.code == 200) {
          this.$store.commit("updateUserInfo", this.userInfo);
          this.$toast({ type: "success", message: "修改成功" });
        } else {
          this.$toast({ type: "error", message: data.message });
        }
      });
    }
  },
  computed: {
    cover() {
      let cover = "";
      this.$store.state.blogInfo.blogPageList.forEach(item => {
        if (item.pageLabel == "user") {
          cover = item.pageCoverUrl;
        }
      });
      return (
        "background: url(" +
        this.$img(cover, "cover") +
        ") center center / cover no-repeat"
      );
    }
  }
};
</script>

<style scoped>
.info-title {
  font-size: 1.25rem;
  font-weight: bold;
}
.info-wrapper {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
