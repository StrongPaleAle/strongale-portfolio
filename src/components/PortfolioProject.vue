<script setup lang="ts">
  import { Project } from "../types";
  import IconLink from "./blocks/IconLink.vue";
  import IconButton from "./blocks/IconButton.vue";
  import { openDialog } from "../utils/dialog";
  import { computed } from "vue";

  const props = defineProps<{
    project: Partial<Project>;
    index: number;
  }>();

  const year = computed(() => {
    return props.project?.infos?.find((info) => info.label === "Year")?.value;
  });
</script>
<template>
  <div class="portfolio-item" :id="`portfolio-${project.slug}`">
    <div class="portfolio-item__image">
      <a
        :href="`#project-${project.slug}`"
        class="imag-inner"
        :aria-label="`View ${project.title} Details`"
        @click="openDialog(`project-${project.slug}`)"
      >
        <picture v-if="project.cover" class="portfolio-item__image-inner">
          <source
            v-for="image in project.cover.sources"
            :srcset="image.src"
            :type="image.type"
            :media="image.media"
          />
          <img
            :src="project.cover.img.src"
            :alt="project.cover.img.alt"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div
          v-if="project.cover?.overlay"
          class="overlay"
          :style="`background-image: url(${project.cover.overlay})`"
        ></div>
      </a>
    </div>
    <span class="portfolio-item__date">{{ year }}</span>

    <div class="portfolio-item__content">
      <a
        :href="`#project-${project.slug}`"
        @click="openDialog(`project-${project.slug}`)"
        class="btn-link block mb-em text-text-color"
      >
        <h3
          class="portfolio-item__title | ellipsis heading uppercase text-xlarge mt-em-05 mb-0"
        >
          {{ project.title }}
        </h3>
        <!-- <p v-if="project.subtitle" class="portfolio-item__description | content-text | text-small lh-loose text-text-color mb-em-05">
                    {{ project.subtitle }}
                </p> -->
      </a>
      <div class="portfolio-item__tags">
        <ul class="comma-list">
          <li
            v-for="tag in project.tags"
            :key="tag"
            class="comma-list__item | text-xsmall uppercase"
          >
            {{ tag }}
          </li>
        </ul>
      </div>
    </div>
    <div class="portfolio-item__links text-large">
      <IconLink
        :href="`#project-${project.slug}`"
        @click="openDialog(`project-${project.slug}`)"
        icon="icon_visibility"
        data-tooltip="View project"
      >
        View project
      </IconLink>

      <IconLink
        v-if="project.link"
        :href="project.link"
        icon="open_in_new"
        target="_blank"
        data-tooltip="Visit website"
      >
        Visit website
      </IconLink>

      <IconLink
        v-if="project.source"
        :href="project.source"
        icon="icon_source"
        target="_blank"
        data-tooltip="View source code"
      >
        View source
      </IconLink>
    </div>
  </div>
