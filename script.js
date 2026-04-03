/**
 * 고양국제고 테마의 광기 어린 연출을 시작하는 함수
 */
function startMadness() {
    const body = document.body;
    const ui = document.getElementById('ui-container');
    const final = document.getElementById('final-screen');

    // [단계 1] UI 숨기기 및 화면 흔들림 시작
    ui.style.display = 'none';
    body.classList.add('mode-madness');

    // [단계 2] 파티클(피, 눈알) 생성
    // 피 파편 600개 생성
    createParticles(600, 'blood-mad', {size: [15, 40], speed: [0.2, 1.0], radius: 3000});

    // 기괴한 눈알 150개 생성
    createParticles(150, 'eye-mad', {size: [50, 100], speed: [1.0, 3.0], radius: 2500, opacity: [0.5, 0.9]});

    // [단계 3] 1.8초 후 폭발 종료 및 결과 화면 표시
    setTimeout(() => {
        body.classList.remove('mode-madness');
        body.style.backgroundColor = '#000';
        final.style.display = 'flex';
    }, 1800);
}

/**
 * 랜덤 파티클을 생성하고 애니메이션을 부여하는 함수
 */
function createParticles(count, type, options) {
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = `particle ${type}`;
        document.body.appendChild(p);

        const size = rand(options.size[0], options.size[1]);
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        
        if (options.opacity) {
            p.style.opacity = rand(options.opacity[0], options.opacity[1]);
        }

        const angle = Math.random() * Math.PI * 2;
        const dist = rand(100, options.radius);
        const destinationX = Math.cos(angle) * dist;
        const destinationY = Math.sin(angle) * dist;

        const animation = p.animate([
            { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', left: '50%', top: '50%', opacity: options.opacity ? options.opacity[1] : 1 },
            { transform: `translate(${destinationX}px, ${destinationY}px) scale(0) rotate(${rand(0, 1080)}deg)`, left: '50%', top: '50%', opacity: 0 }
        ], {
            duration: rand(options.speed[0] * 1000, options.speed[1] * 1000),
            easing: 'cubic-bezier(0.1, 0.9, 0.2, 1)',
            delay: Math.random() * 400
        });

        animation.onfinish = () => p.remove();
    }
}

/**
 * 범위 내 랜덤 숫자를 반환하는 헬퍼 함수
 */
function rand(min, max) {
    return Math.random() * (max - min) + min;
}