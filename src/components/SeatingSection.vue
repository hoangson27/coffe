<script setup>
import { seatingOptions } from '../data/seatingOptions';
import { cafeImages } from '../data/cafeImages';
</script>

<template>
  <section id="goc-ngoi" class="seating-section section" aria-labelledby="seating-title">
    <div class="container">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow">Chọn nhịp</p>
          <h2 id="seating-title">Chọn một góc để ngồi</h2>
        </div>
        <p>
          Có chỗ để tập trung, có chỗ để nói chuyện, cũng có những góc chỉ dành cho một buổi
          ngồi thật chậm.
        </p>
      </div>

      <div class="seating-section__grid">
        <article v-for="option in seatingOptions" :key="option.title" class="seating-card">
          <img :src="option.image.src" :alt="option.image.alt" loading="lazy" />
          <div class="seating-card__content">
            <h3>{{ option.title }}</h3>
            <p>{{ option.text }}</p>
          </div>
        </article>
      </div>

      <div class="seating-section__detail">
        <img :src="cafeImages.redMirror.src" :alt="cafeImages.redMirror.alt" loading="lazy" />
        <div>
          <p class="eyebrow">Chi tiết nhỏ</p>
          <h3>Đen của thép, đỏ của gạch, xanh của cây.</h3>
          <p>
            Những chi tiết industrial và decor hoài niệm được tiết chế để không gian có chất riêng,
            nhưng vẫn đủ mềm để bạn muốn ở lại.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
