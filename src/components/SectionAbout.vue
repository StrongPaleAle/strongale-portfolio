<script setup lang="ts">
  import Card from "./Card.vue";
  import { Tab } from "../types";
  import { ref, onMounted } from "vue";
  import BlockWrapper from "./blocks/BlockWrapper.vue";
  import ButtonLink from "./blocks/ButtonLink.vue";
  import AboutData from "../data/about.json";

  const tabs = ref<Partial<Tab>[]>(JSON.parse(JSON.stringify(AboutData)));
  const tabsLength = tabs.value.length;
  const sectionWrapper = ref<HTMLElement | null>(null);
  const tabsContainer = ref<HTMLElement | null>(null);
  const tabItems = ref<HTMLElement[]>([]);
  const tabMenu = ref<HTMLElement | null>(null);
  const tabMenuItems = ref<HTMLElement[]>([]);

  let clickedLink = ref<boolean>(false);
  let selectedTab = ref<number>(0);

  function selectTab(index: number, fromLink: boolean) {
    selectedTab.value = index;
    //console.log(clickedLink.value);

    // if (window.innerWidth < 1024){

    // }
    const tabMenuItem = tabMenuItems.value[index];
    const tabItem = tabItems.value[index];

    tabMenuItems.value.forEach((item) => {
      item?.querySelector("a")?.setAttribute("data-active", "false");
    });
    tabMenuItem?.querySelector("a")?.setAttribute("data-active", "true");

    if (fromLink) {
      tabsContainer.value?.scroll({
        left: tabItem.offsetLeft,
        behavior: "smooth",
      });
    }

    const itemPos = tabMenuItem.offsetLeft + tabMenuItem.clientWidth;

    if (tabMenu.value?.offsetWidth && itemPos > tabMenu.value?.offsetWidth) {
      tabMenu.value?.scrollTo({
        left: itemPos - tabMenu.value?.offsetWidth + 100,
        behavior: "smooth",
      });
    }
    if (
      tabMenu.value?.scrollLeft &&
      tabMenuItem.offsetLeft < tabMenu.value?.scrollLeft
    ) {
      tabMenu.value?.scrollTo({
        left: tabMenuItem.offsetLeft - 100,
        behavior: "smooth",
      });
    }
  }
  onMounted(() => {
    // BASIC VARIABLES
    const hash = window.location.hash.substring(1);
    const aboutContainer = document.querySelector("#about .section-content");

    const cardHeight = window.innerHeight - 200;

    // INTERSECTION OBSERVERS
    const tabOptions = {
      root: tabsContainer.value,
      threshold: 0.75,
    };

    const tabObserver = new IntersectionObserver(scrollTabSwitch, tabOptions);

    //const aboutObserver = new IntersectionObserver(toggleScrolling, { threshold: 1 });

    //aboutContainer ? aboutObserver.observe(aboutContainer) : null;

    tabItems.value?.forEach((item) => {
      if (window.location.hash) {
        const itemID = item.getAttribute("id");

        if (itemID === hash) {
          const tabN = Number(item.getAttribute("data-tab")) || 0;

          const itemPos = cardHeight * tabN;

          //console.log('hash ' + tabN);
          //tabsContainer.value?.scrollTo({top : itemPos });
          selectTab(tabN, true);
          //console.log(selectedTab.value);
          setTimeout(() => {
            window.scrollTo({
              top: sectionWrapper.value?.offsetTop,
              behavior: "smooth",
            });
          }, 200);
        }
      }
      setTimeout(() => {
        tabObserver.observe(item);
      }, 300);
    });
  });

  function scrollTabSwitch(element: any) {
    if (element[0].isIntersecting) {
      if (!clickedLink.value) {
        //console.log('scrolling bug ' + clickedLink.value);
        let tabN = Number(element[0].target.getAttribute("data-tab")) || 0;
        selectTab(tabN, false);
      }
    }
  }
  function clickedLinkHandler(index: number, event) {
    clickedLink.value = true;
    const tabN = index;
    selectTab(tabN, true);
    setTimeout(() => {
      clickedLink.value = false;
    }, 750);
  }
  function toggleScrolling(element: any) {
    if (element[0].isIntersecting) {
      //console.log('scrolling');
      element[0].target.setAttribute("data-scrolling", "true");
    } else {
      element[0].target.setAttribute("data-scrolling", "false");
    }
  }
