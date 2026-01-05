<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: 'auth'
})

// Use computed for reactive translations
const { t } = useI18n()

const stats = computed(() => [
    { title: t('stat_total_users'), value: '31K', desc: 'Jan 1st - Feb 1st', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
    { title: t('stat_new_registers'), value: '4,200', desc: '↗︎ 400 (22%)', class: 'text-secondary', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
    { title: t('stat_new_registers'), value: '1,200', desc: '↘︎ 90 (14%)', class: 'text-secondary', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6' }
])
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">{{ $t('dashboard_overview') }}</h1>
    
    <div class="stats shadow w-full mb-8 flex flex-col lg:flex-row">
  
      <div v-for="(stat, index) in stats" :key="index" class="stat">
        <div class="stat-figure text-primary" v-if="stat.icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stat.icon"></path></svg>
        </div>
        <div class="stat-title">{{ stat.title }}</div>
        <div class="stat-value text-primary">{{ stat.value }}</div>
        <div class="stat-desc">{{ stat.desc }}</div>
      </div>
      
    </div>

    <!-- Charts / Content Placeholder -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
                <h2 class="card-title">{{ $t('revenue') }}</h2>
                <div class="h-64 bg-base-200 rounded-box flex items-center justify-center">
                    <span class="opacity-50">{{ $t('chart_placeholder') }}</span>
                </div>
            </div>
        </div>
        
        <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
                <h2 class="card-title">{{ $t('user_activity') }}</h2>
                <div class="h-64 bg-base-200 rounded-box flex items-center justify-center">
                    <span class="opacity-50">{{ $t('chart_placeholder') }}</span>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>
