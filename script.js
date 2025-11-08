// --- 1. 프로젝트 데이터 및 변수 설정 ---
const missions = [
    { 
        id: 'seed', 
        name: '창조의 씨앗', 
        location: '설문대여성문화센터', 
        isCollected: false, 
        imagePath: './seed_creation.png',
        description: "할망이 섬을 창조할 때 사용했던 생명의 씨앗입니다. 이 씨앗은 여성들의 지혜와 역사가 응축된 이 공간에서 다시 깨어납니다.",
        introDescription: "첫 번째 탐험의 목표는 '창조의 씨앗'을 찾는 것입니다. 제주를 만든 설문대할망의 지혜가 담긴 이 씨앗은 역사와 문화의 중심지에서 여러분을 기다립니다.", 
        quiz: "설문대할망에게 가장 기억에 남는 추억은 무엇일까요? 자유롭게 상상하여 답변해주세요.", // 정답 없는 퀴즈
        answer: null // 정답 없음
    },
    { 
        id: 'guard', 
        name: '수호의 조각', 
        location: '제주돌문화공원', 
        isCollected: false, 
        imagePath: './seed_wish.png',
        description: "수많은 돌 속에는 할망의 눈물이 스며들어 있습니다. 이 조각은 돌에 깃든 땅의 정령을 깨우고, 우리 가족을 수호하는 힘을 가졌습니다.",
        introDescription: "제주 땅의 역사와 영혼이 깃든 돌문화공원에서 '수호의 조각'을 찾아야 합니다. 땅의 정령을 깨워 가족을 지킬 힘을 얻으세요.",
        quiz: "제주의 전통 돌하르방은 어떤 의미를 가지고 있을까요? 자유롭게 상상하여 답변해주세요.", // 정답 없는 퀴즈
        answer: null
    },
    { 
        id: 'peace', 
        name: '평화의 바람개비', 
        location: '제주4.3평화공원', 
        isCollected: false, 
        imagePath: './seed_peace.png',
        description: "분노와 슬픔을 잠재우고 평화를 기원하는 바람개비입니다. 비극의 역사가 서린 이곳에서, 희망의 바람을 불어넣어 평화를 완성하세요.",
        introDescription: "마지막 목표는 '평화의 바람개비'입니다. 슬픔을 넘어선 평화의 공간에서, 과거를 기억하고 미래의 희망을 불어넣어야 합니다.",
        quiz: "제주 4.3 사건이 우리에게 주는 교훈은 무엇일까요? 자유롭게 생각하여 답변해주세요.", // 정답 없는 퀴즈
        answer: null
    }
];

const dialogues = [
    "사랑하는 나의 아이들아, 드디어 이 할망이 만든 섬에 발을 디뎠구나. 나는 설문대, 이 땅의 모든 산과 오름, 그리고 숨 쉬는 너희의 어머니이니라.",
    "나의 창조의 흔적은 돌이 되었고, 백록담의 물이 되었으며, 너희가 딛고 선 역사 속에 스며들어 있단다. 이제 너희가 이 섬의 역사를 나의 눈으로 보며, 그 지혜를 깨우칠 차례이다.",
    "이 할망이 보낸 첫 번째 '창조의 씨앗'을 가지고, 설문대여성문화센터로 향해라. 너희의 탐험은 그곳의 돌에서부터 시작될지니." 
];

let dialogueIndex = 0;
let currentMissionIndex = 0;
let cameraStream = null;

// --- 2. DOM 요소 선택 ---
const introScreen = document.getElementById('intro-screen');
const mainScreen = document.getElementById('main-mission-screen');
const dialogueText = document.getElementById('dialogue-text');
const nextDialogueBtn = document.getElementById('next-dialogue-btn');
const startNextMissionBtn = document.getElementById('start-next-mission-btn');

const modal = document.getElementById('mission-modal');
const step1 = document.getElementById('step-1'); 
const step2 = document.getElementById('step-2'); 
const step3 = document.getElementById('step-3'); 
const step4 = document.getElementById('step-4'); 

const missionTitleInfo = document.getElementById('mission-title-info');
const missionDescInfo = document.getElementById('mission-desc-info'); 
const startQuizBtn = document.getElementById('start-quiz-btn'); 

const quizQuestion = document.getElementById('quiz-question');
const quizAnswerInput = document.getElementById('quiz-answer-input');
const quizFeedback = document.getElementById('quiz-feedback');
const continueAfterQuizBtn = document.getElementById('continue-after-quiz-btn'); // 퀴즈 답변 무관 진행 버튼

const missionLocationText = document.getElementById('mission-location');
const missionItemImage = document.getElementById('mission-item-image');
const missionDescriptionText = document.getElementById('mission-description'); 
const startAuthBtn = document.getElementById('start-auth-btn'); 

const cameraPreview = document.getElementById('camera-preview');
const cameraCanvas = document.getElementById('camera-canvas'); // 캡처용 캔버스
const takePhotoBtn = document.getElementById('take-photo-btn'); // 사진 찍기 버튼
const collectItemBtn = document.getElementById('collect-item-btn');


// --- 3. 인트로 화면 로직 ---
function showNextDialogue() {
    if (dialogueIndex < dialogues.length) {
        dialogueText.textContent = dialogues[dialogueIndex];
        dialogueIndex++;
    } else {
        introScreen.style.display = 'none';
        mainScreen.style.display = 'block';
        renderMissionStatus();
    }
}
nextDialogueBtn.addEventListener('click', showNextDialogue);
document.addEventListener('DOMContentLoaded', showNextDialogue);


