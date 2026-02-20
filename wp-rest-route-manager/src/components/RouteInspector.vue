<template>
  <aside class="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col flex-shrink-0">
    <template v-if="activeRoute">
      <div class="p-6 border-b border-slate-200 dark:border-slate-800">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold text-slate-800 dark:text-white uppercase tracking-tighter text-sm">Route Inspector</h3>
          <span class="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded">EDITING</span>
        </div>
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">Namespace</label>
            <input v-model="activeRoute.namespace" class="w-full text-sm border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg focus:ring-primary focus:border-primary" type="text" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">Version</label>
            <div class="flex gap-2">
              <input v-model="activeRoute.version" class="w-16 text-sm border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg focus:ring-primary" type="text" />
              <div class="flex-1 px-3 flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] text-slate-400 font-mono truncate">
                Base: {{ activeRoute.namespace }}/{{ activeRoute.version }}/
              </div>
            </div>
          </div>
           <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">Path</label>
            <input v-model="activeRoute.path" class="w-full text-sm border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg focus:ring-primary focus:border-primary" type="text" />
          </div>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-8">
        <!-- Security Settings -->
        <div>
          <div class="flex items-center justify-between mb-4">
            <h4 class="text-xs font-black uppercase text-slate-400 tracking-[0.2em]">Security Settings</h4>
          </div>
          <div class="space-y-4">
            <label class="flex items-center justify-between cursor-pointer">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Require Auth</span>
              <input v-model="activeRoute.requireAuth" class="form-checkbox text-primary rounded-md border-slate-300 dark:bg-slate-800 dark:border-slate-700" type="checkbox" />
            </label>
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-1.5">Permission Callback</label>
              <select v-model="activeRoute.permissionCallback" class="w-full text-sm border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg focus:ring-primary">
                <option value="is_user_logged_in">is_user_logged_in</option>
                <option value="manage_options">manage_options</option>
                <option value="edit_posts">edit_posts</option>
                <option value="custom_hook">Custom Hook...</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Request Params -->
        <div>
          <div class="flex items-center justify-between mb-4">
            <h4 class="text-xs font-black uppercase text-slate-400 tracking-[0.2em]">Request Params</h4>
          </div>
          <div class="space-y-2">
            <div v-for="param in activeRoute.params" :key="param.name" class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg group">
              <div class="flex items-center gap-2">
                <span class="size-2 rounded-full" :class="param.type === 'INT' ? 'bg-blue-500' : 'bg-purple-500'"></span>
                <span class="text-xs font-mono font-bold">{{ param.name }}</span>
              </div>
              <span class="text-[10px] text-slate-400 uppercase font-bold">{{ param.type }}</span>
            </div>

            <button @click="addParam" class="w-full py-2 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
              + Add New Parameter
            </button>
          </div>
        </div>
      </div>

      <!-- Preview -->
      <div class="p-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800">
        <h4 class="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">Registration Preview</h4>
        <div class="bg-slate-900 rounded-lg p-3 font-mono text-[10px] text-slate-300 overflow-x-auto whitespace-pre">
{{ phpPreview }}
        </div>
      </div>
    </template>

    <div v-else class="flex-1 flex items-center justify-center p-8 text-center">
        <p class="text-slate-400 text-sm">Select a route to view its properties.</p>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { activeRoute } from '../store/routeState';
import { generateRegisterRestRoute } from '../utils/phpGenerator';

const phpPreview = computed(() => {
    return generateRegisterRestRoute(activeRoute.value);
});

const addParam = () => {
    if (!activeRoute.value) return;
    activeRoute.value.params.push({ name: 'new_param', type: 'STRING' });
};
</script>
