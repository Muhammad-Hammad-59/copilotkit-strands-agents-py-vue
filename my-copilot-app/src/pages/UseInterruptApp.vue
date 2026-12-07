<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "../components/interact/interrupt/MeetingChat.vue"; // HARNESS: path (doc: ./components/MeetingChat.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8280 /use-interrupt (doc: /api/copilotkit): "gen-ui-interrupt" = the page's showcase interrupt_agent.py (8281 /interrupt) -->
  <CopilotKitProvider runtime-url="http://localhost:8280/use-interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
