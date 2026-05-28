<script setup>
import { cafeContact } from '../data/contactInfo';
</script>

<template>
  <div class="sticky-cta" aria-label="Hành động nhanh">
    <a class="button" :href="cafeContact.mapsUrl" target="_blank" rel="noreferrer">Chỉ đường</a>
    <a class="button button--ghost" :href="cafeContact.phoneUrl">Gọi quán</a>
  </div>
</template>
