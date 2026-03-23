<script setup>
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import Features from './components/Features.vue'
import About from './components/About.vue'
import Trust from './components/Trust.vue'
import Partners from './components/Partners.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen">
    <NavBar />
    <main>
      <Hero />
      <Features />
      <About />
      <Trust />
      <Partners />
    </main>
    <Footer />
  </div>
</template>
