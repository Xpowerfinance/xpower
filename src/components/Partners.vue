<template>
    <section id="docs" class="py-8 sm:py-20 lg:py-24">
        <div class="mx-auto px-4 sm:px-6 lg:px-28">
            <!-- Section Header -->
            <div class="text-center mb-6 lg:mb-8">
                <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    {{ t("partners.title") }}
                </h1>
            </div>
            <div class="hidden lg:block">
                <div :style="{
                    width: '100%',
                    height: '160px',
                    position: 'relative',
                    overflow: 'hidden',
                }">
                    <LogoLoop :logos="imageLogos" :speed="120" direction="left" :logoHeight="128" :gap="20"
                        :pauseOnHover="true" :scaleOnHover="true" :fadeOut="true" fadeOutColor="#ffffff"
                        ariaLabel="Partners" style="--logoloop-fadeColor: #07070a" />
                </div>
                <div :style="{
                    width: '100%',
                    height: '160px',
                    position: 'relative',
                    overflow: 'hidden',
                }">
                    <LogoLoop :logos="imageLogos2" :speed="100" direction="right" :logoHeight="128" :gap="20"
                        :pauseOnHover="true" :scaleOnHover="true" :fadeOut="true" fadeOutColor="#ffffff"
                        ariaLabel="Partners" style="--logoloop-fadeColor: #07070a" />
                </div>
            </div>
            <div class="block lg:hidden">
                <div :style="{
                    width: '100%',
                    height: '80px',
                    position: 'relative',
                    overflow: 'hidden',
                }">
                    <LogoLoop :logos="imageLogos" :speed="80" direction="left" :logoHeight="64" :gap="10"
                        :pauseOnHover="true" :scaleOnHover="true" :fadeOut="true" fadeOutColor="#ffffff"
                        ariaLabel="Partners" style="--logoloop-fadeColor: #07070a" />
                </div>
                <div :style="{
                    width: '100%',
                    height: '80px',
                    position: 'relative',
                    overflow: 'hidden',
                }">
                    <LogoLoop :logos="imageLogos2" :speed="60" direction="right" :logoHeight="64" :gap="10"
                        :pauseOnHover="true" :scaleOnHover="true" :fadeOut="true" fadeOutColor="#ffffff"
                        ariaLabel="Partners" style="--logoloop-fadeColor: #07070a" />
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
import LogoLoop from "../component/LogoLoop/LogoLoop.vue";

// Alternative with image sources
const imageLogos = [
    {
        src: "/assets/img/logo/1.svg",
        alt: "Soin",
        href: "https://www.soinglobal.com/",
    },
    {
        src: "/assets/img/logo/2.svg",
        alt: "Insight genesis",
        href: "https://insightgenesis.ai/",
    },
    {
        src: "/assets/img/logo/3.svg",
        alt: "Mgpt AI",
    },
    {
        src: "/assets/img/logo/4.svg",
        alt: "Wag3s",
        href: "https://wag3s.io/",
    },
    {
        src: "/assets/img/logo/5.svg",
        alt: "Aylab",
        href: "https://aylab.io/",
    },
    {
        src: "/assets/img/logo/6.svg",
        alt: "Megx",
    },
];
const imageLogos2 = [
    {
        src: "/assets/img/logo/7.svg",
        alt: "Mes",
    },
    {
        src: "/assets/img/logo/8.svg",
        alt: "Into",
    },
    {
        src: "/assets/img/logo/9.svg",
        alt: "Swipe Quest Pixel",
    },
    {
        src: "/assets/img/logo/10.svg",
        alt: "AIliquid",
    },
    {
        src: "/assets/img/logo/11.svg",
        alt: "OneWave",
        href: "https://onewave.app/",
    },
    {
        src: "/assets/img/logo/12.svg",
        alt: "OKX wallet/ Xlayer",
        href: "https://web3.okx.com/",
    },
];
</script>
<style lang="scss" scoped></style>
