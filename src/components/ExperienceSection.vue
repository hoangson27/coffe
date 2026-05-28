<script setup>
import { experienceItems } from '../data/experienceItems';
</script>

<template>
  <section id="trai-nghiem" class="experience-section section" aria-labelledby="experience-title">
    <div class="container">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow">Hợp gu</p>
          <h2 id="experience-title">Đến quán cho đúng nhịp của bạn</h2>
        </div>
        <p>
          Một landing page đẹp không chỉ khoe ảnh. Nó cần giúp khách tưởng tượng được họ sẽ ngồi ở đâu,
          đi với ai và buổi ghé quán sẽ diễn ra như thế nào.
        </p>
      </div>

      <div class="experience-section__grid">
        <article v-for="item in experienceItems" :key="item.title" class="experience-card">
          <span>{{ item.detail }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
