<script setup>
import { onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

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

  const section = document.getElementById('trust')
  if (section) observer.observe(section)
})
</script>

<template>
    <section id="trust"
        class="py-8 sm:py-20 lg:py-3 bg-[rgb(7,7,10)] bg-[url(/assets/img/bg5.svg)] bg-no-repeat bg-center bg-cover lg:bg-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-6 lg:mb-8">
                <h1
                    class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight transition-all duration-700 ease-out"
                    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                >
                    {{ t("trust.title") }}
                </h1>
            </div>
            <div class="hidden lg:flex items-center justify-center w-full relative pointer-events-none">
                <img
                    src="../assets/img/image7.svg"
                    alt=""
                    class="pointer-events-none transition-all duration-1000 ease-out"
                    :class="isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
                />
                <div class="float-items absolute inset-0 pointer-events-none px-0 pt-5 lg:px-0 lg:py-10 z-10">
                    <div
                        class="relative max-w-fit transition-all duration-700 ease-out"
                        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                        :style="{ transitionDelay: '200ms' }"
                    >
                        <img src="../assets/img/v5.svg" alt="" />
                        <div class="absolute inset-0">
                            <div class="flex items-center justify-start h-full">
                                <img src="../assets/img/v6.svg" alt="" />
                                <div class="flex flex-col gap-3 ml-3">
                                    <h2 class="text-5xl">{{ t("trust.liquidityFreedom") }}</h2>
                                    <p class="text-gray-400">{{ t("trust.liquidityDesc") }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        class="absolute top-[110px] left-[660px] transition-all duration-700 ease-out"
                        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                        :style="{ transitionDelay: '400ms' }"
                    >
                        <div class="relative max-w-fit">
                            <img src="../assets/img/v4.webp" alt="" />
                            <div class="absolute inset-0 flex items-center justify-center text-xl">
                                <div>{{ t("trust.flexible") }}</div>
                            </div>
                        </div>
                    </div>
                    <div
                        class="absolute top-[220px] left-[820px] transition-all duration-700 ease-out"
                        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                        :style="{ transitionDelay: '600ms' }"
                    >
                        <div class="relative max-w-fit">
                            <img src="../assets/img/v5.svg" alt="" />
                            <div class="absolute inset-0">
                                <div class="flex items-center justify-start h-full">
                                    <img src="../assets/img/v7.svg" alt="" />
                                    <div class="flex flex-col gap-3">
                                        <h2 class="text-5xl">{{ t("trust.fastEfficient") }}</h2>
                                        <p class="text-gray-400">{{ t("trust.fastEfficientDesc") }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        class="absolute top-[400px] left-[70px] transition-all duration-700 ease-out"
                        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                        :style="{ transitionDelay: '800ms' }"
                    >
                        <div class="relative max-w-fit">
                            <img src="../assets/img/v9.webp" alt="" />
                            <div class="absolute inset-0">
                                <div class="flex items-center justify-start h-full">
                                    <img src="../assets/img/v8.svg" alt="" class="ml-8 mr-5" />
                                    <div class="flex flex-col gap-3">
                                        <h2 class="text-5xl">{{ t("trust.secure") }}</h2>
                                        <p class="text-gray-400">{{ t("trust.secureDesc") }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-8 grid grid-cols-1 gap-4 lg:hidden">
                <img
                    src="../assets/img/image7.svg"
                    alt=""
                    class="pointer-events-none transition-all duration-1000 ease-out"
                    :class="isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
                />
                <div
                    class="flex items-center space-x-3 transition-all duration-500 ease-out"
                    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
                    :style="{ transitionDelay: '200ms' }"
                >
                    <div class="bg-primary/10 rounded-lg flex items-center justify-center h-[100px] w-[120px]  flex-none">
                        <img src="../assets/img/v6.svg" class="w-4/5" alt="" />
                    </div>
                    <div class="flex flex-col gap-3">
                        <h2 class="text-2xl">{{ t("trust.liquidityFreedom") }}</h2>
                        <p class="text-gray-400">{{ t("trust.liquidityDesc") }}</p>
                    </div>
                </div>
                <div
                    class="flex items-center space-x-3 transition-all duration-500 ease-out"
                    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
                    :style="{ transitionDelay: '400ms' }"
                >
                    <div class="bg-primary/10 rounded-lg flex items-center justify-center h-[100px] w-[120px] flex-none">
                        <img src="../assets/img/v7.svg" class="w-4/5" alt="" />
                    </div>
                    <div class="flex flex-col gap-3">
                        <h2 class="text-2xl">{{ t("trust.fastEfficient") }}</h2>
                        <p class="text-gray-400">{{ t("trust.fastEfficientDesc") }}</p>
                    </div>
                </div>
                <div
                    class="flex items-center space-x-3 transition-all duration-500 ease-out"
                    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
                    :style="{ transitionDelay: '600ms' }"
                >
                    <div
                        class="bg-primary/10 rounded-lg flex items-center justify-center h-[100px] w-[120px] flex-none">
                        <img src="../assets/img/v8.svg" class="w-4/5" alt="" />
                    </div>
                    <div class="flex flex-col gap-3">
                        <h2 class="text-2xl">{{ t("trust.secure") }}</h2>
                        <p class="text-gray-400">{{ t("trust.secureDesc") }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped></style>