</template>
<style lang="scss">
  @use "@/scss/mixins/clip" as clip;
  .portfolio-item {
    --x: 0;
    --y: 0;
    --scale: 0;
    --em-spacing: 1em;
    --zIndex: 1;
    width: 100%;
    z-index: var(--zIndex);
    isolation: isolate;
    position: relative;
    padding: var(--em-spacing);
    opacity: 1;
    max-width: 430px;
    margin: 0 auto;

    &__image {
      width: 100%;
      max-width: 400px;
      margin-inline: auto;
      cursor: pointer;
      line-height: 0;
      position: relative;
      border-radius: 8px;

      will-change: transform;
      transform-style: preserve-3d;
      transform: perspective(5000px) rotateY(var(--rotateX))
        rotateX(var(--rotateY)) scale(0.8);
      aspect-ratio: 1 / 1;
      transition: all 0.3s ease-in-out;

      &::before,
      &::after {
        content: "";
        position: absolute;

        border-radius: inherit;
        background-color: var(--accent-dark);
        background: conic-gradient(
          from var(--gradient-angle),
          var(--accent-light-80),
          var(--accent-color-80),
          var(--accent-dark),
          var(--accent-color-80),
          var(--accent-light-80)
        );
      }

      /* shadow */
      &::before {
        inset: -0.5rem;
        border-radius: inherit;

        z-index: -1;
        transform: translateZ(-51px);
      }

      /* gradient thingy */
      &::after {
        z-index: -2;
        inset: 0rem;
        filter: blur(2.5rem);
        transform: translateZ(-50px);
      }

      picture {
        display: none;
        border-radius: inherit;
        width: 100%;
        height: 100%;
        object-fit: cover;

        > * {
          transform: scale(0.95);
          border-radius: inherit;
        }
      }

      > * {
        transform: translateZ(0);
        border-radius: inherit;
        //opacity: 0.8;
      }
    }

    //transform: translate(var(--x), var(--y)) scale(var(--scale));
    &__links {
      display: flex;
      gap: 1em;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      position: absolute;
      top: 4.8em;
      right: 0.2em;

      > a,
      button {
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.4s ease-in-out;
        transition-delay: var(--delay, 0);

        &:before {
          background-color: var(--bg-heavy);
          background-image: linear-gradient(
            180deg,
            var(--bg-heavy-20),
            var(--bg-light-20)
          );
        }

        @for $i from 1 through 3 {
          &:nth-child(#{$i}) {
            --delay: #{$i * 0.1}s;
          }
        }
      }
    }

    &__date {
      position: absolute;
      display: inline-block;
      right: 0;
      top: 1.2em;
      font-size: 1.2em;
      padding: 0.5em 0.75em;
      background-color: var(--bg-heavy);
      color: var(--text-color);
      font-weight: 700;
      filter: drop-shadow(3px 3px 0 var(--accent-dark));

      &::after,
      &::before {
        content: "";
        position: absolute;
        width: 0;
        height: 0;
        border-style: solid;
        border-width: 0.5em 0.5em 0 0;
        border-color: var(--bg-heavy) transparent transparent transparent;
        top: 100%;
        right: 0;
      }
    }

    &__content {
      padding: 1.125em 0.85em 0.85em;

      transform: translate(0.5em, 0);
      border-radius: 10px 5px 20px 7px;
      left: var(--em-spacing);
      right: var(--em-spacing);
      isolation: isolate;
      position: absolute;
      bottom: 0;

      &::before {
        content: "";
        position: absolute;
        inset: -1px -3px -3px -1px;
        z-index: -1;
        border-radius: 5px;
        //filter: blur(0.75em);
        background-color: var(--accent-dark);
        background-image: conic-gradient(
          from var(--gradient-angle),
          var(--accent-light-80),
          var(--accent-color-80),
          var(--accent-dark),
          var(--accent-color-80),
          var(--accent-light-80)
        );
        @include clip.angle(
          var(--clip-unit),
          calc(var(--clip-unit) / 2),
          calc(var(--clip-unit) * 2),
          0
        );
      }

      &::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: 5px;
        background-color: var(--bg-heavy);
        background-image: linear-gradient(
          90deg,
          var(--bg-heavy-20),
          var(--bg-light-10)
        );
        @include clip.angle(0, var(--clip-unit), 0, calc(var(--clip-unit) * 2));
      }
    }

    &__tags {
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      transition:
        max-height 0.2s ease-in-out,
        opacity 0.2s ease-in-out;

      .comma-list {
        padding-block: 0.5em;
        margin: 0;

        color: var(--accent-color);
      }
    }

    &:hover,
    &:focus-within,
    &.on-center {
      .portfolio-item {
        &__image {
          transform: perspective(5000px) rotateY(0) rotateX(0) scale(1);

          //opacity: 0.8;
          .overlay {
            opacity: 0;
          }

          picture {
            display: block;

            > * {
              transform: scale(1);
            }
          }

          &::after,
          &::before {
            animation: spin-gradient 5s linear infinite;
          }
        }

        &__links {
          a,
          button {
            opacity: 1;
            transform: translateX(0);
          }
        }

        &__content {
          transform: translate(0.5em, 0);

          &::before,
          &::after {
            animation: spin-gradient 5s linear infinite;
          }
        }

        &__tags {
          max-height: 100px;
          opacity: 1;
        }
      }
    }
  }
</style>
