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

    <u-card :title="title"> </u-card>

    <div v-on:click="counterStore.increment">
      Current Count: {{ counterStore.count }}
    </div>

    <u-button type="primary">主要按钮{{ t('common.home') }}</u-button>

    <u-card :title="title">
      <template #body>
        <view class="u-body-item u-flex u-border-bottom u-col-between u-p-t-0">
          <view class="u-body-item-title u-line-2"
            >瓶身描绘的牡丹一如你初妆，冉冉檀香透过窗心事我了然，宣纸上走笔至此搁一半</view
          >
          <image
            src="https://img11.360buyimg.com/n7/jfs/t1/94448/29/2734/524808/5dd4cc16E990dfb6b/59c256f85a8c3757.jpg"
            mode="aspectFill"
          ></image>
        </view>
        <view class="u-body-item u-flex u-row-between u-p-b-0">
          <view class="u-body-item-title u-line-2"
            >釉色渲染仕女图韵味被私藏，而你嫣然的一笑如含苞待放</view
          >
          <image
            src="https://img12.360buyimg.com/n7/jfs/t1/102191/19/9072/330688/5e0af7cfE17698872/c91c00d713bf729a.jpg"
            mode="aspectFill"
          ></image>
        </view>
      </template>
      <template #foot>
        <u-icon name="chat-fill" size="34" color="" label="30评论"></u-icon>
      </template>
    </u-card>
  </app-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'
import { useTheme } from 'uview-pro'

import { $u, useLocale } from 'uview-pro'

const { t } = useLocale()

const { themes } = useTheme()

console.log(themes, 'themes')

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
