<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const isMenuOpen = ref(false)
const currentLang = ref('en')

const navItems = [
  { name: 'nav.home', href: '#home' },
  { name: 'nav.protocol', href: '#features' },
  { name: 'nav.trust', href: '#trust' },
  { name: 'nav.docs', href: 'https://xpower-finance.gitbook.io/xpower-finance-docs' },
]

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'zh-CN', label: '简体' },
  { code: 'zh-TW', label: '繁体' }  
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const selectLang = (langCode) => {
  currentLang.value = langCode
  locale.value = langCode
  closeMenu()
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 bg-background/90 backdrop-blur-sm z-50 border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Left: Logo -->
        <a href="#home" class="flex items-center" @click="closeMenu">
          
          <img src="../assets/img/logo.svg" alt="">
        </a>

        <!-- Center: Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a
            v-for="item in navItems"
            :key="item.name"
            :href="item.href"
            class="text-gray-300 hover:text-primary transition-colors duration-200 font-medium"
          >
            {{ t(item.name) }}
          </a>
        </div>

        <!-- Right: Buttons -->
        <div class="flex items-center space-x-4">
          <!-- Launch DAPP Button -->
          <a
            href="https://dapp.xpower.cc/"
            target="_blank"
            class="px-4 py-2 bg-primary text-background text-sm rounded-lg hover:bg-primary-dark transition-colors duration-200"
          >
            {{ t('nav.launchDapp') }}
          </a>

          <!-- Language Switcher -->
          <div class="hidden md:flex relative group">
            <button class="flex items-center px-3 py-2 text-gray-300 hover:text-primary transition-colors duration-200">
              <img src="../assets/img/Globe.svg" alt="">
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <!-- Dropdown -->
            <div class="absolute right-0 mt-2 w-24 bg-surface rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-white/10">
              <a
                v-for="lang in languages"
                :key="lang.code"
                @click="selectLang(lang.code)"
                class="block px-4 py-2 text-gray-300 hover:text-primary hover:bg-white/5 first:rounded-t-lg last:rounded-b-lg cursor-pointer"
              >
                {{ lang.label }}
              </a>
            </div>
          </div>
           <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="md:hidden p-2 text-gray-300 hover:text-primary"
          aria-label="Toggle menu"
        >
          <svg
            v-if="!isMenuOpen"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        </div>

       
      </div>
    </div>

    <!-- Mobile Navigation -->
    <div
      v-show="isMenuOpen"
      class="md:hidden bg-surface border-t border-white/10"
    >
      <div class="px-4 py-4 space-y-3">
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          class="block py-2 text-gray-300 hover:text-primary transition-colors duration-200 font-medium"
          @click="closeMenu"
        >
           {{ t(item.name) }}
        </a>

       

        <!-- Mobile: Language Switcher -->
        <div class="flex items-center space-x-2 pt-2">
          <img src="../assets/img/Globe.svg" alt="">
          <button
            v-for="lang in languages"
            :key="lang.code"
            @click="selectLang(lang.code)"
            :class="[
              'px-3 py-1 rounded-lg text-sm transition-colors duration-200',
              currentLang === lang.code
                ? 'bg-primary/20 text-primary'
                : 'text-gray-400 hover:text-primary'
            ]"
          >
            {{ lang.label }}
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
