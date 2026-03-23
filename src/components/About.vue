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

  const section = document.getElementById('about')
  if (section) observer.observe(section)
})
</script>

<template>
  <section id="about" class="py-12 lg:py-12 bg-background bg-[url(/assets/img/bg4.svg)] bg-no-repeat bg-center lg:bg-center bg-cover lg:bg-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-0 items-center">
        <!-- Image Side -->
        <div class="relative col-span-1 lg:col-span-3 overflow-hidden">
          <img
            src="../assets/img/image5.svg"
            alt=""
            class="ml-0 lg:-ml-20 h-auto w-auto lg:h-[600px] lg:w-[800px] transition-all duration-1000 ease-out"
            :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'"
          >
        </div>

        <!-- Content Side -->
        <div class="col-span-1 lg:col-span-2">
          <h1
            class="text-4xl lg:text-4xl font-bold text-white leading-tight transition-all duration-700 ease-out"
            :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          >
            {{ t('about.title') }}
          </h1>
          <div class="mt-6 space-y-4 text-gray-400 text-lg leading-relaxed">
            <div
              class="flex items-center justify-start gap-4 transition-all duration-500 ease-out"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              :style="{ transitionDelay: '100ms' }"
            >
              <img src="../assets/img/01.svg" alt="">
              <div class="text-lg">{{ t('about.steps.step1') }}</div>
            </div>
             <div
              class="flex items-center justify-start gap-4 transition-all duration-500 ease-out"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              :style="{ transitionDelay: '200ms' }"
            >
              <img src="../assets/img/02.svg" alt="">
              <div class="text-lg">{{ t('about.steps.step2') }}</div>
            </div>
             <div
              class="flex items-center justify-start gap-4 transition-all duration-500 ease-out"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              :style="{ transitionDelay: '300ms' }"
            >
              <img src="../assets/img/03.svg" alt="">
              <div class="text-lg">{{ t('about.steps.step3') }}</div>
            </div>
             <div
              class="flex items-center justify-start gap-4 transition-all duration-500 ease-out"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              :style="{ transitionDelay: '400ms' }"
            >
              <img src="../assets/img/04.svg" alt="">
              <div class="text-lg">{{ t('about.steps.step4') }}</div>
            </div>
             <div
              class="flex items-center justify-start gap-4 transition-all duration-500 ease-out"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
              :style="{ transitionDelay: '500ms' }"
            >
              <img src="../assets/img/05.svg" alt="">
              <div class="text-lg">{{ t('about.steps.step5') }}</div>
            </div>

          </div>

        </div>
      </div>
    </div>
  </section>
</template>
