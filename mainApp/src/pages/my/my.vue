<template>
  <!-- 情况1：已登录 -->
  <view class="overview" v-if="memberStore.profile">
    <!-- 顶部导航栏 -->
    <cu-custom bgColor="bg-white" :isBack="true" style="height: 88px;background: #ccc;">
      <view slot="content">我的</view>
      <view slot="right">
        <text class="cuIcon-settings text-black">抖音</text>
      </view>
    </cu-custom>

    <!-- 用户信息卡片 -->
    <view class="user-card">
      <!-- 背景横幅 -->
      <view class="banner"></view>

      <!-- 用户信息区域 -->
      <view class="info-wrapper">
        <!-- 头像 + 昵称 + 编辑按钮 行 -->
        <view class="header-row">
          <!-- 头像 -->
          <navigator url="/pagesMember/profile/profile" hover-class="none">
            <image class="avatar" :src="memberStore.profile.avatar" mode="aspectFill"></image>
          </navigator>

          <!-- 昵称 + 更新 -->
          <view class="meta">
            <view class="nickname">
              {{ memberStore.profile.nickname || memberStore.profile.account }}
            </view>
            <navigator class="extra" url="/pagesMember/profile/profile" hover-class="none">
              <text class="update">更新头像昵称</text>
            </navigator>
          </view>

          <!-- 编辑按钮组 + 设置 -->
          <view class="action-group">
            <view class="edit-btns">
              <view class="btn primary">编辑资料</view>
              <view class="btn secondary">+</view>
            </view>
            <navigator class="settings" url="/pagesMember/settings/settings" hover-class="none">
              设置
            </navigator>
          </view>
        </view>

        <!-- 用户名 & ID -->
        <view class="user-text">
          <text class="username">玛丽</text>
          <text class="userid">抖音号：4439</text>
          <text class="contact">+ 添加联系方式</text>
        </view>

        <!-- 统计数据 -->
        <view class="stats">
          <view class="stat-item">
            <text class="number">5000</text>
            <text class="label">获赞</text>
          </view>
          <view class="stat-item">
            <text class="number">5000</text>
            <text class="label">关注</text>
          </view>
          <view class="stat-item">
            <text class="number">5000</text>
            <text class="label">粉丝</text>
          </view>
        </view>

        <!-- 签名 -->
        <view class="signature">
          <text>个人签名</text>
        </view>
      </view>
    </view>

    <!-- 广告位 -->
    <view class="adv-section">
      <image src="../../static/adv.png" mode="widthFix"></image>
    </view>

    <!-- Tab 标签栏 -->
    <scroll-view scroll-x class="nav-tab">
      <view
        class="tab-item"
        :class="{ active: index === TabCur }"
        v-for="(item, index) in tabList"
        :key="index"
        @tap="tabSelect"
        :data-id="index"
      >
        {{ item.name }}
        <text class="count">{{ item.number }}</text>
      </view>
    </scroll-view>

    <!-- 视频列表组件 -->
    <video-list :dataList="videoList"></video-list>

  </view>

  <!-- 情况2：未登录 -->
  <view class="overview" v-else>
        <navigator url="/pages/login/login" hover-class="none">
          <image
            class="avatar gray"
            mode="aspectFill"
            src="https://yjy-xiaotuxian-dev.oss-cn-beijing.aliyuncs.com/picture/2021-04-06/db628d42-88a7-46e7-abb8-659448c33081.png"
          ></image>
        </navigator>
        <view class="meta">
          <navigator url="/pages/login/login" hover-class="none" class="nickname">
            未登录
          </navigator>
          <view class="extra">
            <text class="tips">点击登录账号</text>
          </view>
        </view>
      </view>
</template>

<script setup>
// 保持原有逻辑完全不变
import { ref, onMounted } from 'vue';
import videoList from '@/components/my/list.vue';
import { useMemberStore } from '@/stores';

const memberStore = useMemberStore();

const TabCur = ref(0);
const scrollLeft = ref(0);

const tabList = ref([
    { name: '作品', number: 114 },
    { name: '喜欢', number: 99 },
]);

const videoData = ref([]);

const tabSelect = (e) => {
    TabCur.value = e.currentTarget.dataset.id;
    scrollLeft.value = (e.currentTarget.dataset.id - 1) * 60;
    getVideoList();
};

const getVideoList = () => {
    uni.request({
        url: 'http://localhost:3000/api/video?page_size=20',
        dataType: 'json',
        success: (res) => {
            const newList = res.data?.data?.list || [];
            videoData.value = newList.map(item => ({
                video_id: item.video_id,
                nickname: item.nickname,
                video_describe: item.video_describe,
                cover_url: item.cover_url,
                video_url: item.video_url,
                dianzan: item.dianzan,
                pinglun: item.pinglun,
                zhuanfa: item.zhuanfa,
                flag: false,
                check: false
            }));
        }
    });
};

