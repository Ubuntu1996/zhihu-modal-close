# 知乎弹窗关闭按钮增强

当知乎弹窗的遮罩变透明时，白色的「×」很容易和页面背景融在一起。这个油猴脚本给关闭按钮加上深灰色圆底，保留白色图标，不改变按钮的位置、点击范围或弹窗的关闭逻辑。

![知乎弹窗关闭按钮对比：默认遮罩、模拟透明遮罩、添加深色底](./zhihu-modal-compare.png)

> 对比图来自 Edge 中的知乎「发现」页登录弹窗。中间和右侧模拟了透明遮罩，展示的是对比度问题，不代表所有评论弹窗的遮罩都会变透明。

## 安装与更新

从 v1.0.1 起，同时支持问题评论、回答评论（`.CommentListModal`）和普通弹窗（`.Modal`）。如果已安装的是固定版本 v1.0.0，请手动更新并刷新知乎页面。

1. 安装并启用 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. [安装或更新脚本](https://raw.githubusercontent.com/Ubuntu1996/zhihu-modal-close/main/zhihu-modal-close.user.js)，在脚本管理器中确认。若只显示源码，可复制全部内容到脚本管理器中保存。
3. 刷新已打开的知乎页面，再打开评论弹窗查看效果。

## 适用范围

- 仅匹配 `https://www.zhihu.com/*`，通过 `GM_addStyle` 注入 CSS，不读取页面内容、不发送网络请求。
- 只改善已存在的关闭按钮的对比度。如果按钮被删除或完全隐藏，脚本不会重建它。
- 在脚本管理器中停用或删除脚本并刷新页面，即可恢复原样。
