<script setup>
import { cafeImages } from '../data/cafeImages';
import { contactInfo } from '../data/contactInfo';
</script>

<template>
  <section id="dia-chi" class="location-section section" aria-labelledby="location-title">
    <div class="container location-section__grid">
      <div class="location-section__content">
        <p class="eyebrow">Ghé quán</p>
        <h2 id="location-title">Ghé quán khi bạn cần một khoảng xanh</h2>
        <dl class="location-section__list">
          <div v-for="item in contactInfo" :key="item.label">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
        <div class="location-section__actions" aria-label="Liên hệ và chỉ đường">
          <button class="button" type="button" disabled title="TODO: Google Maps link">
            Mở Google Maps
          </button>
          <button class="button button--ghost" type="button" disabled title="TODO: Hotline hoặc link nhắn tin">
            Nhắn tin đặt bàn
          </button>
        </div>
      </div>

      <figure class="location-section__image">
        <img :src="cafeImages.entrance.src" :alt="cafeImages.entrance.alt" loading="lazy" />
        <figcaption>Lối vào nhiều cây, gỗ ấm và khoảng sáng vừa đủ.</figcaption>
      </figure>
    </div>
  </section>
</template>
