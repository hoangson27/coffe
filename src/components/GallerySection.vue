<script setup>
import { galleryImages } from '../data/cafeImages';
</script>

<template>
  <section class="gallery-section section" aria-labelledby="gallery-title">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Góc nhìn</p>
        <h2 id="gallery-title">Mỗi góc ngồi là một cảm giác khác nhau</h2>
        <p>
          Từ khu trong nhà ấm yên, khoảng sân nhiều cây, đến góc nhỏ bên tường đá — mọi thứ
          được giữ vừa đủ mộc, vừa đủ riêng.
        </p>
      </div>

      <div class="gallery-section__grid">
        <figure
          v-for="image in galleryImages"
          :key="image.src"
          class="gallery-card"
          :class="image.className"
        >
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <figcaption>{{ image.caption }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
