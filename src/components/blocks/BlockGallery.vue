<script setup lang="ts">
  import { onMounted, ref } from "vue";
  import { Slide } from "../../types";
  import { Splide, SplideSlide } from "@splidejs/vue-splide";
  import { options } from "../../utils/options";
  import BlockPicture from "./BlockPicture.vue";
  import BlockVideo from "./BlockVideo.vue";

  const props = defineProps<{
    slides: Partial<Slide>[] | undefined;
    label: string | undefined;
    parentD: string | "undefined";
  }>();
  const moreSlides = Boolean(props.slides?.length && props.slides?.length > 1);
  const myOptions: any | undefined = {
    focus: "center",
    autoWidth: true,
    autoHeight: true,
    rewind: true,
    arrows: moreSlides,
    gap: "0.5rem",
    breakpoints: {
      450: { autoWidth: false, perPage: 1, gap: "0" },
    },
  };

  const gallery = ref<InstanceType<typeof Splide>>();

  const onMoved = (
    splide: any,
    newIndex: number,
    prevIndex: number,
    destIndex: number,
  ) => {
    //console.log('moved', destIndex, newIndex, prevIndex);
    const oldSlide = splide.Components.Slides.getAt(prevIndex);
    const oldVideo = oldSlide.slide.querySelector("video");
    if (oldVideo) {
      oldVideo.pause();
    }
    const newSlide = splide.Components.Slides.getAt(newIndex);
    const newVideo = newSlide.slide.querySelector("video");
    if (
      newVideo &&
      !options.prefersReducedMotion &&
      !options.prefersReducedData
    ) {
      newVideo.play();
    }
    //console.log('oldSlide', oldSlide);
  };
  // create observer callback

  const isOpening = (mutationList, observer) => {
    for (const mutation of mutationList) {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "class"
      ) {
        //console.log('mutation', mutation);
        if (mutation.target.classList.contains("active")) {
          //console.log('mutation is-open');
          const splideContainer = mutation.target.querySelector(".splide");
          let sWidth = splideContainer.clientWidth;
          splideContainer.style.setProperty("--max-slide", sWidth + "px");
          setTimeout(() => {
            gallery.value?.splide?.refresh();
          }, 100);
        }
      }
    }
  };
  onMounted(() => {
    // Select the node that will be observed for mutations
    const pDialog = document.getElementById(props.parentD);

    if (pDialog) {
      // Options for the observer (which mutations to observe)
      const config = { attributes: true };
      // Create an observer instance linked to the callback function
      const observer = new MutationObserver(isOpening);
      // Start observing the target node for configured mutations
      observer.observe(pDialog, config);
    }
  });
</script>
<template>
  <Splide
    ref="gallery"
    :options="myOptions"
    :aria-label="label"
    @splide:moved="onMoved"
  >
    <SplideSlide v-for="slide in slides">
      <BlockPicture v-if="slide.tag == 'picture'" :picture="slide" />
      <BlockVideo v-if="slide.tag == 'video'" :video="slide" />
    </SplideSlide>
  </Splide>
</template>
<style lang="scss">
  .splide {
    --d-modifier: calc(
      var(--c-top) + var(--c-bottom) + var(--info-height, 125px) +
        var(--h-modifier) + var(--pt)
    );
    height: 100%;
    padding-bottom: 1.5rem;
    max-height: min(450px, 100vh - var(--d-modifier));

    .splide__track {
      height: 100%;
      cursor: grab;

      .splide__list {
        height: 100%;

        .splide__slide {
          height: 100%;
          max-height: 100%;
          //max-width: 100%;
          width: auto;
          display: flex;
          align-items: center;
          max-width: min(420px, 100vh - var(--d-modifier) - 1.5rem, 100%);

          .block-picture {
            height: 100%;
            max-height: min(420px, 100vh - var(--d-modifier) - 1.5rem, 100%);
            width: auto;
            max-width: min(420px, 100vh - var(--d-modifier) - 1.5rem, 100%);
            position: relative;
            margin: 0;

            video,
            img {
              display: block;
              margin: 0 auto;
              width: auto;
              height: auto;
              max-width: 100%;

              max-height: 100%;
              object-fit: contain;
            }

            .video-controls {
              font-size: 1.25em;
              opacity: 0.5;
              transition: opacity 0.25s ease-in-out;

              .indicator {
                opacity: 0;
                transition: opacity 0.25s ease-in-out;
              }
            }

            &.playing {
              .video-controls {
                opacity: 1;

                .indicator {
                  opacity: 0.7;
                }
              }
            }
          }

          &.is-active {
            .block-picture {
              .video-controls {
                opacity: 1;
              }
            }
          }
        }
      }

      &:active {
        cursor: grabbing;
      }
    }

    .splide__arrow {
      @extend .icon-link;
      position: absolute;

      svg {
        fill: currentColor;
      }

      &--prev {
        &::before {
          @include clip.angle(
            var(--clip-half),
            var(--clip-unit),
            var(--clip-half),
            var(--clip-double)
          );
        }

        &::after {
          @include clip.angle(
            var(--clip-unit),
            var(--clip-half),
            var(--clip-double),
            var(--clip-half)
          );
        }
      }
    }

    .splide__pagination {
      bottom: 0;

      .splide__pagination__page {
        border-radius: 0;
        rotate: 45deg;
        background-color: var(--accent-light-60);
        margin: 5px;

        &.is-active {
          background-color: var(--accent-color);
        }
      }
    }
  }
</style>
