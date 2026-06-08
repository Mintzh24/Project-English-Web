document.addEventListener("DOMContentLoaded", function() {
    
    // === 1. MEKANISME NAVIGASI PERPINDAHAN STAGE ===
    const stageCards = document.querySelectorAll('.stage-card');
    const stageContents = document.querySelectorAll('.stage-content');
    const audioPlayers = document.querySelectorAll('audio');

    stageCards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('active')) return;

            stageCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');

            const targetStageId = this.getAttribute('data-stage');
            stageContents.forEach(content => content.classList.remove('active'));
            
            const activeStageContent = document.getElementById(targetStageId);
            if (activeStageContent) {
                activeStageContent.classList.add('active');
            }

            // Hentikan suara audio jika pindah menu tab stage
            audioPlayers.forEach(audio => {
                audio.pause();
                audio.currentTime = 0;
            });
        });
    });


    // === 2. LOGIKA KOREKSI OTOMATIS: STAGE 1 (BEGINNER A1-A2) ===
    const submitBtnBeg = document.querySelector('#stage-beginner .game-btn-submit');
    const beginnerForm = document.querySelector('#stage-beginner .game-quiz-form');

    const keyAnswersBeg = {
        "pa-q1": "b", "pa-q2": "b", "pa-q3": "b", "pa-q4": "b", "pa-q5": "b",
        "pb-q1": "T", "pb-q2": "F", "pb-q3": "T", "pb-q4": "F", "pb-q5": "F"
    };
    const keyPartCBeg = ["mystery", "flowers", "recipes", "salad", "taylor swift", "coldplay"];
    const keyPartDBeg = ["D", "C", "A", "E", "B"];

    if (submitBtnBeg) {
        submitBtnBeg.addEventListener('click', function() {
            let skorBenar = 0;
            const totalSoal = 5 + 5 + keyPartCBeg.length + keyPartDBeg.length;

            beginnerForm.querySelectorAll('.feedback-tag, .score-board-result, .table-key-tip, .select-key-tip').forEach(el => el.remove());
            beginnerForm.querySelectorAll('.game-question-card, .quiz-table tr, .vocab-item').forEach(el => {
                el.classList.remove('correct-card', 'wrong-card');
            });

            // Part A
            for (let i = 1; i <= 5; i++) {
                const radioGroup = document.getElementsByName(`pa-q${i}`);
                if (radioGroup.length === 0) continue;
                const card = radioGroup[0].closest('.game-question-card');
                let userAnswer = "";
                radioGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersBeg[`pa-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersBeg[`pa-q${i}`].toUpperCase()})</span>`);
                }
            }

            // Part B
            for (let i = 1; i <= 5; i++) {
                const radioGroup = document.getElementsByName(`pb-q${i}`);
                if (radioGroup.length === 0) continue;
                const card = radioGroup[0].closest('.game-question-card');
                let userAnswer = "";
                radioGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersBeg[`pb-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersBeg[`pb-q${i}`]})</span>`);
                }
            }

            // Part C
            const tableInputs = beginnerForm.querySelectorAll('.table-text-input');
            tableInputs.forEach((input, index) => {
                const cleanAnswer = input.value.trim().toLowerCase();
                const correctAnswer = keyPartCBeg[index];
                if (cleanAnswer === correctAnswer) {
                    skorBenar++; input.style.borderColor = "#52b788"; input.style.backgroundColor = "#e8f5e9";
                } else {
                    input.style.borderColor = "#e63946"; input.style.backgroundColor = "#ffebee";
                    input.insertAdjacentHTML('afterend', `<span class="table-key-tip" style="display:block; margin-top:4px; color:#e63946; font-size:12px;">Kunci: ${correctAnswer}</span>`);
                }
            });

            // Part D
            const selects = beginnerForm.querySelectorAll('.vocab-select');
            selects.forEach((select, index) => {
                const card = select.closest('.vocab-item');
                const userAnswer = select.value.toUpperCase();
                const correctAnswer = keyPartDBeg[index];
                if (userAnswer === correctAnswer) {
                    skorBenar++; card.classList.add('correct-card');
                } else {
                    card.classList.add('wrong-card');
                    select.insertAdjacentHTML('afterend', `<span class="select-key-tip" style="color:#e63946; font-size:12px;"> (Kunci: ${correctAnswer})</span>`);
                }
            });

            const nilaiAkhir = Math.round((skorBenar / totalSoal) * 100);
            showScoreBoard(beginnerForm, nilaiAkhir, skorBenar, totalSoal, "A1-A2 Beginner Checklist");
        });
    }


    // === 3. LOGIKA KOREKSI OTOMATIS: STAGE 2 (INTERMEDIATE B1-B2) ===
    const submitBtnInt = document.querySelector('#stage-intermediate .game-btn-submit');
    const intermediateForm = document.querySelector('#stage-intermediate .game-quiz-form');

    const keyAnswersInt = {
        "int-pa-q1": "b", "int-pa-q2": "b", "int-pa-q3": "b", "int-pa-q4": "a", "int-pa-q5": "c",
        "int-pb-q1": "F", "int-pb-q2": "F", "int-pb-q3": "T", "int-pb-q4": "T", "int-pb-q5": "F"
    };
    const keyPartCInt = ["active", "evenings", "comic books", "weather", "cooking", "guitar"];
    const keyPartDInt = ["b", "a", "d", "c", "e"];

    if (submitBtnInt) {
        submitBtnInt.addEventListener('click', function() {
            let skorBenar = 0;
            const totalSoalOtomatis = 5 + 5 + keyPartCInt.length + keyPartDInt.length;

            intermediateForm.querySelectorAll('.feedback-tag, .score-board-result, .table-key-tip, .select-key-tip').forEach(el => el.remove());
            intermediateForm.querySelectorAll('.game-question-card, .quiz-table tr, .vocab-item').forEach(el => {
                el.classList.remove('correct-card', 'wrong-card');
            });

            // Task 1
            for (let i = 1; i <= 5; i++) {
                const currentGroup = document.getElementsByName(`int-pa-q${i}`);
                if (currentGroup.length === 0) continue;
                const card = currentGroup[0].closest('.game-question-card');
                let userAnswer = "";
                currentGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersInt[`int-pa-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersInt[`int-pa-q${i}`].toUpperCase()})</span>`);
                }
            }

            // Task 2
            for (let i = 1; i <= 5; i++) {
                const currentGroup = document.getElementsByName(`int-pb-q${i}`);
                if (currentGroup.length === 0) continue;
                const card = currentGroup[0].closest('.game-question-card');
                let userAnswer = "";
                currentGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersInt[`int-pb-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersInt[`int-pb-q${i}`]})</span>`);
                }
            }

            // Task 3
            const tableInputsInt = intermediateForm.querySelectorAll('.intermediate-table');
            tableInputsInt.forEach((input, index) => {
                const cleanAnswer = input.value.trim().toLowerCase();
                const correctAnswer = keyPartCInt[index];
                if (cleanAnswer === correctAnswer) {
                    skorBenar++; input.style.borderColor = "#52b788"; input.style.backgroundColor = "#e8f5e9";
                } else {
                    input.style.borderColor = "#e63946"; input.style.backgroundColor = "#ffebee";
                    input.insertAdjacentHTML('afterend', `<span class="table-key-tip" style="display:block; margin-top:4px; color:#e63946; font-size:12px;">Kunci: ${correctAnswer}</span>`);
                }
            });

            // Task 4
            const selectsInt = intermediateForm.querySelectorAll('.int-vocab-item select');
            selectsInt.forEach((select, index) => {
                const card = select.closest('.vocab-item');
                const userAnswer = select.value.toLowerCase();
                const correctAnswer = keyPartDInt[index];
                if (userAnswer === correctAnswer) {
                    skorBenar++; card.classList.add('correct-card');
                } else {
                    card.classList.add('wrong-card');
                    select.insertAdjacentHTML('afterend', `<span class="select-key-tip" style="color:#e63946; font-size:12px;"> (Kunci: ${correctAnswer.toUpperCase()})</span>`);
                }
            });

            const nilaiAkhir = Math.round((skorBenar / totalSoalOtomatis) * 100);
            showScoreBoard(intermediateForm, nilaiAkhir, skorBenar, totalSoalOtomatis, "B1-B2 Intermediate Checklist");
        });
    }


    // === 4. LOGIKA KOREKSI OTOMATIS: STAGE 3 (ADVANCED B2-C1) ===
    const submitBtnAdv = document.querySelector('#stage-advanced .game-btn-submit');
    const advancedForm = document.querySelector('#stage-advanced .game-quiz-form');

    const keyAnswersAdv = {
        "adv-pa-q1": "b", "adv-pa-q2": "c", "adv-pa-q3": "b", "adv-pa-q4": "a", "adv-pa-q5": "b",
        "adv-pb-q1": "F", "adv-pb-q2": "T", "adv-pb-q3": "F", "adv-pb-q4": "T", "adv-pb-q5": "F"
    };
    const keyPartCAdv = ["perseverance", "stamina", "sharpening", "relationships", "holistic"];
    const keyPartDAdv = ["b", "d", "a", "e", "c"];

    if (submitBtnAdv) {
        submitBtnAdv.addEventListener('click', function() {
            let skorBenar = 0;
            const totalSoalOtomatis = 5 + 5 + keyPartCAdv.length + keyPartDAdv.length;

            advancedForm.querySelectorAll('.feedback-tag, .score-board-result, .table-key-tip, .select-key-tip').forEach(el => el.remove());
            advancedForm.querySelectorAll('.game-question-card, .vocab-item').forEach(el => {
                el.classList.remove('correct-card', 'wrong-card');
            });

            // Task 1: Multiple Choice
            for (let i = 1; i <= 5; i++) {
                const currentGroup = document.getElementsByName(`adv-pa-q${i}`);
                if (currentGroup.length === 0) continue;
                const card = currentGroup[0].closest('.game-question-card');
                let userAnswer = "";
                currentGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersAdv[`adv-pa-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersAdv[`adv-pa-q${i}`].toUpperCase()})</span>`);
                }
            }

            // Task 2: Fill in the Blanks
            const blankInputsAdv = advancedForm.querySelectorAll('.advanced-blank');
            blankInputsAdv.forEach((input, index) => {
                const cleanAnswer = input.value.trim().toLowerCase();
                const correctAnswer = keyPartCAdv[index];
                if (cleanAnswer === correctAnswer) {
                    skorBenar++; input.style.borderColor = "#52b788"; input.style.backgroundColor = "#e8f5e9";
                } else {
                    input.style.borderColor = "#e63946"; input.style.backgroundColor = "#ffebee";
                    input.insertAdjacentHTML('afterend', `<span class="table-key-tip" style="color:#e63946; font-size:12px; margin-left: 5px;">Kunci: ${correctAnswer}</span>`);
                }
            });

            // Task 3: True or False
            for (let i = 1; i <= 5; i++) {
                const currentGroup = document.getElementsByName(`adv-pb-q${i}`);
                if (currentGroup.length === 0) continue;
                const card = currentGroup[0].closest('.game-question-card');
                let userAnswer = "";
                currentGroup.forEach(radio => { if (radio.checked) userAnswer = radio.value; });

                if (userAnswer === keyAnswersAdv[`adv-pb-q${i}`]) {
                    skorBenar++; card.classList.add('correct-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag correct"><i class="fa-solid fa-circle-check"></i> Correct</span>`);
                } else {
                    card.classList.add('wrong-card');
                    card.insertAdjacentHTML('beforeend', `<span class="feedback-tag wrong"><i class="fa-solid fa-circle-xmark"></i> Wrong (Kunci: ${keyAnswersAdv[`adv-pb-q${i}`]})</span>`);
                }
            }

            // Task 4: Vocabulary Matching
            const selectsAdv = advancedForm.querySelectorAll('.adv-vocab-item select');
            selectsAdv.forEach((select, index) => {
                const card = select.closest('.vocab-item');
                const userAnswer = select.value.toLowerCase();
                const correctAnswer = keyPartDAdv[index];
                if (userAnswer === correctAnswer) {
                    skorBenar++; card.classList.add('correct-card');
                } else {
                    card.classList.add('wrong-card');
                    select.insertAdjacentHTML('afterend', `<span class="select-key-tip" style="color:#e63946; font-size:12px;"> (Kunci: ${correctAnswer.toUpperCase()})</span>`);
                }
            });

            const nilaiAkhir = Math.round((skorBenar / totalSoalOtomatis) * 100);
            showScoreBoard(advancedForm, nilaiAkhir, skorBenar, totalSoalOtomatis, "B2-C1 Advanced Checklist");
        });
    }


    // === FUNGSIONALITAS UTAMA PEMBUATAN REKAP SCOREBOARD ===
    function showScoreBoard(targetForm, score, correctCount, totalCount, stageTitle) {
        let evidenceContent = "";
        
        if (stageTitle.includes("Advanced")) {
            evidenceContent = `
                <li><strong>Task 1 (Multiple Choice):</strong> 1-b (Emotional resilience), 2-c (Endorphins), 3-b (Age-related cognitive decline), 4-a (Community & belonging), 5-b (Allocate time for hobbies).</li>
                <li><strong>Task 2 (Fill in the Blanks):</strong> (1) perseverance, (2) stamina, (3) sharpening, (4) relationships, (5) holistic.</li>
                <li><strong>Task 3 (True or False):</strong> 1-F (Membutuhkan banyak waktu & usaha), 2-T, 3-F (Catur termasuk hobi intelektual), 4-T, 5-F (Diversifikasi hobi adalah cara terbaik).</li>
                <li><strong>Task 4 (Vocabulary Matching):</strong> 1-b (Resilience), 2-d (Stamina), 3-a (Acuity), 4-e (Imperative), 5-c (Holistic).</li>
                <li style="color:#b5179e;"><em>*Esai Task 5 bersifat analitis/open-ended, silakan dievaluasi secara manual oleh pengajar.</em></li>
            `;
        } else if (stageTitle.includes("Intermediate")) {
            evidenceContent = `
                <li><strong>Task 1:</strong> 1-b, 2-b, 3-b, 4-a, 5-c.</li>
                <li><strong>Task 2:</strong> 1-F, 2-F, 3-T, 4-T, 5-F.</li>
                <li><strong>Task 3:</strong> (1) active, (2) evenings, (3) comic books, (4) weather, (5) cooking, (6) guitar.</li>
                <li><strong>Task 4:</strong> 1-b, 2-a, 3-d, 4-c, 5-e.</li>
            `;
        } else {
            evidenceContent = `
                <li><strong>Part A:</strong> 1-b, 2-b, 3-b, 4-b, 5-b.</li>
                <li><strong>Part B:</strong> 1-T, 2-F, 3-T, 4-F, 5-F.</li>
                <li><strong>Part C:</strong> (1) mystery, (2) flowers, (3) recipes, (4) salad, (5) taylor swift, (6) coldplay.</li>
                <li><strong>Part D:</strong> 1-D, 2-C, 3-A, 4-E, 5-B.</li>
            `;
        }

        const scoreboardHTML = `
            <div class="score-board-result" style="margin-top: 30px; border: 2px dashed #b5a499; padding: 20px; background-color: #fcfaf7; border-radius: 12px;">
                <div class="score-summary-box" style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px;">
                    <div class="score-circle" style="background: #b5a499; color: white; width: 80px; height: 80px; border-radius: 50%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                        <h2 style="margin: 0; font-size: 28px;">${score}</h2>
                        <span style="font-size: 10px;">Skor</span>
                    </div>
                    <div class="score-details">
                        <h3><i class="fa-solid fa-trophy"></i> Mission Report (${stageTitle})</h3>
                        <p>Benar: <strong>${correctCount}</strong> dari <strong>${totalCount}</strong> soal objektif.</p>
                        <p>Status: ${score >= 70 ? '<span style="color: green; font-weight: bold;">PASSED 🔥</span>' : '<span style="color: red; font-weight: bold;">FAILED ❌</span>'}</p>
                    </div>
                </div>
                <div class="evidence-box" style="border-top: 1px solid #ddd; padding-top: 15px;">
                    <h3 style="margin-top: 0;"><i class="fa-solid fa-book-open"></i> Key & Evidence Analysis:</h3>
                    <ul style="padding-left: 20px; line-height: 1.6rem; color: #555;">
                        ${evidenceContent}
                    </ul>
                </div>
            </div>
        `;

        targetForm.insertAdjacentHTML('beforeend', scoreboardHTML);
        targetForm.querySelector('.score-board-result').scrollIntoView({ behavior: 'smooth' });
    }
});