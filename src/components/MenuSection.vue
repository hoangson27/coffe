<script setup>
import { menuGroups, signatureItems } from '../data/menuItems';
</script>

<template>
  <section id="menu" class="menu-section section" aria-labelledby="menu-title">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Menu</p>
        <h2 id="menu-title">Menu nhẹ cho những buổi ngồi lâu</h2>
        <p>
          Một vài món quen, một vài vị theo mùa. Đơn giản, dễ uống và hợp với những ngày bạn
          muốn ngồi lại chậm hơn.
        </p>
      </div>

      <div class="menu-section__signature" aria-label="Món gợi ý">
        <article v-for="item in signatureItems" :key="item.name">
          <span>Gợi ý</span>
          <h3>{{ item.name }}</h3>
          <p>{{ item.description }}</p>
        </article>
      </div>

      <div class="menu-section__grid">
        <article v-for="group in menuGroups" :key="group.title" class="menu-card">
          <div class="menu-card__header">
            <h3>{{ group.title }}</h3>
            <p>{{ group.description }}</p>
          </div>
          <ul class="menu-card__items">
            <li v-for="item in group.items" :key="item.name">
              <span>
                {{ item.name }}
                <em v-if="item.tag">{{ item.tag }}</em>
              </span>
              <span aria-hidden="true"></span>
              <strong>{{ item.price }}</strong>
            </li>
          </ul>
        </article>
      </div>

      <div class="menu-section__note">
        <p>Menu có thể thay đổi theo mùa và nguyên liệu trong ngày.</p>
        <a class="button" href="#dia-chi">Xem địa chỉ quán</a>
      </div>
    </div>
  </section>
</template>
