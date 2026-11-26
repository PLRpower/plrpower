<script setup lang="ts">
useHead({
  title: 'Paul Thomas | Machine Learning & AI Engineer & CS Student',
  meta: [
    { name: 'description', content: 'CS engineering student & Machine Learning / AI research apprentice at LINEACT Laboratory specializing in deep learning, computer vision, and Federated Learning.' }
  ]
})
</script>

<template>
  <div class="relative min-h-screen w-full overflow-hidden bg-bg-primary">
    <div class="grain-overlay"></div>
    <div class="grid-overlay"></div>
    <div class="glow"></div>
    <div class="glow-2"></div>
    <div class="glow-3"></div>
    <div class="vignette"></div>
    
    <div class="relative z-10 flex flex-col min-h-screen">
      <AppHeader />
      <NuxtRouteAnnouncer />
      <main class="flex-grow" role="main">
        <NuxtPage />
      </main>
      <AppFooter />
    </div>
  </div>
</template>

<style>
html, body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  overflow-x: hidden;
}
</style>
