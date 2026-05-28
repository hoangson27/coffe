<script setup>
import { cafeImages } from '../data/cafeImages';
import { amenityItems } from '../data/experienceItems';

const highlights = ['Không gian xanh', 'Có khu trong nhà và ngoài trời', 'Nhiều góc ngồi riêng tư'];
</script>

<template>
  <section id="khong-gian" class="intro-section section" aria-labelledby="intro-title">
    <div class="container intro-section__grid">
      <div class="intro-section__image-wrap">
        <img :src="cafeImages.indoor.src" :alt="cafeImages.indoor.alt" loading="lazy" />
      </div>

      <div class="intro-section__content">
        <p class="eyebrow">Không gian</p>
        <h2 id="intro-title">Một khoảng nghỉ nhỏ giữa thành phố</h2>
        <p>
          Ở Vườn Trống Sân, chất công nghiệp của khung thép đen được làm mềm bằng cây xanh,
          gỗ ấm và ánh sáng tự nhiên. Không gian đủ thoáng để làm việc, đủ yên để đọc sách,
          và đủ riêng để gặp một người bạn lâu ngày.
        </p>
        <ul class="intro-section__highlights" aria-label="Điểm nổi bật của quán">
          <li v-for="item in highlights" :key="item">{{ item }}</li>
        </ul>
        <div class="intro-section__amenities" aria-label="Tiện ích tại quán">
          <span v-for="item in amenityItems" :key="item">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
