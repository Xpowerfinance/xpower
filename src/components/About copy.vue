<script setup>
</script>

<template>
  <section id="about" class="py-16 sm:py-20 lg:py-24 bg-background">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Image Side -->
        <div class="relative">
          <div class="aspect-[4/3] bg-gradient-to-br from-primary to-primary-light rounded-3xl p-1">
            <div class="w-full h-full bg-surface rounded-[22px] flex items-center justify-center border border-white/10">
              <div class="text-center p-8">
                <div class="w-20 h-20 mx-auto bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-2xl flex items-center justify-center mb-4">
                  <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div class="text-2xl font-bold text-white">关于我们</div>
                <div class="text-gray-400 mt-2">让技术改变世界</div>
              </div>
            </div>
          </div>
          <!-- Decorative elements -->
          <div class="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
          <div class="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        <!-- Content Side -->
        <div class="lg:pl-8">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            致力于<span class="text-primary">技术创新</span>
          </h2>
          <div class="mt-6 space-y-4 text-gray-400 text-lg leading-relaxed">
            <p>
              XPower 成立于2020年，是一家专注于前沿技术研发的科技公司。我们的使命是通过创新技术为企业和个人提供最优质的解决方案。
            </p>
            <p>
              团队由一群充满激情的技术爱好者组成，我们相信技术能够改变世界，让人们的生活更加便捷和美好。
            </p>
            <p>
              多年来，我们已经帮助数千家企业实现了数字化转型，赢得了广泛的认可和好评。未来，我们将继续秉持创新、务实、服务的理念，与合作伙伴共同成长。
            </p>
          </div>

          <!-- Value Props -->
          <div class="mt-8 grid sm:grid-cols-2 gap-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="font-medium text-white">创新驱动</span>
            </div>
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="font-medium text-white">用户至上</span>
            </div>
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="font-medium text-white">质量保证</span>
            </div>
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="font-medium text-white">持续迭代</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
