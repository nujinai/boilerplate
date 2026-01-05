<script setup lang="ts">
const client = useSupabaseClient()
const user = useSupabaseUser()
const router = useRouter()

const logout = async () => {
  const { error } = await client.auth.signOut()
  if (!error) {
    router.push('/')
  }
}
</script>

<template>
  <div class="drawer-side z-40 border-r border-base-200">
    <label for="my-drawer-2" aria-label="close sidebar" class="drawer-overlay"></label>
    <nav class="flex min-h-screen w-72 flex-col gap-2 overflow-y-auto bg-base-100 py-10">
      <div class="mx-6 flex items-center gap-2 font-black">
        <svg
          width="32"
          height="32"
          viewBox="0 0 1024 1024"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <rect x="256" y="670.72" width="512" height="256" rx="128" class="fill-base-content" />
          <circle cx="512" cy="353.28" r="256" class="fill-base-content" />
          <circle
            cx="512"
            cy="353.28"
            r="261"
            stroke="black"
            stroke-opacity="0.2"
            stroke-width="10" />
          <circle cx="512" cy="353.28" r="114.688" class="fill-base-100" />
        </svg>
        NuxtBoilerplate
      </div>
      <ul class="menu menu-compact w-full px-6">
        <li class="w-full">
          <NuxtLink to="/app" exact-active-class="active" :class="['flex items-center gap-3 w-full block px-6 rounded-lg', $route.path === '/app' ? 'bg-base-200' : '']">
            <svg data-src="https://unpkg.com/heroicons/20/solid/home.svg" class="h-5 w-5 flex-shrink-0"></svg>
            <span>{{ $t('dashboard') }}</span>
          </NuxtLink>
        </li>
        <li class="w-full">
          <NuxtLink to="/app/settings" active-class="active" :class="['flex items-center gap-3 w-full block px-6 rounded-lg', $route.path === '/app/settings' ? 'bg-base-200' : '']">
            <svg data-src="https://unpkg.com/heroicons/20/solid/adjustments-vertical.svg" class="h-5 w-5 flex-shrink-0"></svg>
            <span>{{ $t('settings') }}</span>
          </NuxtLink>
        </li>
      </ul>

      <div class="mt-auto">
        <div class="px-6">
          <div class="divider"></div>
        </div>
        <div class="flex flex-col gap-2 px-4">
          <a @click="logout" class="btn btn-ghost btn-sm text-error justify-start">
            <svg data-src="https://unpkg.com/heroicons/20/solid/arrow-right-on-rectangle.svg" class="h-5 w-5"></svg>
            {{ $t('logout') }}
          </a>
          <LanguageSwitcher direction="up" />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  </div>
</template>
