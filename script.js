// 비밀 페이지 이동
function goSecret() {
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "secret.html";
    }, 2000);
}


// 비밀 코드 확인
function checkCode() {
    const input = document.getElementById("codeInput").value.trim().toUpperCase();
    const result = document.getElementById("result");

    if (input === "PUN-001") {
        result.innerHTML = `
            <h3>SECRET-001</h3>
            <p>제푼에 대한 비밀 기록이 복구되었습니다.</p>
        `;
    }

    else if (input === "EDEL-001") {
        result.innerHTML = `
            <h3>SECRET-002</h3>
            <p>에델의 기록 일부가 복구되었습니다.</p>
        `;
    }

    else {
        result.innerHTML = `
            <p>ACCESS DENIED</p>
        `;
    }
}


// 기록 파일 펼치기
document.addEventListener("DOMContentLoaded", () => {
    const files = document.querySelectorAll(".file");

    files.forEach(file => {
        file.addEventListener("click", () => {
            file.classList.toggle("hidden");
        });
    });

    // 랜덤 메시지
    const secretMessage = document.getElementById("secretMessage");

    if (secretMessage && Math.random() < 0.15) {
        secretMessage.style.display = "block";
    }
});
