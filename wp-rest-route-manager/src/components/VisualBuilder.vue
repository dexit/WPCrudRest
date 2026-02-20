<template>
  <div class="flex flex-col gap-4">
    <div class="flex justify-between items-center">
      <h3 class="text-lg font-bold text-slate-800 dark:text-white">Visual Route Builder</h3>
      <div class="flex gap-2">
        <button class="text-sm flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
          <span class="material-symbols-outlined text-sm">history</span> History
        </button>
        <button @click="handleDeploy" class="text-sm flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm">
          <span class="material-symbols-outlined text-sm">save</span> Deploy Changes
        </button>
      </div>
    </div>

    <div class="relative bg-slate-100 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 min-h-[600px] overflow-hidden builder-grid flex flex-col items-center py-12 px-8">
      <div v-if="!activeRoute" class="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
          <span class="material-symbols-outlined text-6xl">api</span>
          <p class="font-medium">Select a route to start building</p>
      </div>

      <template v-else>
        <div v-for="(block, index) in activeRoute.blocks" :key="block.id" class="flex flex-col items-center">
            <!-- Node -->
            <div :class="[
                'w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg relative z-10 transition-all hover:border-primary/50 group',
                block.type === 'trigger' ? 'w-72' : ''
            ]">
                <!-- Header -->
                <div v-if="block.type !== 'trigger'" class="bg-primary/5 px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center rounded-t-xl">
                    <span class="text-[10px] font-extrabold uppercase tracking-widest text-primary">{{ block.type }}</span>
                    <div class="flex gap-1">
                        <button class="text-slate-400 hover:text-primary transition-colors"><span class="material-symbols-outlined text-sm">settings</span></button>
                        <button @click="removeBlock(block.id)" class="text-slate-400 hover:text-red-500 transition-colors"><span class="material-symbols-outlined text-sm">delete</span></button>
                    </div>
                </div>

                <!-- Content -->
                <div class="p-4 flex gap-4">
                    <div class="size-10 flex-shrink-0 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500" :class="iconBg(block.type)">
                        <span class="material-symbols-outlined" :class="iconColor(block.type)">{{ blockIcon(block.type) }}</span>
                    </div>
                    <div class="flex-1">
                        <div v-if="block.type === 'trigger'">
                             <p class="text-[10px] font-bold text-primary uppercase">Trigger</p>
                             <h4 class="font-bold text-sm">Incoming Request</h4>
                        </div>
                        <template v-else>
                            <h4 class="font-bold text-sm mb-1">{{ block.title }}</h4>
                            <p class="text-xs text-slate-500">{{ block.description }}</p>
                        </template>
                    </div>
                </div>

                <!-- Footer for Trigger -->
                <div v-if="block.type === 'trigger'" class="px-4 pb-4">
                    <div class="bg-slate-50 dark:bg-slate-800 rounded p-2 text-xs font-mono text-slate-500 flex justify-between">
                        <span>Method:</span>
                        <span class="text-primary font-bold">{{ block.method }}</span>
                    </div>
                </div>

                <!-- Connector Down -->
                <div v-if="index < activeRoute.blocks.length" class="absolute -bottom-4 left-1/2 -translate-x-1/2 size-8 bg-slate-200 dark:bg-slate-700 rounded-full border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400">
                    <span class="material-symbols-outlined text-sm">south</span>
                </div>
            </div>

            <!-- Spacer / Line -->
            <div v-if="index < activeRoute.blocks.length - 1" class="h-12 w-0.5 bg-slate-300 dark:bg-slate-700"></div>
        </div>

        <!-- Add Block Button / Drop Target -->
        <div class="h-12 w-0.5 bg-slate-300 dark:bg-slate-700"></div>
        <div @click="showAddMenu = !showAddMenu" class="w-80 h-24 border-2 border-dashed border-primary/20 bg-primary/5 rounded-xl flex flex-col items-center justify-center gap-2 group hover:bg-primary/10 transition-colors cursor-pointer">
            <span class="material-symbols-outlined text-primary/50 group-hover:scale-110 transition-transform">add_circle</span>
            <span class="text-xs font-bold text-primary/40 uppercase tracking-widest">Add Action Block</span>
        </div>
      </template>

      <!-- Floating Action Inserter Panel -->
      <div v-if="showAddMenu" class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        <div class="bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex gap-2 animate-in slide-in-from-bottom-4 duration-200">
          <button v-for="type in blockTypes" :key="type.id"
                  @click="handleAddBlock(type.id)"
                  class="p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex flex-col items-center gap-1 group w-16">
            <span class="material-symbols-outlined text-xl" :class="type.color">{{ type.icon }}</span>
            <span class="text-[9px] font-bold uppercase text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">{{ type.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { activeRoute, addBlock, removeBlock } from '../store/routeState';

const showAddMenu = ref(false);

const blockTypes = [
    { id: 'db', label: 'DB', icon: 'database', color: 'text-primary' },
    { id: 'mail', label: 'Mail', icon: 'mail', color: 'text-amber-500' },
    { id: 'script', label: 'Script', icon: 'javascript', color: 'text-purple-500' },
    { id: 'output', label: 'Output', icon: 'terminal', color: 'text-green-500' },
];

const handleAddBlock = (type) => {
    addBlock(type);
    showAddMenu.value = false;
};

const handleDeploy = () => {
    if (!activeRoute.value) return;
    activeRoute.value.status = 'Active';
    alert(`Route ${activeRoute.value.path} deployed successfully!`);
};

const blockIcon = (type) => {
    switch(type) {
        case 'trigger': return 'hub';
        case 'db': return 'database';
        case 'mail': return 'mail';
        case 'script': return 'javascript';
        case 'output': return 'terminal';
        default: return 'help';
    }
};

const iconColor = (type) => {
    switch(type) {
        case 'trigger': return 'text-primary';
        case 'db': return 'text-primary';
        case 'mail': return 'text-amber-500';
        case 'script': return 'text-purple-500';
        case 'output': return 'text-green-500';
        default: return 'text-slate-500';
    }
};

const iconBg = (type) => {
    switch(type) {
        case 'trigger': return 'bg-primary/10';
        default: return 'bg-slate-100 dark:bg-slate-800';
    }
};
</script>
