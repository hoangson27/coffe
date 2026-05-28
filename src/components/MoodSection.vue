<script setup>
import { cafeImages } from '../data/cafeImages';
</script>

<template>
  <section class="mood-section section" aria-labelledby="mood-title">
    <div class="mood-section__image">
      <img :src="cafeImages.privateGarden.src" :alt="cafeImages.privateGarden.alt" loading="lazy" />
    </div>
    <div class="container mood-section__content">
      <p class="eyebrow">Mood</p>
      <h2 id="mood-title">Một góc nhỏ để ngày trôi chậm hơn</h2>
      <p>
        Không cần quá ồn ào. Chỉ cần một chỗ ngồi vừa đủ xanh, một ly nước quen, và vài phút
        để mọi thứ dịu lại.
      </p>
      <a class="button button--light" href="#dia-chi">Ghé quán hôm nay</a>
    </div>
  </section>
</template>
