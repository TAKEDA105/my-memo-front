// HTMLの中の h1 タグを探して、文字を書き換える
const title = document.querySelector('h1');
title.innerText = 'JavaScriptが動いている';

// ブラウザの「検証」画面で見れるログを出力
console.log("Node.jsとViteの環境でJavaScriptが動いている");

async function fetchPosts() {
    try {
        // Javaのエンドポイント
        const response = await fetch('http://localhost:8080/api/posts');
        const posts = await response.json();

        // 画面に表示する
        const container = document.querySelector('body');
        container.innerHTML = `
        <h1>My Memo 本物の投稿リスト</h1>
        <div id='post-list'>
            ${posts.map(post => `
                <div style="border: 1px solid #646cff; margin: 10px; padding: 10px; border-radius: 8px;">
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                </div>
            `).join('')}
        </div>
        `;
    } catch (error) {
        console.error("データが取れませんでした。Javaは起動してる？:", error);
    }
}

// 実行
fetchPosts();