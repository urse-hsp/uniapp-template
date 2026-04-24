<template>
  <app-page class="content" show-tabbar>
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ title }}888</text>
    </view>
    <uni-card>
      <text
        >这是一个基础卡片示例，内容较少，此示例展示了一个没有任何属性不带阴影的卡片。</text
      >
    </uni-card>

    <div v-on:click="counterStore.increment">Current Count: {{ counterStore.count }}</div>
  </app-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'
const counterStore = useCounterStore()


const title = ref('Hello')
</script>

<style lang="scss">
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // background: $uni-color-primary;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
