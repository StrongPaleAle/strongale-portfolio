<script setup lang="ts">
  import { h, type Component } from "vue";
  const { href, target, component } = defineProps<{
    name: string | string[];
    href?: string;
    target?: string;
    icon: string;
    linkClass?: string;
    isActive: boolean;
    component?: Component;
  }>();
  defineEmits<{
    (e: "click"): void;
  }>();
  const defaultComponent = component || (href ? "a" : "button");
  const linkNode = h(defaultComponent, { href, target });
</script>
<template>
  <li class="main-nav__item">
    <component
      :is="linkNode"
      class="main-nav__link"
      :class="[linkClass, { active: isActive }]"
      @click="$emit('click')"
    >
      <span class="nav-icon" aria-hidden="true">
        <svg class="icon-svg"><use :href="`#${icon}`" /></svg>
      </span>
      <template v-if="Array.isArray(name)">
        <span class="show-desktop">{{ name[0] }}</span>
        <span class="show-mobile">{{ name[1] }}</span>
      </template>
      <span v-else class="main-nav__text">{{ name }}</span>
    </component>
  </li>
</template>
<style lang="scss">
  @use "@/scss/mixins/buttons" as *;
  .main-nav__item {
    font-size: var(--link-size);
    padding: 0 1em;
    .nav-icon {
      display: var(--display-icons);
      font-size: 1.5em;
      line-height: 1;
      margin-inline: auto;
      margin-bottom: 2px;
    }
    .main-nav__link:not(.button-link) {
      @include nav-link;
    }

    .button-link {
      @media (max-width: 767.99px) {
        @include nav-link;
      }

      @media (min-width: 768px) {
        @include button;
      }
    }
    @media (min-width: 768px) {
      &:last-child {
        margin-right: 10px;
      }
    }
    @media (max-width: 399.99px) {
      &:first-child {
        display: none;
      }
    }
  }
</style>
