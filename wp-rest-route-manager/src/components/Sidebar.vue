<template>
  <aside class="w-64 bg-[#1e1e1e] text-slate-300 flex-shrink-0 flex flex-col">
    <div class="p-4 flex items-center gap-3 border-b border-white/10 mb-4">
      <div class="size-8 bg-primary rounded flex items-center justify-center text-white">
        <span class="material-symbols-outlined text-xl">settings_ethernet</span>
      </div>
      <div>
        <h1 class="text-sm font-bold text-white leading-tight">WP Admin</h1>
        <p class="text-[10px] uppercase tracking-wider opacity-60">Site Manager</p>
      </div>
    </div>
    <nav class="flex-1 px-2 space-y-1">
      <a v-for="item in navItems" :key="item.label"
         href="#"
         class="flex items-center gap-3 px-3 py-2 rounded transition-colors"
         :class="item.active ? 'bg-primary text-white' : 'hover:bg-white/5 text-slate-300'">
        <span class="material-symbols-outlined text-lg">{{ item.icon }}</span>
        <span class="text-sm" :class="{ 'font-medium': item.active }">{{ item.label }}</span>
      </a>

      <div class="pt-4 pb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Tools</div>

      <a href="#" class="flex items-center gap-3 px-3 py-2 rounded bg-primary text-white">
        <span class="material-symbols-outlined text-lg">api</span>
        <span class="text-sm font-medium">Custom Routes</span>
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2 rounded hover:bg-white/5 transition-colors">
        <span class="material-symbols-outlined text-lg">extension</span>
        <span class="text-sm">Plugins</span>
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2 rounded hover:bg-white/5 transition-colors">
        <span class="material-symbols-outlined text-lg">settings</span>
        <span class="text-sm">Settings</span>
      </a>
    </nav>
    <div class="p-4 border-t border-white/10">
      <button class="flex items-center gap-3 text-sm opacity-60 hover:opacity-100 transition-opacity">
        <span class="material-symbols-outlined text-lg">arrow_back</span>
        <span>Collapse menu</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
const navItems = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Posts', icon: 'article' },
  { label: 'Media', icon: 'image' },
  { label: 'Pages', icon: 'description' },
];
</script>
