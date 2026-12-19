// ==UserScript==
// @name         知乎弹窗关闭按钮加深色底
// @namespace    local.zhihu.modal-contrast
// @version      1.0.0
// @description  只给知乎弹窗的关闭按钮加底色，透明遮罩下也能看清白色叉号。
// @match        https://www.zhihu.com/*
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`
  .Modal .Modal-closeButton {
    background: #505761 !important;
    border-radius: 50% !important;
  }
  .Modal .Modal-closeButton .Modal-closeIcon {
    fill: #fff !important;
  }
`);
