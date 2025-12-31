(() => {

const canvas = document.getElementById("snow");
const ctx2 = canvas.getContext("2d");

let w, h, flakes = [];

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function Snowflake() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.r = Math.random() * 3 + 1;
    this.vy = Math.random() * 1 + 0.5;
    this.alpha = Math.random() * 0.8 + 0.2;
}

for (let i = 0; i < 200; i++) flakes.push(new Snowflake());

function snowAnim() {
    ctx2.clearRect(0, 0, w, h);
    ctx2.fillStyle = "white";

    flakes.forEach(f => {
        ctx2.globalAlpha = f.alpha;
        ctx2.beginPath();
        ctx2.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx2.fill();

        f.y += f.vy;
        if (f.y > h) {
            f.y = -10;
            f.x = Math.random() * w;
        }
    });

    requestAnimationFrame(snowAnim);
}

snowAnim();

})();