// --- 4. 메인 미션 화면 로직 ---
function renderMissionStatus() {
    const missionStatusList = document.getElementById('mission-status-list');
    const rewardSection = document.getElementById('reward-section');
    
    missionStatusList.innerHTML = '';
    missions.forEach(mission => {
        const status = mission.isCollected ? '✅ 수집 완료' : '❌ 미수집';
        const itemHtml = `<p><b>${mission.name}</b> (${mission.location}): ${status}</p>`;
        missionStatusList.innerHTML += itemHtml;
    });

    const allCollected = missions.every(m => m.isCollected);
    if (allCollected) {
        rewardSection.style.display = 'block';
        startNextMissionBtn.style.display = 'none';
    } else {
        rewardSection.style.display = 'none';
        startNextMissionBtn.style.display = 'block';
    }
}

// '다음 미수집 미션 시작' 버튼 클릭 -> Step 1 (미션 개요 팝업) 표시
startNextMissionBtn.addEventListener('click', () => {
    const nextMission = missions.find(m => !m.isCollected);
    if (!nextMission) return; 

    currentMissionIndex = missions.findIndex(m => m.id === nextMission.id);
    
    // Step 1: 미션 개요 업데이트
    missionTitleInfo.textContent = `미션: ${nextMission.name}`;
    missionDescInfo.textContent = nextMission.introDescription; 
    
    // 모달 열기 및 Step 1 표시
    modal.style.display = 'flex';
    step1.style.display = 'block'; 
    step2.style.display = 'none';
    step3.style.display = 'none';
    step4.style.display = 'none';
});


// --- 5. 미션 모달 4단계 로직 ---

// Step 1 버튼 클릭 -> Step 2 (퀴즈) 전환
startQuizBtn.addEventListener('click', () => {
    const currentMission = missions[currentMissionIndex];

    quizQuestion.textContent = currentMission.quiz;
    quizAnswerInput.value = ''; // 입력 필드 초기화
    quizFeedback.textContent = ''; // 피드백 메시지 초기화

    step1.style.display = 'none';
    step2.style.display = 'block'; 
});

// Step 2 버튼 ('다음 단계로') 클릭 -> 퀴즈 답변 무관 진행
continueAfterQuizBtn.addEventListener('click', () => {
    const currentMission = missions[currentMissionIndex];
    const userAnswer = quizAnswerInput.value.trim(); // 사용자 답변

    if (currentMission.answer === null) { // 정답이 없는 자유 답변 퀴즈
        if (userAnswer === "") {
             quizFeedback.textContent = '답변을 입력해주세요.';
             quizFeedback.style.color = 'red';
             return;
        } else {
            quizFeedback.textContent = '답변이 기록되었습니다! 다음 장소를 확인하세요.';
            quizFeedback.style.color = 'green';
        }
    } else { // 정답이 있는 퀴즈 (현재는 사용 안 함)
        const correctAnswer = currentMission.answer.trim().toLowerCase();
        if (userAnswer.toLowerCase() === correctAnswer) {
            quizFeedback.textContent = '🎉 정답입니다! 다음 장소를 확인하세요.';
            quizFeedback.style.color = 'green';
        } else {
            quizFeedback.textContent = '❌ 오답입니다. 하지만 다음 단계로 진행합니다.';
            quizFeedback.style.color = 'orange';
        }
    }

    // 1.5초 후 Step 3 (장소/아이템 확인)으로 전환
    setTimeout(() => {
        step2.style.display = 'none';
        step3.style.display = 'block';
        
        // Step 3 내용 업데이트
        missionLocationText.textContent = currentMission.location;
        missionItemImage.src = currentMission.imagePath; 
        missionDescriptionText.textContent = currentMission.description; 
    }, 1500);
});

// Step 3 버튼 ('현장 인증 시작') 클릭 -> Step 4 (카메라 화면) 전환
startAuthBtn.addEventListener('click', async () => {
    step3.style.display = 'none';
    step4.style.display = 'block'; 

    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); // 후면 카메라 우선
        cameraPreview.srcObject = cameraStream;
    } catch (err) {
        console.error("카메라 접근 오류: ", err);
        alert("카메라 접근 권한이 필요합니다. 설정에서 허용해주세요.");
    }
});

// --- 카메라로 사진 찍기 기능 추가 ---
takePhotoBtn.addEventListener('click', () => {
    if (cameraStream) {
        const context = cameraCanvas.getContext('2d');
        cameraCanvas.width = cameraPreview.videoWidth;
        cameraCanvas.height = cameraPreview.videoHeight;
        context.drawImage(cameraPreview, 0, 0, cameraCanvas.width, cameraCanvas.height);

        const dataURL = cameraCanvas.toDataURL('image/png'); // PNG 이미지 데이터
        
        // 다운로드 링크 생성 및 클릭
        const link = document.createElement('a');
        link.href = dataURL;
        link.download = `할망런_기념사진_${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        alert("사진이 갤러리에 저장됩니다.");
    } else {
        alert("카메라가 활성화되어 있지 않습니다.");
    }
});


// Step 4 버튼 ('아이템 수집 완료') 클릭
collectItemBtn.addEventListener('click', () => {
    missions[currentMissionIndex].isCollected = true;
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    
    modal.style.display = 'none';
    renderMissionStatus();
});

// 바우처 교환 안내 버튼 (현재는 콘솔 로그만)
document.getElementById('show-voucher-info-btn').addEventListener('click', () => {
    alert("바우처 교환 안내: 모든 미션을 완료하고 운영 부스에서 실물 바우처로 교환하세요!");
});