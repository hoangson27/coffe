<script setup>
import { cafeImages } from '../data/cafeImages';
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
      <p class="hero-section__lead">Một góc cafe xanh, yên tĩnh và đầy chất riêng giữa phố.</p>
      <p class="hero-section__support">
        Có cây, có nắng, có những chiếc bàn nhỏ để bạn ngồi lại lâu hơn một chút.
      </p>
      <div class="hero-section__actions">
        <a class="button" href="#khong-gian" aria-label="Xem không gian quán Vườn Trống Sân">
          Xem không gian
        </a>
        <a class="button button--ghost" href="#menu" aria-label="Xem menu Vườn Trống Sân">
          Xem menu
        </a>
      </div>
    </div>

    <a class="hero-section__scroll" href="#khong-gian" aria-label="Cuộn xuống phần không gian">
      <span></span>
    </a>
  </section>
</template>
