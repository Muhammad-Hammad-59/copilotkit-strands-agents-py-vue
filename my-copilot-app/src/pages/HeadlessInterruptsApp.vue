<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "../components/interact/interrupt/HeadlessInterruptPanel.vue"; // HARNESS: path (doc: ./components/HeadlessInterruptPanel.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8280 /headless-interrupts (doc: /api/copilotkit): "interrupt-headless" = the showcase interrupt_agent.py (8281 /interrupt) -->
  <CopilotKitProvider runtime-url="http://localhost:8280/headless-interrupts/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
