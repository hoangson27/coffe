<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { cafeContact } from '../data/contactInfo';
import { navigationItems } from '../data/navigation';

const isScrolled = ref(false);
const isMenuOpen = ref(false);

function updateHeader() {
  isScrolled.value = window.scrollY > 16;
}

function closeMenu() {
  isMenuOpen.value = false;
}

onMounted(() => {
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateHeader);
});
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': isScrolled, 'is-menu-open': isMenuOpen }">
    <a class="header__brand" href="#top" aria-label="Về đầu trang Vườn Trống Sân" @click="closeMenu">
      <span class="header__brand-mark">VTS</span>
      <span>Vườn Trống Sân</span>
    </a>

    <nav class="header__nav" aria-label="Điều hướng chính">
      <a v-for="item in navigationItems" :key="item.href" :href="item.href" @click="closeMenu">
        {{ item.label }}
      </a>
    </nav>

    <a class="button button--small header__cta" :href="cafeContact.mapsUrl" target="_blank" rel="noreferrer">
      Chỉ đường
    </a>

    <button
      class="header__toggle"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-controls="mobile-navigation"
      aria-label="Mở menu điều hướng"
      @click="isMenuOpen = !isMenuOpen"
    >
      <!-- wrapper to keep the visual lines inside the button for responsive layouts -->
      <span class="header__toggle-lines" aria-hidden="true">
        <span class="header__toggle-line"></span>
        <span class="header__toggle-line"></span>
      </span>
    </button>

    <div id="mobile-navigation" class="header__drawer">
      <a v-for="item in navigationItems" :key="item.href" :href="item.href" @click="closeMenu">
        {{ item.label }}
      </a>
      <a class="button button--small" :href="cafeContact.mapsUrl" target="_blank" rel="noreferrer" @click="closeMenu">
        Chỉ đường
      </a>
    </div>
  </header>
</template>
