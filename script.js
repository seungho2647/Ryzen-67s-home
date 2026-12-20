//기초 환경설정
const loginDialog열기 = document.getElementById("loginDialog열기")
const loginDialog나가기 = document.getElementById("loginDialog나가기")
const loginDialog = document.getElementById("loginDialog")
const 회원가입Dialog열기 = document.getElementById("회원가입Dialog열기")
const 회원가입Dialog나가기 = document.getElementById("회원가입Dialog나가기")
const 회원가입Dialog = document.getElementById("회원가입Dialog")

//login창 여닫단
loginDialog열기.addEventListener("click", () => {
    loginDialog.showModal();
});
loginDialog나가기.addEventListener("click", () => {
    loginDialog.close();
});

//회원가입창 여닫단
회원가입Dialog열기.addEventListener("click", () => {
    loginDialog.close();
    회원가입Dialog.showModal();
});
회원가입Dialog나가기.addEventListener("click", () => {
    회원가입Dialog.close();
});

// 경기 일정 및 기록 json 연결
async function loadDivCards() {
    try {
        const response = await fetch("./card.json");
        if (!response.ok) {
            throw new Error(`Error! status code: ${response.status}`)
        }
    const items = await response.json();

    items.forEach(item => {
        const container = document.getElementById("scheduleCard");
        const cardDiv = document.createElement("div");
        cardDiv.innerHTML =`
            <h2 style="color: yellow;">${item.date}</h2>
            <h2 style="color: orange;">${item.score}</h2>
            <h4>${item.who}</h4>
            <p>${item.whereWhen}</p>
        `;
        container.appendChild(cardDiv);
        cardDiv.classList.add("cardDiv");
    });
    items.forEach(item => {
        const container = document.getElementById("scheduleCardDialog");
        const cardDialog = document.createElement("dialog");
        cardDialog.innerHTML =`
            <h4>${item.detail}</h4>
        `;
        container.appendChild(cardDialog);
        cardDialog.classList.add("defaultDialog");
    });
    } catch (error) {
        console.error("일정 카드를 불러오는 데 실패했습니다:", error);
    }
}
loadDivCards();

//그리고 그 카드 누르면 다이얼로그 띄우고 거기에 상세 데이터 ㄱ