<template>
  <app-page show-tabbar>
    my
    <div v-on:click="counterStore.increment">
      Current Count: {{ counterStore.count }}
    </div>
  </app-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'
const counterStore = useCounterStore()

const title = ref('Hello')
</script>

<style lang="scss">
</style>
