<template>
  <div class="min-h-screen flex flex-col font-sans">
    <AppHeader />
    <main class="flex-1 w-full bg-base-100">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
