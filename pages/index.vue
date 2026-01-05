<script setup lang="ts">
import anime from 'animejs';

onMounted(() => {
  anime({
    targets: '.hero-title .letter',
    translateY: [100, 0],
    translateZ: 0,
    opacity: [0, 1],
    easing: "easeOutExpo",
    duration: 1400,
    delay: (el, i) => 300 + 30 * i
  });
});
</script>

<template>
  <div>
    <section class="hero min-h-[85vh] bg-base-100 flex items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary to-base-100"></div>
        
        <div class="text-center z-10 p-5">
            <h1 class="hero-title text-5xl md:text-8xl font-black mb-6 leading-tight">
                <span class="inline-block relative">
                    <span class="letter inline-block">N</span>
                    <span class="letter inline-block">e</span>
                    <span class="letter inline-block">x</span>
                    <span class="letter inline-block">t</span>
                    <!-- Note: Splitting letters for animation might be tricky with i18n dynamic text. 
                         For now, I will keep the animation structure but use the translated string if possible, 
                         OR simpler: just replace the whole block with a translated string wrapped in a span for the animation target 
                         if the animation targets '.hero-title .letter'. 
                         
                         actually, let's simplify the animation target to just be the text for now to support i18n easier, 
                         or explicitly split the English version. 
                         
                         Better approach for multi-language animation:
                         Just animate the container or use v-for on the split string.
                         
                         Let's update the template to use v-for on the split string of the translated title.
                    -->
                    <template v-for="(char, index) in $t('hero_title_line1').split('')" :key="index">
                        <span class="letter inline-block">{{ char === ' ' ? '&nbsp;' : char }}</span>
                    </template>
                    <!-- Replaced by v-for above -->
                </span>
                <br />
                <br />
                <span class="text-primary">{{ $t('hero_title_line2') }}</span>
            </h1>
            <p class="py-6 text-xl md:text-2xl opacity-0 animate-fade-in-up max-w-2xl mx-auto" style="animation-delay: 1s; animation-fill-mode: forwards;">
                {{ $t('hero_subtitle') }}
            </p>
            <div class="flex flex-col md:flex-row gap-4 justify-center opacity-0 animate-fade-in-up" style="animation-delay: 1.2s; animation-fill-mode: forwards;">
                <NuxtLink to="/register" class="btn btn-primary btn-lg shadow-lg shadow-primary/30">{{ $t('get_started') }}</NuxtLink>
                <NuxtLink to="#features" class="btn btn-ghost btn-lg">{{ $t('learn_more') }}</NuxtLink>
            </div>
        </div>
    </section>

    <section id="features" class="py-24 bg-base-200">
        <div class="container mx-auto px-4">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold mb-4">{{ $t('why_choose_us') }}</h2>
                <p class="opacity-70">{{ $t('why_choose_subtitle') }}</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-content/5">
                    <div class="card-body">
                        <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h2 class="card-title text-2xl">{{ $t('feature_1_title') }}</h2>
                        <p>{{ $t('feature_1_desc') }}</p>
                    </div>
                </div>
                <div class="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-content/5">
                    <div class="card-body">
                        <div class="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 text-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                        </div>
                        <h2 class="card-title text-2xl">{{ $t('feature_2_title') }}</h2>
                        <p>{{ $t('feature_2_desc') }}</p>
                    </div>
                </div>
                <div class="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-content/5">
                    <div class="card-body">
                        <div class="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 text-accent">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        </div>
                        <h2 class="card-title text-2xl">{{ $t('feature_3_title') }}</h2>
                        <p>{{ $t('feature_3_desc') }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Pricing Section -->
     <section id="pricing" class="py-24 bg-base-100">
        <div class="container mx-auto px-4">
             <div class="text-center mb-16">
                <h2 class="text-4xl font-bold mb-4">{{ $t('simple_pricing') }}</h2>
                <p class="opacity-70">{{ $t('pricing_subtitle') }}</p>
            </div>
            
             <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                 <!-- Free Tier -->
                 <div class="card border border-base-200">
                     <div class="card-body">
                         <h3 class="text-xl font-bold text-center">{{ $t('plan_starter') }}</h3>
                         <p class="text-4xl font-black text-center my-4">$0</p>
                         <ul class="space-y-2 my-6">
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_basic') }}</li>
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_1_project') }}</li>
                         </ul>
                         <button class="btn btn-outline w-full">{{ $t('choose_plan') }}</button>
                     </div>
                 </div>
                 
                 <!-- Pro Tier -->
                 <div class="card bg-primary text-primary-content shadow-xl scale-105 border-4 border-primary">
                     <div class="card-body">
                         <div class="absolute top-0 right-0 p-2 bg-secondary text-secondary-content text-xs font-bold rounded-bl-lg">{{ $t('popular_badge') }}</div>
                         <h3 class="text-xl font-bold text-center">{{ $t('plan_pro') }}</h3>
                         <p class="text-4xl font-black text-center my-4">$29</p>
                         <ul class="space-y-2 my-6">
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_all') }}</li>
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_unlimited') }}</li>
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_priority') }}</li>
                         </ul>
                         <button class="btn btn-secondary w-full">{{ $t('choose_plan') }}</button>
                     </div>
                 </div>

                 <!-- Enterprise Tier -->
                  <div class="card border border-base-200">
                     <div class="card-body">
                         <h3 class="text-xl font-bold text-center">{{ $t('plan_enterprise') }}</h3>
                         <p class="text-4xl font-black text-center my-4">$99</p>
                         <ul class="space-y-2 my-6">
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_custom') }}</li>
                             <li class="flex items-center gap-2"><svg class="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> {{ $t('feat_dedicated') }}</li>
                         </ul>
                         <button class="btn btn-outline w-full">{{ $t('contact_sales') }}</button>
                     </div>
                 </div>
             </div>
        </div>
     </section>
  </div>
</template>

<style scoped>
.letter {
  transform-origin: 0 100%;
}
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
    animation-name: fadeInUp;
    animation-duration: 0.8s;
    animation-timing-function: ease-out;
}
</style>