const onLogout = () => {
  uni.showModal({
    content: '是否退出登录？',
    confirmColor: '#27BA9B',
    success: (res) => {
      if (res.confirm) {
        memberStore.clearProfile()
        const pages = getCurrentPages()
        if (pages.length > 1) {
          uni.navigateBack()
        } else {
          uni.redirectTo({ url: '/pages/login/login' })
        }
      }
    },
  })
};

onMounted(() => {
    getVideoList();
});
</script>

<style lang="less" scoped>
// 全局变量定义 (莫兰迪色系)
@primary-color: #F8F9FA; // 奶油白
@secondary-color: #DEE2E6; // 浅灰
@accent-color: #6C757D; // 雾霾灰
@blue-color: #4D9FF0; // 清新蓝
@text-dark: #343A40; // 深灰文字

// 页面基础样式
page {
  padding-top: 88px; /* 对应cu-custom高度，避免被遮挡 */
}

.overview {
  min-height: 100vh;
  background-color: @primary-color;
  box-sizing: border-box;
}

// 用户卡片区域
.user-card {
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  background-color: #fff;

  .banner {
    height: 200rpx;
    background-image: url(https://p1.ssl.qhimgs1.com/sdr/400__/t0164a97a49b5135041.jpg);
    background-size: cover;
    background-position: center;
  }

  .info-wrapper {
    padding: 40rpx;

    // 头像+昵称+按钮 一行布局
    .header-row {
      display: flex;
      align-items: center;
      gap: 20rpx;
      margin-bottom: 30rpx;

      .avatar {
        width: 120rpx;
        height: 120rpx;
        border-radius: 50%;
        border: 4rpx solid #fff;
        box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.1);
        flex-shrink: 0; /* 防止被压缩 */
      }

      .meta {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8rpx;

        .nickname {
          font-size: 36rpx;
          font-weight: bold;
          color: @text-dark;
        }

        .extra {
          .update {
            font-size: 24rpx;
            color: @accent-color;
          }
        }
      }

      .action-group {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 20rpx;
        flex-shrink: 0;

        .edit-btns {
          display: flex;
          gap: 20rpx;

          .btn {
            padding: 10rpx 30rpx;
            border-radius: 10rpx;
            font-size: 28rpx;
            font-weight: 500;

            &.primary {
              background-color: @blue-color;
              color: #fff;
            }

            &.secondary {
              background-color: @secondary-color;
              color: @text-dark;
              min-width: 60rpx;
              text-align: center;
            }
          }
        }

        .settings {
          font-size: 32rpx;
          color: @text-dark;
        }
      }
    }

    // 用户名信息
    .user-text {
      margin-bottom: 30rpx;

      .username {
        font-size: 36rpx;
        font-weight: bold;
        color: @text-dark;
        display: block;
        margin-bottom: 10rpx;
      }

      .userid {
        font-size: 26rpx;
        color: @accent-color;
        margin-right: 20rpx;
      }

      .contact {
        font-size: 24rpx;
        color: @blue-color;
      }
    }

    // 统计数据
    .stats {
      display: flex;
      justify-content: space-around;
      padding: 30rpx 0;
      border-top: 1rpx solid @secondary-color;
      border-bottom: 1rpx solid @secondary-color;
      margin: 30rpx 0;

      .stat-item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .number {
          font-size: 32rpx;
          font-weight: bold;
          color: @text-dark;
          margin-bottom: 10rpx;
        }

        .label {
          font-size: 24rpx;
          color: @accent-color;
        }
      }
    }

    // 签名
    .signature {
      text-align: center;
      font-size: 28rpx;
      color: @accent-color;
      font-style: italic;
    }
  }
}

// 广告区域
.adv-section {
  padding: 20rpx 40rpx;

  image {
    width: 100%;
    border-radius: 16rpx;
  }
}

// Tab 标签栏
.nav-tab {
  white-space: nowrap;
  background-color: #fff;
  margin-top: 20rpx;
  border-bottom: 1rpx solid @secondary-color;

  .tab-item {
    display: inline-block;
    width: 50%;
    height: 100rpx;
    line-height: 100rpx;
    text-align: center;
    font-size: 32rpx;
    color: @accent-color;
    position: relative;

    .count {
      font-size: 24rpx;
      margin-left: 10rpx;
      color: @secondary-color;
    }

    &.active {
      color: @blue-color;
      font-weight: bold;

      &:after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 60rpx;
        height: 6rpx;
        background-color: @blue-color;
        border-radius: 3rpx;
      }
    }
  }
}

// 未登录状态

</style>
