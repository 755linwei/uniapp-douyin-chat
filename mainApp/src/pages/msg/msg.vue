<template>
	<view class="msg">
		<cu-custom bgColor="bg-black" :isBack="false">http
			<block slot="backText">返回</block>
			<block slot="content">消息</block>
		</cu-custom>

		<!-- tools -->
		<view class="cu-list grid col-5 tools align-center justify-center">
				<view class="flex align-center justify-center">
					<image src="../../static/msg/fans.png" mode="widthFix"></image>
					<text>粉丝</text>
				</view>
				<view class="flex align-center justify-center">
					<image src="../../static/msg/zan.png" mode="widthFix"></image>
					<text>赞</text>
				</view>
				<navigator url="/pages/chat/chat" class="flex align-center justify-center">
  <image src="../../static/msg/chatroom.jpg" mode="widthFix"></image>
    <text>聊天室</text>
  </navigator>
  <!-- 直接用 web-view 加载子应用，100% 正常，主应用导致双页面 -->
      <!-- <web-view
        src="http://127.0.0.1:7001/public/index.html"
        style="width: 100%; height: 100vh;"
      ></web-view> -->
				<view class="flex align-center justify-center">
					<image src="../../static/msg/at.png" mode="widthFix"></image>
					<text>@我的</text>
				</view>
				<view class="flex align-center justify-center">
					<image src="../../static/msg/comment.png" mode="widthFix"></image>
					<text>评论</text>
				</view>
		</view>

		<!-- list -->
			<!-- list -->
<view class="cu-list menu-avatar msg-list">
    <!-- 1. 系统通知组 -->
    <view class="cu-item">
        <view class="cu-avatar round lg bg-red margin-right">
            <text class="cuIcon-friendfill"></text>
        </view>
        <view class="content">
            <view class="text-grey">朋友</view>
            <view class="text-gray text-sm flex">
                <view class="text-cut">
                    <text class="text-red">8</text> 个新朋友，<text class="text-red">12</text> 个共同好友
                </view>
            </view>
        </view>
        <view class="action">
            <view class="text-grey text-xs">04-08</view>
        </view>
    </view>

    <!-- 2. 互动消息组 (评论/点赞) -->
    <view class="cu-item">
        <view class="cu-avatar round lg bg-orange margin-right">
            <text class="cuIcon-like"></text>
        </view>
        <view class="content">
            <view class="text-grey">互动消息</view>
            <view class="text-gray text-sm flex">
                <view class="text-cut">
                    <text class="text-red">15</text> 条赞，<text class="text-red">3</text> 条新评论
                </view>
            </view>
        </view>
        <view class="action">
            <view class="text-grey text-xs">04-08</view>
            <view class="cu-tag round bg-red sm">18</view>
        </view>
    </view>

    <!-- 3. 抖音小助手 (官方号) -->
    <view class="cu-item">
        <view class="cu-avatar round lg" style="background-image:url(https://p3-pc.douyinpic.com/aweme/100x100/aweme-avatar/tos-cn-avt-0015_c9708087b75a1f6f69b2a4c763b63fe8.jpeg);"></view>
        <view class="content">
            <view class="text-grey">
                <view class="text-cut">抖音小助手</view>
            </view>
            <view class="text-gray text-sm flex">
                <view class="text-cut">
                    你的视频已通过审核，获得热门推荐机会！
                </view>
            </view>
        </view>
        <view class="action">
            <view class="text-grey text-xs">04-08</view>
            <view class="cu-tag round bg-grey sm">在线</view>
        </view>
    </view>

    <!-- 4. 好友私信 1 -->
    <view class="cu-item">
        <view class="cu-avatar round lg" style="background-image:url(https://p3-pc.douyinpic.com/aweme/100x100/aweme-avatar/tos-cn-avt-0015_51c669cb8432859e335e20c7d9bcb6e1.jpeg);"></view>
        <view class="content">
            <view class="text-grey">
                <view class="text-cut">隔壁老王</view>
                <view class="cu-tag round bg-orange sm">在线</view>
            </view>
            <view class="text-gray text-sm flex">
                <view class="text-cut">
                    哥们，刚发的那个视频火了！快去看看！
                </view>
            </view>
        </view>
        <view class="action">
            <view class="text-grey text-xs">04-08</view>
            <view class="cu-tag round bg-red sm">2</view>
        </view>
    </view>

    <!-- 5. 好友私信 2 -->
    <view class="cu-item">
        <view class="cu-avatar round lg" style="background-image:url(https://p3-pc.douyinpic.com/aweme/100x100/aweme-avatar/tos-cn-avt-0015_965c3e9a83155b294fb0239bf6c70e58.jpeg);"></view>
        <view class="content">
            <view class="text-grey">
                <view class="text-cut">健身教练阿强</view>
            </view>
            <view class="text-gray text-sm flex">
                <view class="text-cut">
                    [视频] 今天的训练计划发你了，记得打卡！
                </view>
            </view>
        </view>
        <view class="action">
            <view class="text-grey text-xs">04-08</view>
            <view class="cuIcon-notice_forbid_fill text-gray"></view>
        </view>
    </view>
</view>








	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		}
	}
</script>

<style lang="less">

.msg{
	width: 100vw;
	height: 100vh;
	background-color: #161823;
}
.tools{
	view{
		display: flex;
		flex-direction: column;
	}
	image{
		width: 100upx;
		height: 100upx;
		display: flex;
	}
}
.cu-list.grid{
	background-color: #161823;
	padding: 30upx 0;
	color: #FFFFFF;
	border-bottom: 1px solid rgba(110,111,117,0.5);
}
.cu-list+.cu-list{
	margin-top: 0;
}
.cu-list.menu-avatar>.cu-item{
	background-color: #161823;
	border-color: rgba(110,111,117,0.5);
}
</style>