</script>
<template>
  <section id="about" class="section-wrapper" ref="sectionWrapper">
    <span class="divider"></span>
    <div class="section-container">
      <div class="flex justify-center">
        <header class="section-sidebar">
          <h2 class="section-title | heading text-huge lh-tight">
            <span
              class="about-title-text | text-box | animate scale-in-x"
              data-variant="accent-bg clip-desk-bl"
            >
              <span class="carved | animate scale-in-y delay-1">About me</span>
            </span>
          </h2>
          <nav
            class="tab-menu__container | animate scale-in-y delay-1 from-top"
          >
            <ul
              class="tab-menu | lateral-scroll | text-large uppercase text-right"
              ref="tabMenu"
            >
              <li
                class="tab-menu__item | animate s-delay-2 animation-list"
                v-for="(tab, index) in tabs"
                :key="index"
                :data-tab="index"
                ref="tabMenuItems"
              >
                <a
                  class="button-show"
                  :href="`#${tab.slug}`"
                  data-active="false"
                  @click="clickedLinkHandler(index, $event)"
                  >{{ tab.title }}</a
                >
              </li>
            </ul>
          </nav>
          <p class="tldr | animate fade-in delay-2">
            TL;DR
            <ButtonLink href="https://cv.strongale.it" target="_blank">
              Read my CV
            </ButtonLink>
          </p>
        </header>

        <div class="section-content max-h-screen" data-variant="padded-screen">
          <div
            class="tab-wrapper | hide-scrollbar snap-xy max-h-screen | animate show-up delay-2"
            ref="tabsContainer"
            data-variant="padded-screen"
          >
            <div
              class="tab-item | h-screen lh-loose body-text"
              data-variant="padded-screen"
              v-for="(tab, index) in tabs"
              :id="tab.slug"
              :key="index"
              :data-tab="index"
              :data-active="index === selectedTab"
              ref="tabItems"
            >
              <Card
                class="max-h-screen pb-em-2"
                :overflow="true"
                data-variant="card-light padded-screen"
              >
                <div
                  class="tab-section"
                  v-for="(section, index) in tab.sections"
                  :id="section.id"
                  :key="index"
                  :data-variant="section.blockVariant"
                  :class="section.extraClass"
                >
                  <component
                    :is="section.titleHeader ? section.titleHeader : 'h3'"
                    class="heading uppercase lh-tight"
                    :data-variant="section.titleVariant"
                    :class="section.titleClass"
                    v-if="section.title"
                  >
                    <span class="title-inner">{{ section.title }}</span>
                  </component>

                  <div class="flow">
                    <div
                      class="tab-section__content"
                      v-for="block in section.blocks"
                      :data-variant="block.blockVariant"
                      :class="block.extraClass"
                    >
                      <KeepAlive>
                        <BlockWrapper :block="block" />
                      </KeepAlive>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style lang="scss">
  @use "@/scss/mixins/animate" as *;
  #about {
    //background-image: linear-gradient(transparent, var(--bg-heavy) 90%);
    overflow-anchor: none;

    .about-title-text {
      border-bottom-right-radius: 0;
    }
    @media screen and (min-width: 1024px) and (max-width: 1400px) {
      .section-title {
        font-size: clamp(2.5rem, calc(2.5vw + 1rem), 5.5rem);
      }
      .text-large {
        font-size: clamp(1rem, calc(0.05vw + 1rem), 2.5rem);
      }
    }
    .tldr {
      color: var(--accent-color);
      text-align: right;
      font-size: 1.25em;
      display: none;

      @media screen and (min-width: 1024px) {
        display: block;
      }
      @media screen and (min-width: 1400px) {
        font-size: 1.5em;
      }
    }

    .section-content {
      --c-spacing: 0.75em;
      max-width: calc(65ch + var(--c-spacing) * 2);
      max-height: calc(100vh - 70px);
      max-height: calc(100dvh - 70px);

      @media (min-width: 768px) {
        --c-spacing: 1.5em;
      }
      @media (min-width: 1280px) {
        --c-spacing: 2em;
      }
      @media (min-width: 1440px) {
        --c-spacing: 2.5em;
      }
    }
    .tab-wrapper {
      position: relative;
      overflow-y: auto;
      display: flex;
      flex-basis: 100%;
      -webkit-overflow-scrolling: touch;
      scroll-behavior: smooth;
      scroll-snap-type: x mandatory;
      scroll-snap-stop: always;

      // overflow-anchor: none;
      // overscroll-behavior: contain;
      > * {
        flex-shrink: 0;
        flex-grow: 1;
        flex-basis: 100%;
        overflow: hidden;
        scroll-snap-align: center;
        scroll-snap-stop: always;

        &:first-child {
          scroll-snap-align: start;
        }
        &:last-child {
          scroll-snap-align: end;
        }
        // &:target::before{
        //   content: "";
        //   position: absolute;
        //   top: -100px;
        //   height: 100px;
        //   width: 100%;
        //   visibility: hidden;
        // }
      }

      @media screen and (min-width: 1024px) {
        flex-direction: column;
        overflow-x: hidden;
        overflow-y: auto;
        scroll-snap-type: y proximity;
        > * {
          flex-basis: auto;
        }
      }
    }
    @media (max-width: 1023.999px) {
      padding-top: 0;
      --em-spacing: 0.25em;
      .section-container {
        --em-spacing: 0.25em;
      }
      .section-sidebar {
        inset-inline: 10px;
        position: absolute;

        z-index: 999;
        top: 20px;
      }
      .max-h-screen:not(.card) {
        max-height: calc(100vh - 70px);
        max-height: calc(100dvh - 70px);
      }

      .tab-wrapper {
        > * {
          padding-top: 130px;
          max-height: calc(100vh - 70px);
          height: calc(100dvh - 70px);
        }
      }
    }
    &.on-screen {
      .tab-menu__item {
        @supports (animation-fill-mode: forwards) {
          @media (prefers-reduced-motion: no-preference) {
            transform-origin: top center;
            @include animate(scale-in-y);
          }
          @media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
            transform-origin: center right;
            @include animate(scale-in-x);
          }
        }
      }
    }
  }

  .tab-menu {
    margin-block: 0;
    display: flex;
    padding-top: 5px;
    position: relative;

    @media (min-width: 1024px) {
      padding-top: 20px;
    }
    button,
    .button-show {
      --border-radius: 0;
      border-color: transparent;
    }
    &__container {
      position: relative;
      &::before {
        content: "";
        position: absolute;
        top: -6px;
        left: 0;
        right: 1rem;
        height: 6px;
        background-color: var(--accent-color);
        z-index: 1;
      }
      &::after {
        content: "";
        position: absolute;
        top: -3px;
        left: 0;
        right: 1rem;
        height: 6px;
        background-color: var(--accent-dark);
        z-index: 0;
      }
      &::-webkit-scrollbar {
        display: none;
      }
    }
    &__item {
      white-space: nowrap;
    }
    @media screen and (min-width: 1024px) {
      flex-direction: column;
      padding-top: 40px;
      //border-right: 6px solid var(--accent-color);
      button {
        --border-radius: 0;
      }
      &__container {
        &::before {
          top: -1px;
          left: auto;
          right: 0;
          bottom: 0;
          width: 6px;
          height: 100%;
        }
        &::after {
          top: -1px;
          left: auto;
          right: -3px;
          bottom: 0;
          width: 6px;
          height: 100%;
        }
      }
    }
  }
  .tab-item {
    .card {
      opacity: 0.5;
      transform: scale(0.9);
      transition: all 0.4s ease-in-out;
    }
    &[data-active="true"] {
      .card {
        opacity: 1;
        transform: scale(1);
      }
    }
  }
</style>
