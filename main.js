// HTMLの中の h1 タグを探して、文字を書き換える
const title = document.querySelector('h1');
title.innnerText = 'JavaScriptが動いている';

// ブラウザの「検証」画面で見れるログを出力
console.log("Node.jsとViteの環境でJavaScriptが動いている");