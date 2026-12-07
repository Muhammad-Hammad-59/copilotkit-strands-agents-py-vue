<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8280, /tool-rendering prefix = the showcase agent.py the page quotes (8281 /showcase). -->
  <CopilotKitProvider runtime-url="http://localhost:8280/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
