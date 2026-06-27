<script setup lang="ts">
  import { onMounted } from "vue";
  import { Project } from "../types";
  import { openDialog, closeDialog } from "../utils/dialog";
  import IconLink from "./blocks/IconLink.vue";
  import IconButton from "./blocks/IconButton.vue";
  import SingleInfo from "./blocks/SingleInfo.vue";
  import BlockGallery from "./blocks/BlockGallery.vue";
  const props = defineProps<{
    project: Partial<Project>;
    index: number;
    totalProjects: number;
    nextProject?: Partial<Project> | undefined;
    prevProject?: Partial<Project> | undefined;
  }>();

  onMounted(() => {
    if (window.location.hash === `#project-${props.project.slug}`) {
      openDialog(`project-${props.project.slug}`);
    }
  });
</script>
<template>
  <div
    class="dialog"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="`project-${project.slug}_label`"
    :id="`project-${project.slug}`"
  >
    <div
      class="dialog__backdrop"
      @click="closeDialog(`project-${project.slug}`)"
    ></div>
    <div class="dialog__content">
      <div class="dialog__body">
        <div class="dialog__grid">
          <header class="dialog__header | flex gap-em-2 justify-between">
            <div>
              <h2
                class="dialog__title text-box | heading uppercase m-0"
                :id="`project-${project.slug}_label`"
                data-variant="accent-bg"
              >
                {{ project.title }}
              </h2>
              <p
                v-if="project.subtitle"
                class="subtitle italic text-accent-color"
              >
                {{ project.subtitle }}
              </p>
            </div>
          </header>
          <div class="dialog__info">
            <div
              v-if="project.infos"
              class="grid justify-between lh-tight text-large"
            >
              <SingleInfo v-for="info in project.infos" :info="info" />
              <!-- <ProjectInfo v-if="project.year" :label="'Year'" :value="`${project.year}`" icon="schedule" />
                            
                            <div v-if="project.design" class="dialog__info__item">
                                <h3 class="dialog__info__title">Design</h3>
                                <p class="dialog__info__content">
                                    {{ project.design.label }}
                                </p>
                            </div> -->
            </div>
          </div>

          <div class="dialog__description">
            <div
              class="content-text | flow lh-loose"
              v-html="project.content"
            ></div>
          </div>
          <div class="dialog__gallery">
            <BlockGallery
              :slides="project.gallery"
              :label="`${project.title} gallery`"
              :parentD="`project-${project.slug}`"
            />
          </div>
        </div>
      </div>

      <footer class="dialog__links | flex gap-em-05">
        <IconLink
          v-if="project.link"
          :href="project.link"
          icon="open_in_new"
          target="_blank"
          data-tooltip="Visit the website"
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
          View source code
        </IconLink>
        <IconLink
          v-if="prevProject"
          :href="`#project-${prevProject.slug}`"
          @click="openDialog(`project-${prevProject?.slug}`)"
          icon="arrow_back"
          data-tooltip="Previeous project"
        >
          View previous project
        </IconLink>
        <IconLink
          v-if="nextProject"
          :href="`#project-${nextProject.slug}`"
          @click="openDialog(`project-${nextProject?.slug}`)"
          icon="arrow_forward"
          data-tooltip="Next project"
        >
          View next project
        </IconLink>
        <IconButton
          @click="closeDialog(`project-${project.slug}`)"
          icon="icon_close"
          data-tooltip="Close project"
        >
          Close project
        </IconButton>
      </footer>
    </div>
  </div>
</template>
<style lang="scss">
  @use "@/scss/mixins/clip" as clip;
  @use "@/scss/components/clips" as c;
  @use "@/scss/mixins/animate" as *;
  .dialog {
    --pt: 30px;
    --icon-size: 0.875rem;
    --em-spacing: 1.5em;
    --title-size: clamp(1.5rem, calc(1.5vw + 1.5rem), 2.5rem);
    --subtitle-size: clamp(0.875rem, calc(1.25vw + 0.875rem), 1rem);

    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 100;
    justify-content: center;

    display: none;
    padding-top: var(--pt);

    &:target {
      display: flex;
    }

    &.closed {
      display: none;
    }

    &__backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    &__content {
      --c-top: 1.5rem;
      --c-inline: clamp(0.5rem, 2.5vw, 3.5rem);
      --c-bottom: clamp(0.5rem, 2.5vw, 3.5rem);

      --h-modifier: 60px;
      position: relative;
      width: clamp(320px, calc(100% - 1.5rem), 1400px);
      height: calc(100% - var(--h-modifier));

      padding: var(--c-top) var(--c-inline) var(--c-bottom);
      filter: drop-shadow(0 0 0.5rem var(--accent-light-60));
      @include animate(fade-in);
      @extend .clip-ui;
    }

    &__header {
      .subtitle {
        font-size: var(--subtitle-size);
        margin-bottom: 0;
        text-wrap: balance;
      }
    }

    &__body {
      height: 100%;
      overflow: auto;

      .dialog__grid {
        display: grid;

        max-height: 100%;
        min-height: 100%;
        gap: var(--em-spacing);

        > * {
          max-width: 100%;
        }

        .dialog__gallery {
          max-height: 450px;
        }
      }
    }

    &__info {
      .grid {
        gap: calc(var(--em-spacing) / 1.75);
        font-size: 75%;
      }
    }

    &__description {
      .content-text {
        max-height: 100%;
        overflow-y: auto;
        font-size: 80%;
        @extend .hide-scrollbar;
      }
    }

    &__links {
      position: absolute;
      right: 1em;
      top: -0.5em;

      .icon-link {
        font-size: var(--icon-size);
      }
    }

    &__title {
      padding-inline: 0.3em;
      padding-block: 0.1em;
      letter-spacing: 0;
      font-size: var(--title-size);
      min-width: 100%;
    }

    @media screen and (min-width: 768px) {
      --pt: 40px;
      align-items: center;

      &__content {
        --c-top: clamp(0.5rem, 2.5vw, 3.5rem);
        --c-inline: clamp(0.5rem, 2.5vw, 3.5rem);
        --c-bottom: clamp(0.5rem, 2.5vw, 3.5rem);
        --h-modifier: 50px;
      }

      &__body {
        .dialog__grid {
          display: grid;
          grid-template-columns: clamp(320px, 50%, calc(65ch + 3em)) 1fr;
          grid-template-rows: auto 1fr;
          grid-auto-flow: row dense;

          > * {
            max-width: 100%;
            max-height: 100%;
            overflow: hidden;
          }
        }
      }
    }

    @media screen and (min-width: 1024px) {
      --pt: 70px;

      &__content {
        --h-modifier: 40px;
      }

      &__info {
        .grid {
          font-size: 100%;
        }
      }
    }

    @media screen and (min-width: 1280px) {
      --pt: 40px;
      --icon-size: 1rem;
      --em-spacing: 2em;
      --title-size: clamp(1.85rem, calc(2vw + 1.85rem), 3.5rem);
      --subtitle-size: clamp(1.15rem, calc(0.15vw + 1rem), 1.25rem);

      &__content {
        --h-modifier: 150px;
        --c-top: clamp(0.5rem, 5vw, 3.5rem);
        --c-inline: clamp(0.5rem, 5vw, 3.5rem);
        --c-bottom: clamp(0.5rem, 5vw, 3.5rem);

        //padding-bottom: clamp(1.5rem, calc(5vw + 1.5rem), 5rem);
      }

      &__description {
        .content-text {
          font-size: 100%;
        }
      }
    }
  }
</style>
