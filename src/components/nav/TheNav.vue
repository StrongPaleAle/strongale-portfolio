<script setup lang="ts">
  import { onMounted, ref } from "vue";
  import { options } from "@/utils/options";
  import TheOptions from "@/components/TheOptions.vue";
  import ButtonLink from "@/components/blocks/ButtonLink.vue";
  import NavItem from "@/components/nav/NavItem.vue";
  //import TheLoader from "@components/nav/TheLoader.vue";
  const menu = [
    {
      name: "Home",
      icon: "icon_home",
      action: goTop,
    },
    {
      name: "About",
      href: "#about",
      icon: "icon_info",
    },
    {
      name: "Work",
      href: "#portfolio",
      icon: "work_history",
    },
    {
      name: "Contact",
      href: "#contacts",
      icon: "contact_support",
    },
    {
      name: ["Curriculum", "CV"],
      href: "https://cv.strongale.it",
      target: "_blank",
      linkClass: "button-link",
      icon: "icon_cv",
      component: ButtonLink,
    },
  ];
  const navSwitch = function (entries: any, observer: any) {
    entries.forEach((entry: any) => {
      if (entry.isIntersecting) {
        const section = entry.target;
        const id = section.id;
        const current = document.querySelector(`.main-nav__link.active`);
        const target = document.querySelector(`.main-nav__link[href="#${id}"]`);

        if (options.isLoaded) {
          section.classList.add("on-screen");

          current?.classList.remove("active");
          target?.classList.add("active");
        } else {
          console.log("not loaded");
          const loader = document.querySelector(".loader-wrapper");

          loader?.addEventListener(
            "transitionend",
            () => {
              section.classList.add("on-screen");

              current?.classList.remove("active");
              target?.classList.add("active");
            },
            { once: true },
          );
        }
      }
    });
  };
  const navObserver = new IntersectionObserver(navSwitch, {
    rootMargin: "-25% 0px -25% 0px",
  });
  onMounted(() => {
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => {
      navObserver.observe(section);
    });
  });

  function goTop() {
    history.pushState("", document.title, window.location.pathname);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
</script>
<template>
  <nav class="main-nav">
    <div class="main-nav__logo">
      <button class="main-nav__logo-link" @click="goTop">
        <span class="logo-wrapper">
          <svg class="masked-logo">
            <use href="#icon-logo" />
          </svg>
        </span>
        <span class="main-nav__logo-text">
          <span class="main-nav__text-wrapper">
            <span>Strong</span>
            <strong class="text-accent-color">Ale</strong>
          </span>
        </span>
      </button>
    </div>

    <div class="main-nav__list">
      <ul class="flex">
        <NavItem
          v-for="item in menu"
          :key="Array.isArray(item.name) ? item.name[0] : item.name"
          v-bind="item"
          :isActive="false"
          @click="() => item.action?.()"
        />
      </ul>
      <TheOptions />
    </div>
  </nav>
</template>
<style lang="scss">
  @use "@/scss/typography" as *;
  @use "@/scss/components/clips" as clip;
  .main-nav {
    //background-image: linear-gradient(var(--bg-heavy), var(--bg-heavy-70) 60%, var(--bg-light-00));
    --clip-unit: 6px;
    --padding: 0.5rem;
    --link-direction: row;
    --display-icons: block;
    --link-size: 0.75rem;
    --justify-menu: space-between;
    --logo-text-size: 1.5rem;

    position: fixed;
    top: 0;
    left: 0;
    width: max-content;
    z-index: 100;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--padding);

    .masked-logo {
      width: 1.5rem;
      color: var(--accent-color);
    }
    .button-link {
      text-transform: none;
    }
    &__logo-link {
      --flex-basis: 0;
      --text-opacity: 0;
      display: flex;

      align-items: center;
      text-decoration: none;
      color: var(--text-color-08);
      transition: all 0.2s ease-in-out;
      gap: 1rem;

      &:hover {
        --flex-basis: 7em;
        --text-opacity: 1;
      }
    }
    &__logo-text {
      @extend .heading, .uppercase;

      font-size: var(--logo-text-size);
      line-height: 1;
      display: block;
      overflow: hidden;
      flex-basis: var(--flex-basis);
      transition: flex-basis 0.3s ease-in-out;
    }
    &__text-wrapper {
      padding: 4px;

      filter: drop-shadow(3px 3px 0 var(--bg-heavy-60));

      opacity: var(--text-opacity);
      transition: opacity 0.2s ease-in-out 0.3s;
    }
    .logo-wrapper {
      --clip-unit: 4px;

      padding: 0.25em;
      position: relative;
      line-height: 0;

      @extend clip.clip-ui;
    }
    &__logo {
      position: relative;
    }
    &__list {
      padding: var(--padding);

      display: flex;
      justify-content: var(--justify-menu);
      align-items: center;

      position: fixed;
      bottom: 4px;
      inset-inline: 4px;
      //filter: drop-shadow(0 0 0.5rem var(--accent-light-60));
      @extend clip.clip-ui;
      ul {
        margin: 0;
        list-style: none;
        display: flex;
        justify-content: var(--justify-menu);
        align-items: center;
      }

      @media (min-width: 768px) {
        position: relative;
        bottom: auto;
        inset-inline: auto;
      }
    }
    .site-options {
      font-size: min(var(--link-size), 0.875rem);
      display: flex;
      gap: 1em;

      padding-left: 1.5em;
      border-left: 2px solid var(--accent-color);
    }
    @media (min-width: 768px) {
      --padding: 0.25rem 1rem 0.25rem 0.25rem;
      --display-icons: none;
      --link-size: 0.875rem;
      --justify-menu: flex-end;
      width: 100%;
    }
    @media (min-width: 1024px) {
      --padding: 0.75rem 2rem 0.75rem 1rem;
      --link-size: 1.125rem;
      --logo-text-size: 2rem;
    }
  }
  @media (max-width: 767.99px) {
    .modal-open {
      .main-nav {
        max-width: 3rem;
        &__logo-link {
          max-width: 3rem;
        }
      }
    }
  }
</style>
