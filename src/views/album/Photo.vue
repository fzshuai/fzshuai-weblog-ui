<template>
  <div>
    <!-- banner -->
    <div class="banner" :style="cover">
      <h1 class="banner-title">{{ photoAlbumName }}</h1>
    </div>
    <!-- 相册列表 -->
    <v-card class="blog-container">
      <div class="photo-wrap">
        <img
          v-for="(item, index) of photoList"
          class="photo"
          :key="index"
          :src="$img(item, 'photo')"
          @click="preview(index)"
        />
      </div>
      <!-- 无限加载 -->
      <infinite-loading @infinite="infiniteHandler">
        <template #no-more><div /></template>
        <template #no-results><div /></template>
      </infinite-loading>
    </v-card>
  </div>
</template>

<script>
export default {
  data: function() {
    return {
      photoAlbumName: "",
      photoAlbumCover: "",
      photoList: [],
      current: 1,
      size: 10
    };
  },
  methods: {
    preview(index) {
      this.$imagePreview({
        images: this.photoList,
        index: index
      });
    },
    infiniteHandler($state) {
      this.axios
        .get("/api/blog/albums/" + this.$route.params.albumId + "/photos", {
          params: {
            current: this.current,
            size: this.size
          }
        })
        .then(({ data }) => {
          this.photoAlbumCover = data.data.photoAlbumCoverUrl;
          this.photoAlbumName = data.data.photoAlbumName;
          if (data.data.photoList.length) {
            this.current++;
            this.photoList.push(...data.data.photoList);
            $state.loaded();
          } else {
            $state.complete();
          }
        });
    }
  },
  computed: {
    cover() {
      return (
        "background: url(" +
        this.$img(this.photoAlbumCover, "cover") +
        ") center center / cover no-repeat"
      );
    }
  }
};
</script>

<style scoped>
.photo-wrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  cursor: pointer;
}
@media (max-width: 1024px) {
  .photo-wrap {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 759px) {
  .photo-wrap {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
