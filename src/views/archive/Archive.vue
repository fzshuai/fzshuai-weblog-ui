<template>
  <div>
    <!-- banner -->
    <div class="banner" :style="cover">
      <h1 class="banner-title">归档</h1>
    </div>
    <!-- 归档列表 -->
    <v-card class="blog-container">
      <div class="timeline">
        <div class="timeline-title">目前共计{{ count }}篇文章，继续加油</div>
        <div
          v-for="item of archiveList"
          :key="item.articleId"
          class="timeline-item"
        >
          <span class="timeline-dot"></span>
          <span class="time">{{ $filters.date(item.createTime) }}</span>
          <router-link
            :to="'/articles/' + item.articleId"
          >
            {{ item.articleTitle }}
          </router-link>
        </div>
      </div>
      <!-- 分页按钮 -->
      <v-pagination
        v-model="current"
        color="#00C4B6"
        :length="Math.ceil(count / 10)"
        total-visible="7"
      />
    </v-card>
  </div>
</template>

<script>
export default {
  created() {
    this.listArchives();
  },
  data() {
    return {
      current: 1,
      count: 0,
      archiveList: []
    };
  },
  methods: {
    listArchives() {
      this.axios
        .get("/api/blog/article/articles/archives", {
          params: { current: this.current }
        })
        .then(({ data }) => {
          this.archiveList = data.data.recordList;
          this.count = data.data.count;
        });
    }
  },
  computed: {
    cover() {
      let cover = "";
      this.$store.state.blogInfo.blogPageList.forEach(item => {
        if (item.pageLabel == "archive") {
          cover = item.pageCoverUrl;
        }
      });
      return (
        "background: url(" +
        this.$img(cover, "cover") +
        ") center center / cover no-repeat"
      );
    }
  },
  watch: {
    current() {
      this.listArchives();
    }
  }
};
</script>

<style scoped>
.timeline {
  position: relative;
  padding: 1rem 0 1rem 1.25rem;
  margin-left: 0.5rem;
  border-left: 2px solid #e5e5e5;
}
.timeline-title {
  position: relative;
  margin-bottom: 1rem;
  font-weight: bold;
}
.timeline-item {
  position: relative;
  padding: 0.35rem 0;
}
.timeline-dot {
  position: absolute;
  left: -1.55rem;
  top: 0.75rem;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #00c4b6;
}
.time {
  font-size: 0.75rem;
  color: #555;
  margin-right: 1rem;
}
</style>
