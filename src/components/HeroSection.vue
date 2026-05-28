<script setup>
import { cafeImages } from '../data/cafeImages';
import { cafeContact } from '../data/contactInfo';

const heroFacts = [
  { value: '07:00', label: 'Mở cửa mỗi ngày' },
  { value: '2 khu', label: 'Trong nhà & ngoài trời' },
  { value: '25k+', label: 'Đồ uống dễ bắt đầu' },
];
</script>

<template>
  <section id="top" class="hero-section" aria-labelledby="hero-title">
    <img
      class="hero-section__image"
      :src="cafeImages.hero.src"
      :alt="cafeImages.hero.alt"
      fetchpriority="high"
      loading="eager"
    />
    <div class="hero-section__overlay"></div>

    <div class="hero-section__content container">
      <p class="eyebrow">Industrial garden cafe</p>
      <h1 id="hero-title">Vườn Trống Sân</h1>
      <p class="hero-section__lead">Một góc cafe xanh, yên tĩnh và đủ riêng để bạn ngồi lại lâu hơn.</p>
      <p class="hero-section__support">
        Có cây, có nắng, có khu trong nhà và ngoài trời cho làm việc, hẹn bạn hoặc chỉ đơn giản là nghỉ một nhịp.
      </p>
      <div class="hero-section__actions">
        <a class="button" :href="cafeContact.mapsUrl" target="_blank" rel="noreferrer">
          Chỉ đường tới quán
        </a>
        <a class="button button--ghost" href="#menu">
          Xem menu
        </a>
      </div>

      <ul class="hero-section__facts" aria-label="Thông tin nhanh về Vườn Trống Sân">
        <li v-for="fact in heroFacts" :key="fact.label">
          <strong>{{ fact.value }}</strong>
          <span>{{ fact.label }}</span>
        </li>
      </ul>
    </div>

    <aside class="hero-section__visit" aria-label="Thông tin ghé quán">
      <span>Đang nhận khách</span>
      <strong>{{ cafeContact.shortAddress }}</strong>
      <small>{{ cafeContact.hours }}</small>
    </aside>

    <a class="hero-section__scroll" href="#khong-gian" aria-label="Cuộn xuống phần không gian">
      <span></span>
    </a>
  </section>
</template>
