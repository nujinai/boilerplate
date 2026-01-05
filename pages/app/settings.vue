<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: 'auth'
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">{{ $t('settings_title') }}</h1>
    
    <div class="grid gap-6">
       <!-- General Settings -->
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title">{{ $t('general_preferences') }}</h2>
          <div class="divider"></div>

          <div class="form-control">
            <label class="label cursor-pointer">
              <span class="label-text">{{ $t('email_notifications') }}</span>
              <input type="checkbox" :checked="true" class="checkbox checkbox-primary" />
            </label>
            <label class="label-text-alt ml-1 opacity-70">{{ $t('email_notifications_desc') }}</label>
          </div>

           <div class="form-control mt-4">
            <label class="label cursor-pointer">
              <span class="label-text">{{ $t('marketing_emails') }}</span>
              <input type="checkbox" class="checkbox checkbox-primary" />
            </label>
          </div>
        </div>
      </div>

      <!-- Security Settings -->
       <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title">{{ $t('security') }}</h2>
          <div class="divider"></div>
           <div class="flex flex-col gap-4">
                <NuxtLink to="/update-password" class="btn btn-outline btn-warning w-fit">{{ $t('change_pass') }}</NuxtLink>
           </div>
        </div>
      </div>
    </div>
  </div>
</template>
