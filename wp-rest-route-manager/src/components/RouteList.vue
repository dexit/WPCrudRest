<template>
  <div class="mb-10">
    <div class="flex justify-between items-end mb-4">
      <div>
        <h3 class="text-lg font-bold text-slate-800 dark:text-white">Active Custom Routes</h3>
        <p class="text-sm text-slate-500">Overview of all active REST API endpoints registered through this manager.</p>
      </div>
      <div class="flex gap-2">
        <button class="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded text-slate-600 hover:bg-slate-50 transition-colors">
          <span class="material-symbols-outlined text-base">filter_list</span>
        </button>
        <button class="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded text-slate-600 hover:bg-slate-50 transition-colors">
          <span class="material-symbols-outlined text-base">refresh</span>
        </button>
      </div>
    </div>
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Route Path</th>
            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Method</th>
            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Associated Action</th>
            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
          <tr v-for="route in state.routes" :key="route.id"
              class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
              :class="{ 'bg-primary/5 dark:bg-primary/10': state.activeRouteId === route.id }"
              @click="setActiveRoute(route.id)">
            <td class="px-6 py-4">
              <div class="flex items-center gap-2">
                <span class="font-mono text-sm font-semibold text-primary">/{{ route.version }}{{ route.path }}</span>
                <span class="material-symbols-outlined text-xs text-slate-300">link</span>
              </div>
            </td>
            <td class="px-6 py-4">
              <span class="px-2 py-1 text-[10px] font-bold rounded" :class="methodClass(route.method)">
                {{ route.method }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 font-mono">
              {{ route.associatedAction }}
            </td>
            <td class="px-6 py-4">
              <span class="flex items-center gap-1.5 text-xs font-medium" :class="statusClass(route.status)">
                <span class="size-2 rounded-full" :class="[statusDotClass(route.status), { 'animate-pulse': route.status === 'Active' }]"></span>
                {{ route.status }}
              </span>
            </td>
            <td class="px-6 py-4 text-right">
              <div class="flex justify-end gap-2" @click.stop>
                <button @click="setActiveRoute(route.id)" class="p-1.5 text-slate-400 hover:text-primary transition-colors rounded hover:bg-primary/10">
                  <span class="material-symbols-outlined text-lg">edit</span>
                </button>
                <button class="p-1.5 text-slate-400 hover:text-primary transition-colors rounded hover:bg-primary/10">
                  <span class="material-symbols-outlined text-lg">content_copy</span>
                </button>
                <button @click="deleteRoute(route.id)" class="p-1.5 text-slate-400 hover:text-red-500 transition-colors rounded hover:bg-red-50">
                  <span class="material-symbols-outlined text-lg">delete</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { state, setActiveRoute, deleteRoute } from '../store/routeState';

const methodClass = (method) => {
  switch(method) {
    case 'GET': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'POST': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    case 'PUT': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    case 'DELETE': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
  }
};

const statusClass = (status) => {
  return status === 'Active' ? 'text-green-600' : 'text-slate-400';
};

const statusDotClass = (status) => {
  return status === 'Active' ? 'bg-green-500' : 'bg-slate-300';
};
</script>
