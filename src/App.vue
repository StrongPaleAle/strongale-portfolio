<script setup lang="ts">
  import { ref, onMounted } from "vue";
  import { options } from "./utils/options";

  import TheNav from "./components/nav/TheNav.vue";
  // import CanvasCover from './components/legacy/CanvasCover.vue';
  // import CanvasBackground from './components/legacy/CanvasBackground.vue';
  // import VideoBackground from './components/VideoBackground.vue';
  // import CoverStatic from './components/CoverStatic.vue';

  import SectionHero from "./components/SectionHero.vue";
  import SectionAbout from "./components/SectionAbout.vue";
  import SectionPortfolio from "./components/SectionPortfolio.vue";
  import SectionContact from "./components/SectionContact.vue";
  import TheFooter from "./components/TheFooter.vue";
  import TheLoader from "./components/TheLoader.vue";
  import TheTooltip from "./components/TheTooltip.vue";

  //let enableVideo = ref<boolean>(!options.prefersReducedData && !options.prefersReducedMotion);
  let removeLoader = ref<boolean>(false);

  onMounted(() => {
    window.addEventListener("load", () => {
      options.isLoaded = true;
      console.log(window.location.hash);
      if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        const targetOffset = target?.getBoundingClientRect().top;
        console.log(target);
        setTimeout(() => {
          window.scrollTo({
            top: targetOffset,
            behavior: "smooth",
          });
        }, 100);
      }
      setTimeout(() => {
        removeLoader.value = true;
      }, 500);
    });
  });
</script>

<template>
  <TheLoader :class="{ hidden: removeLoader }" />
  <div
    class="app-inner"
    :class="{ blocked: !options.isLoaded, modalOpen: options.isModalOpen }"
  >
    <!-- <CanvasBackground v-if="enableVideo" />
    <CoverStatic v-else /> -->
    <!-- <CanvasBackground /> -->
    <!-- <CanvasCover /> -->
    <TheNav />
    <main id="wrapper">
      <SectionHero />
      <SectionAbout />
      <SectionPortfolio />
      <SectionContact />
    </main>
    <TheFooter />
  </div>
  <TheTooltip />
</template>

<style lang="scss">
  @forward "./scss/style.scss";
  .app-inner {
    --bg-shade: color-mix(in srgb, var(--bg-light) 20%, var(--bg-medium));
    background-color: var(--app-bg);
    background-image: conic-gradient(
      from 240deg at 50% 10%,
      var(--app-shade),
      var(--app-bg),
      var(--app-shade),
      var(--app-bg),
      var(--app-shade),
      var(--app-bg),
      var(--app-shade),
      var(--app-bg),
      var(--app-shade),
      var(--app-bg),
      var(--app-shade)
    );
    position: relative;
    overflow: hidden;

    &.blocked,
    &.modal-open {
      max-height: calc(100vh + 1px);
    }
  }
  #wrapper {
    position: relative;
    flex-flow: column nowrap;
    overflow: hidden;

    > section {
      position: relative;
      min-height: 100vh;
      min-height: 100dvh;

      + section {
        padding-block: 20vh;
      }
    }
  }
</style>
