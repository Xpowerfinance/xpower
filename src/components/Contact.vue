<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = ref({
  name: '',
  email: '',
  message: '',
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const handleSubmit = async () => {
  if (!form.value.name || !form.value.email || !form.value.message) {
    alert(t('contact.form.fillAllFields'))
    return
  }

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))

  isSubmitting.value = false
  isSubmitted.value = true

  // Reset form
  form.value = {
    name: '',
    email: '',
    message: '',
  }

  // Reset success message after 3 seconds
  setTimeout(() => {
    isSubmitted.value = false
  }, 3000)
}
</script>

<template>
  <section id="contact" class="py-16 sm:py-20 lg:py-24 bg-surface">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          {{ t('contact.title') }}
        </h2>
        <p class="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
          {{ t('contact.subtitle') }}
        </p>
      </div>

      <div class="max-w-2xl mx-auto">
        <!-- Success Message -->
        <div
          v-if="isSubmitted"
          class="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-xl text-primary text-center"
        >
          {{ t('contact.success') }}
        </div>

        <!-- Contact Form -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Name Field -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-300 mb-2">
              {{ t('contact.form.name') }} <span class="text-red-500">{{ t('contact.form.required') }}</span>
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              :placeholder="t('contact.form.namePlaceholder')"
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-background text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
            />
          </div>

          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-300 mb-2">
              {{ t('contact.form.email') }} <span class="text-red-500">{{ t('contact.form.required') }}</span>
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              :placeholder="t('contact.form.emailPlaceholder')"
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-background text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
            />
          </div>

          <!-- Message Field -->
          <div>
            <label for="message" class="block text-sm font-medium text-gray-300 mb-2">
              {{ t('contact.form.message') }} <span class="text-red-500">{{ t('contact.form.required') }}</span>
            </label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              :placeholder="t('contact.form.messagePlaceholder')"
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-background text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 resize-none"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full py-4 bg-primary text-background font-semibold text-lg rounded-xl hover:bg-primary-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isSubmitting">{{ t('contact.form.submitting') }}</span>
            <span v-else>{{ t('contact.form.submit') }}</span>
          </button>
        </form>

        <!-- Contact Info -->
        <div class="mt-12 grid sm:grid-cols-3 gap-6 text-center">
          <div class="p-4">
            <div class="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="font-medium text-white">{{ t('contact.info.email') }}</div>
            <div class="text-gray-500 text-sm mt-1">{{ t('contact.info.emailValue') }}</div>
          </div>
          <div class="p-4">
            <div class="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div class="font-medium text-white">{{ t('contact.info.phone') }}</div>
            <div class="text-gray-500 text-sm mt-1">{{ t('contact.info.phoneValue') }}</div>
          </div>
          <div class="p-4">
            <div class="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div class="font-medium text-white">{{ t('contact.info.address') }}</div>
            <div class="text-gray-500 text-sm mt-1">{{ t('contact.info.addressValue') }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
