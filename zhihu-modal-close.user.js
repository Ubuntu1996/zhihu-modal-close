// ==UserScript==
// @name         知乎弹窗关闭按钮加深色底
// @namespace    local.zhihu.modal-contrast
// @version      1.0.1
// @description  给知乎问题评论、回答评论和普通弹窗的关闭按钮加深色底，透明遮罩下也能看清白色叉号。
// @match        https://www.zhihu.com/*
// @grant        GM_addStyle
// ==/UserScript==

// 评论卡片没有 Modal-closeButton，按关闭按钮的标签或图标匹配，不依赖 css-* 类名。
const closeButton = `:is(
  .Modal .Modal-closeButton,
  .CommentListModal button[aria-label="关闭"],
  .CommentListModal > .Button:has(.Zi--Close)
)`;

GM_addStyle(`
  ${closeButton} {
    background: #505761 !important;
    border-radius: 50% !important;
    color: #fff !important;
  }
  ${closeButton} svg {
    fill: #fff !important;
  }
`);
