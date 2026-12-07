<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the HITL overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat from the quickstart.
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue";
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8280 /hitl (showcase agent.py, 8281 /showcase: the page says its shared agent serves the frontend-tool flow) -->
  <CopilotKitProvider runtime-url="http://localhost:8280/hitl/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
