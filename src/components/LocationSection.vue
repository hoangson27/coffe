<script setup>
import { cafeImages } from '../data/cafeImages';
import { cafeContact, contactInfo } from '../data/contactInfo';
</script>

<template>
  <section id="dia-chi" class="location-section section" aria-labelledby="location-title">
    <div class="container location-section__grid">
      <div class="location-section__content">
        <p class="eyebrow">Ghé quán</p>
        <h2 id="location-title">Ghé quán khi bạn cần một khoảng xanh</h2>
        <p>
          Lưu địa chỉ, rủ một người bạn hoặc ghé một mình trong khung giờ bạn cần yên hơn một chút.
        </p>
        <dl class="location-section__list">
          <div v-for="item in contactInfo" :key="item.label">
            <dt>{{ item.label }}</dt>
            <dd>
              <a v-if="item.href" :href="item.href" target="_blank" rel="noreferrer">{{ item.value }}</a>
              <span v-else>{{ item.value }}</span>
            </dd>
          </div>
        </dl>
        <div class="location-section__actions" aria-label="Liên hệ và chỉ đường">
          <a class="button" :href="cafeContact.mapsUrl" target="_blank" rel="noreferrer">
            Mở Google Maps
          </a>
          <a class="button button--ghost" :href="cafeContact.bookingUrl" target="_blank" rel="noreferrer">
            Nhắn tin đặt bàn
          </a>
        </div>
      </div>

      <figure class="location-section__image">
        <img :src="cafeImages.entrance.src" :alt="cafeImages.entrance.alt" loading="lazy" />
        <figcaption>
          <strong>{{ cafeContact.shortAddress }}</strong>
          <span>Lối vào nhiều cây, gỗ ấm và khoảng sáng vừa đủ.</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
