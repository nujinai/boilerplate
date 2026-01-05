<template>
  <div class="drawer lg:drawer-open bg-base-100 text-base-content font-sans">
    <input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
    
    <div class="drawer-content flex flex-col min-h-screen">
      <!-- Navbar for mobile -->
      <div class="w-full navbar bg-base-100 lg:hidden border-b border-base-200 sticky top-0 z-30">
        <div class="flex-none">
          <label for="my-drawer-2" class="btn btn-square btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-6 h-6 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </label>
        </div> 
        <div class="flex-1 px-2 mx-2 font-bold">{{ $t('app_dashboard') }}</div>
        <div class="flex-none">
            <ThemeToggle />
        </div>
      </div>
      
      <!-- Main Content -->
      <main class="flex-1 p-6 md:p-10 bg-base-100/50">
        <slot />
      </main>
    </div> 
    
    <AppSidebar />
  </div>
</template>
