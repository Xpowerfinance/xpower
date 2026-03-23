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

  const section = document.getElementById('features')
  if (section) observer.observe(section)
})
</script>

<template>
  <section id="features" class="py-8 sm:py-20 lg:py-24 bg-[rgb(7,7,10)] bg-[url(/assets/img/bg3.svg)] bg-no-repeat bg-center bg-cover lg:bg-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-6 lg:mb-8">
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight transition-all duration-700 ease-out"
          :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          {{ t('features.title') }}
        </h1>
      </div>


      <div class="grid grid-cols-1 lg:grid-cols-10 gap-6 lg:gap-8">
        <div class="col-span-1 lg:col-span-3 gap-6 lg:gap-8">
          <div class="grid row-span-2 gap-6 lg:gap-8 h-full">
            <div
              class="group px-5 py-6 lg:py-8 bg-[rgba(255,255,255,0.1)] rounded-2xl hover:bg-surface-light hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
              :style="{ transition: 'all 0.6s ease-out', transitionDelay: '100ms' }"
            >
              <div
                class="w-12 h-12 lg:w-14 lg:h-[68px] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <img src="../assets/img/f1.svg" alt="" />
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">{{ t('features.liquidityFreedom') }}</h3>
              <p class="text-gray-400 leading-relaxed">
                {{ t('features.liquidityDesc') }}
              </p>
            </div>
            <div
              class="group px-5 py-6 lg:py-8 bg-[rgba(255,255,255,0.1)] rounded-2xl hover:bg-surface-light hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
              :style="{ transition: 'all 0.6s ease-out', transitionDelay: '200ms' }"
            >
              <div
                class="w-12 h-12 lg:w-14 lg:h-[68px] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <img src="../assets/img/f2.svg" alt="" />
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">{{ t('features.fastEfficient') }}</h3>
              <p class="text-gray-400 leading-relaxed">
                {{ t('features.fastEfficientDesc') }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-span-1 lg:col-span-4 order-first lg:order-none">
          <div
            class="bg-[#96EA63] rounded-[40px] h-full w-full transition-all duration-1000 ease-out"
            :class="isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
            :style="{ transitionDelay: '300ms' }"
          >
          <img src="../assets/img/image3.svg" class="w-full h-ful" alt="" />
          </div>
        </div>
        <div class="col-span-1 lg:col-span-3">
          <div class="grid row-span-2 gap-6 lg:gap-8 h-full">
            <div
              class="group px-5 py-6 lg:py-8 bg-[rgba(255,255,255,0.1)] rounded-2xl hover:bg-surface-light hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
              :style="{ transition: 'all 0.6s ease-out', transitionDelay: '400ms' }"
            >
              <div
                class="w-12 h-12 lg:w-14 lg:h-[68px] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <img src="../assets/img/f3.svg" alt="" />
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">{{ t('features.secure') }}</h3>
              <p class="text-gray-400 leading-relaxed">
                {{ t('features.secureDesc') }}
              </p>
            </div>
            <div
              class="group px-5 py-6 lg:py-8 bg-[rgba(255,255,255,0.1)] rounded-2xl hover:bg-surface-light hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
              :style="{ transition: 'all 0.6s ease-out', transitionDelay: '500ms' }"
            >
              <div
                class="w-12 h-12 lg:w-14 lg:h-[68px] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <img src="../assets/img/f4.svg" alt="" />
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">{{ t('features.flexible') }}</h3>
              <p class="text-gray-400 leading-relaxed">
                {{ t('features.flexibleDesc') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg3{
  background: url(../assets/img/bg3.svg) center no-repeat;
}
</style>