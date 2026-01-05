<template>
  <header class="navbar bg-base-100/90 backdrop-blur sticky top-0 z-50 shadow-sm border-b border-base-200">
    <div class="navbar-start">
      <div class="dropdown">
        <label tabindex="0" class="btn btn-ghost lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
        </label>
        <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
          <li><NuxtLink to="/#features">{{ $t('features_nav') }}</NuxtLink></li>
          <li><NuxtLink to="/#pricing">{{ $t('pricing_nav') }}</NuxtLink></li>
        </ul>
      </div>
      <NuxtLink to="/" class="btn btn-ghost normal-case text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">NuxtBoilerplate</NuxtLink>
    </div>
    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1">
        <li><NuxtLink to="/#features">{{ $t('features_nav') }}</NuxtLink></li>
        <li><NuxtLink to="/#pricing">{{ $t('pricing_nav') }}</NuxtLink></li>
      </ul>
    </div>
    <div class="navbar-end gap-2">
      <ThemeToggle />
      <LanguageSwitcher />
      <NuxtLink to="/login" class="btn btn-ghost">{{ $t('login') }}</NuxtLink>
      <NuxtLink to="/register" class="btn btn-primary">{{ $t('get_started') }}</NuxtLink>
    </div>
  </header>
</template>
