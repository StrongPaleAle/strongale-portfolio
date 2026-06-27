<script setup lang="ts">
  import { Info } from "../../types";

  const props = defineProps<{
    info: Partial<Info>;
  }>();
</script>
<template>
  <div class="single-info | flex items-center gap-em-05">
    <span
      class="circle-icon bg-accent-color text-text-negative"
      aria-hidden="true"
      v-if="info.icon"
    >
      <svg class="icon-svg"><use :href="`#${info.icon}`" /></svg>
    </span>

    <span>
      <span
        class="font-bold text-accent-color"
        :class="{ 'visually-hidden': info.hiddenLabel }"
      >
        {{ info.label }}:
      </span>

      <a
        v-if="info.link"
        :href="info.link"
        class="single-info__value"
        target="_blank"
        data-tooltip="Visit the website"
        rel="external"
      >
        {{ info.value }}<svg class="icon-svg"><use href="#open_in_new" /></svg>
        <span class="visually-hidden">(Opens in a new tab)</span>
      </a>
      <span v-else class="single-info__value">
        {{ info.value }}
      </span>
    </span>
  </div>
</template>
<style lang="scss" scoped>
  .single-info {
    flex-wrap: nowrap;

    &__value {
      display: block;
      padding-bottom: 3px;
      display: -webkit-box;
      //flex-basis: 100%;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
    }
  }
</style>
