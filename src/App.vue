<script setup>
import AppFooter from './components/AppFooter.vue';
import AppHeader from './components/AppHeader.vue';
import GallerySection from './components/GallerySection.vue';
import HeroSection from './components/HeroSection.vue';
import IntroSection from './components/IntroSection.vue';
import LocationSection from './components/LocationSection.vue';
import MenuSection from './components/MenuSection.vue';
import MoodSection from './components/MoodSection.vue';
import SeatingSection from './components/SeatingSection.vue';
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <IntroSection />
    <GallerySection />
    <SeatingSection />
    <MenuSection />
    <MoodSection />
    <LocationSection />
  </main>
  <AppFooter />
</template>
