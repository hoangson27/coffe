<script setup>
import { cafeContact } from '../data/contactInfo';
import { navigationItems } from '../data/navigation';
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <a class="footer__brand" href="#top">Vườn Trống Sân</a>
        <p>Một góc cafe xanh, yên tĩnh và đầy chất riêng giữa phố.</p>
      </div>
      <nav class="footer__nav" aria-label="Điều hướng cuối trang">
        <a v-for="item in navigationItems" :key="item.href" :href="item.href">{{ item.label }}</a>
        <a :href="cafeContact.facebookUrl" target="_blank" rel="noreferrer">Facebook</a>
        <a :href="cafeContact.instagramUrl" target="_blank" rel="noreferrer">Instagram</a>
      </nav>
      <p class="footer__copyright">© 2026 Vườn Trống Sân. All rights reserved.</p>
    </div>
  </footer>
</template>
