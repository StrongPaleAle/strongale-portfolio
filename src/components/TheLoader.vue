<script setup lang="ts">
  import { ref } from "vue";
  import { options } from "../utils/options";
  const loaderWrapper = ref<HTMLElement | null>(null);

  defineExpose({
    loaderWrapper,
  });
</script>
<template>
  <div
    class="loader-wrapper"
    :class="{ loaded: options.isLoaded }"
    ref="loaderWrapper"
  >
    <div class="loader">
      <div class="loader__logo">
        <div class="masked-logo loader__logo-shadow"></div>
        <div class="masked-logo loader__logo-bottom"></div>
        <div class="masked-logo loader__logo-top"></div>
      </div>
      <p class="loader__text">
        Loading<br /><span>.</span><span>.</span><span>.</span>
      </p>
    </div>
  </div>
</template>
<style lang="scss">
  .loader-wrapper {
    --display: flex;

    position: fixed;
    inset: 0;
    background-color: var(--bg-heavy);
    background-image: linear-gradient(
      30deg,
      var(--bg-light-30),
      var(--bg-medium-50),
      var(--bg-heavy) 40%,
      var(--bg-heavy) 60%,
      var(--bg-medium-50),
      var(--bg-light-50)
    );
    z-index: 1000;
    display: var(--display);
    justify-content: center;
    align-items: center;
    transition: all 0.4s ease-in-out;
    opacity: 1;

    .loader {
      width: 150px;
      text-align: center;
      &__logo {
        position: relative;
        aspect-ratio: 1/1;
        :where(.masked-logo) {
          position: absolute;
          inset: 0;

          //opacity: 0.5;
        }
        &-top {
          filter: blur(2px);
          background-color: var(--accent-color);
          clip-path: url(#mask-logo);
        }
        &-bottom {
          --start-opacity: 0.85;
          inset: -20px;
          animation: fade-in-out 2s ease-in-out infinite;
          backdrop-filter: blur(6px);
          &::before {
            content: "";
            position: absolute;
            inset: 20px;
            transform: translateY(-3px);
            background-color: var(--accent-dark);
            clip-path: url(#fat-logo);
          }
        }
        &-shadow {
          --start-opacity: 0.3;
          inset: -5px;
          filter: blur(10px);
          clip-path: url(#fat-logo);
          animation:
            spin-gradient 2s linear infinite,
            fade-in-out 6s ease-in-out infinite;
          background-image: conic-gradient(
            from var(--gradient-angle),
            var(--accent-light-80),
            var(--accent-color-80),
            var(--accent-dark),
            var(--accent-color-80),
            var(--accent-light-80)
          );
        }
      }
      &__text {
        font-size: 1.5rem;
        text-transform: uppercase;
        font-weight: 600;
        margin-top: 2em;
        span {
          display: inline-block;
          animation: bump 1s ease-in infinite;
          &:nth-child(2) {
            animation-delay: 0.2s;
          }
          &:nth-child(3) {
            animation-delay: 0.4s;
          }
        }
      }
    }
    &.loaded {
      opacity: 0;
    }
    &.hidden {
      --display: none;
      pointer-events: none;
    }
  }
</style>
