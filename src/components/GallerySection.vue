<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { galleryImages } from '../data/cafeImages';

const selectedImage = ref(null);

function openImage(image) {
  selectedImage.value = image;
}

function closeImage() {
  selectedImage.value = null;
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeImage();
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <section class="gallery-section section" aria-labelledby="gallery-title">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Góc nhìn</p>
        <h2 id="gallery-title">Mỗi góc ngồi là một cảm giác khác nhau</h2>
        <p>
          Từ khu trong nhà ấm yên, khoảng sân nhiều cây, đến góc nhỏ bên tường đá, mọi thứ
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
          <button type="button" @click="openImage(image)">
            <img :src="image.src" :alt="image.alt" loading="lazy" />
          </button>
          <figcaption>{{ image.caption }}</figcaption>
        </figure>
      </div>
    </div>

    <div v-if="selectedImage" class="gallery-lightbox" role="dialog" aria-modal="true" :aria-label="selectedImage.caption">
      <button class="gallery-lightbox__backdrop" type="button" aria-label="Đóng ảnh" @click="closeImage"></button>
      <figure class="gallery-lightbox__content">
        <button class="gallery-lightbox__close" type="button" aria-label="Đóng ảnh" @click="closeImage">×</button>
        <img :src="selectedImage.src" :alt="selectedImage.alt" />
        <figcaption>{{ selectedImage.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>
