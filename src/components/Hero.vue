<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
        }
      })
    },
    { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
  )

  const section = document.getElementById('home')
  if (section) observer.observe(section)
})
</script>

<template>
  <section id="home" class="h-auto lg:h-[861px] flex pt-16 bg-background bg-[url(/assets/img/bg2.svg)] bg-no-repeat bg-top-left lg:bg-center bg-cover lg:bg-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-0 items-center">
        <!-- Left Content -->
        <div class="text-center lg:text-left space-y-10 lg:space-y-5 flex flex-col items-center lg:items-start">
          <h1
            class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight transition-all duration-700 ease-out"
            :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          >
            {{ t('hero.title') }}
          </h1>

          <div
            class="py-6 px-8 bg-[rgba(255,255,255,0.1)] rounded-3xl max-w-fit transition-all duration-700 ease-out"
            :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
            :style="{ transitionDelay: '200ms' }"
          >
            {{ t('hero.subtitle1') }}
          </div>
          <div
            class="py-6 px-8 bg-[rgba(255,255,255,0.1)] rounded-3xl max-w-fit transition-all duration-700 ease-out"
            :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
            :style="{ transitionDelay: '400ms' }"
          >
            {{ t('hero.subtitle2') }}
          </div>
        </div>

        <!-- Right Image/Illustration -->
        <img
          class="hidden lg:block transition-all duration-1000 ease-out"
          :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'"
          :style="{ transitionDelay: '600ms' }"
          src="../assets/img/image4.svg"
          alt=""
        >
      </div>
    </div>
  </section>
</template>
