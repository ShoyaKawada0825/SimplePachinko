let ballCount = 100;
let isShooting = false;

const ballCountElement = document.getElementById('ballCount');
const pachinkoBoard = document.getElementById('pachinkoBoard');
const resultMessage = document.getElementById('resultMessage');
const shootButton = document.getElementById('shootButton');
const pinsContainer = document.getElementById('pins');
const hitHole = document.getElementById('hitHole');
const missHole = document.getElementById('missHole');

// ピンを規則的に配置（よりリアルなパチンコ台風）
function createPins() {
    const pinCount = 40;
    const boardWidth = pachinkoBoard.offsetWidth - 40;
    const boardHeight = pachinkoBoard.offsetHeight - 40;
    
    // 規則的な配置パターン
    for (let i = 0; i < pinCount; i++) {
        const pin = document.createElement('div');
        pin.className = 'pin';
        
        // 上部は密集、下部は広がる配置
        const row = Math.floor(i / 8);
        const col = i % 8;
        const spacingX = boardWidth / 9;
        const spacingY = boardHeight / 6;
        
        const baseX = spacingX * (col + 1);
        const baseY = 80 + spacingY * row;
        
        // 少しランダムにずらして自然な配置
        const offsetX = (Math.random() - 0.5) * spacingX * 0.3;
        const offsetY = (Math.random() - 0.5) * spacingY * 0.3;
        
        pin.style.left = (baseX + offsetX) + 'px';
        pin.style.top = (baseY + offsetY) + 'px';
        
        pinsContainer.appendChild(pin);
    }
}

// 7セグメント風の数字表示を更新
function updateBallCount() {
    const countStr = String(ballCount).padStart(4, '0');
    ballCountElement.textContent = countStr;
}

// 玉を発射
function shootBall() {
    if (isShooting || ballCount <= 0) return;

    isShooting = true;
    shootButton.disabled = true;
    resultMessage.textContent = '';
    resultMessage.className = 'result-message';

    // 所持玉を減らす
    ballCount--;
    updateBallCount();

    // 玉の要素を作成
    const ball = document.createElement('div');
    ball.className = 'ball';
    pachinkoBoard.appendChild(ball);

    // 発射口からランダムな位置で発射
    const startX = 40 + Math.random() * 20;
    ball.style.left = startX + '%';

    // 落下アニメーション開始
    setTimeout(() => {
        ball.classList.add('falling');
    }, 10);

    // アニメーション終了後に判定
    setTimeout(() => {
        const isHit = Math.random() < 0.3; // 30%の確率で当たり

        if (isHit) {
            // 当たり穴に吸い込まれるアニメーション
            ball.classList.remove('falling');
            ball.classList.add('into-hit-hole');
            
            // 当たり穴の演出
            hitHole.style.animation = 'none';
            setTimeout(() => {
                hitHole.style.animation = 'hitHolePulse 0.3s ease-in-out 3';
            }, 10);

            const winAmount = 10;
            ballCount += winAmount;
            
            setTimeout(() => {
                resultMessage.textContent = `🎉 当たり！ +${winAmount}玉 🎉`;
                resultMessage.className = 'result-message hit';
            }, 300);

        } else {
            // ハズレ穴に落ちるアニメーション
            ball.classList.remove('falling');
            ball.classList.add('into-miss-hole');
            
            setTimeout(() => {
                resultMessage.textContent = 'ハズレ';
                resultMessage.className = 'result-message miss';
            }, 300);
        }

        updateBallCount();
        
        setTimeout(() => {
            ball.remove();
            isShooting = false;
            shootButton.disabled = false;

            // 所持玉が0になった場合
            if (ballCount <= 0) {
                resultMessage.textContent = 'ゲームオーバー';
                resultMessage.className = 'result-message miss';
                shootButton.disabled = true;
            }
        }, 800);
    }, 2500);
}

// イベントリスナー
shootButton.addEventListener('click', shootBall);

// 初期化
window.addEventListener('load', () => {
    createPins();
    updateBallCount();
});
