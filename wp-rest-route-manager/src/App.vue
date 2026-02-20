<template>
  <div class="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <Header @create="handleCreateRoute" />
      <div class="flex-1 flex overflow-hidden">
        <div class="flex-1 overflow-y-auto p-8 bg-background-light dark:bg-background-dark">
          <RouteList />
          <VisualBuilder />
        </div>
        <RouteInspector />
      </div>
    </main>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';
import RouteList from './components/RouteList.vue';
import VisualBuilder from './components/VisualBuilder.vue';
import RouteInspector from './components/RouteInspector.vue';
import { addRoute } from './store/routeState';

const handleCreateRoute = () => {
  addRoute();
};
</script>

<style>
@import './style.css';
</style>
