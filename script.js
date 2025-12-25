// Medical Test Database
const testsDatabase = {
    "cbc": {
        name: "Complete Blood Count (CBC)",
        icon: "🩸",
        simpleExplanation: "A blood test that counts different types of cells in your blood - red cells, white cells, and platelets.",
        whyDone: "Doctors use this to check your overall health, detect infections, anemia, or blood disorders. It's one of the most common routine tests.",
        preparation: "Usually no special preparation needed. You can eat and drink normally unless your doctor says otherwise.",
        urgency: "Routine",
        resultsIndicate: "Normal results mean your blood cell counts are in healthy ranges. Abnormal results might show infection, anemia, or need for further tests.",
        reassurance: "This is a very common, simple blood test. Most people get this regularly. A single abnormal result doesn't mean something serious - many factors can affect blood counts."
    },
    "blood sugar": {
        name: "Blood Glucose/Sugar Test",
        icon: "🍬",
        simpleExplanation: "A test that measures the amount of sugar (glucose) in your blood.",
        whyDone: "Checks how your body handles sugar. Used to screen for or monitor diabetes, and sometimes done as part of routine health checks.",
        preparation: "Fasting test: Don't eat or drink (except water) for 8-12 hours before. Random test: No preparation needed. Follow your doctor's specific instructions.",
        urgency: "Routine",
        resultsIndicate: "Normal means your blood sugar is in healthy range. High levels might suggest diabetes or prediabetes. Low levels could indicate other conditions.",
        reassurance: "This is one of the most common tests done worldwide. Even if results are high, lifestyle changes and treatment work very well for most people."
    },
    "lipid profile": {
        name: "Lipid Profile / Cholesterol Test",
        icon: "❤️",
        simpleExplanation: "A blood test that measures fats in your blood, including good and bad cholesterol and triglycerides.",
        whyDone: "Helps assess your risk for heart disease and stroke. Commonly done as part of routine health checkups, especially after age 40.",
        preparation: "Usually requires fasting for 9-12 hours (only water allowed). Some newer tests don't require fasting - check with your doctor.",
        urgency: "Routine",
        resultsIndicate: "Results show if your cholesterol levels are healthy. High 'bad' cholesterol or low 'good' cholesterol may increase heart disease risk.",
        reassurance: "High cholesterol is very common and manageable through diet, exercise, and if needed, medication. Early detection is excellent for prevention."
    },
    "thyroid": {
        name: "Thyroid Function Test (TSH, T3, T4)",
        icon: "🦋",
        simpleExplanation: "Blood tests that check how well your thyroid gland is working. The thyroid controls your body's energy use and metabolism.",
        whyDone: "Done when you have symptoms like fatigue, weight changes, mood changes, or as a routine screening. Checks if your thyroid is overactive or underactive.",
        preparation: "No special preparation needed. Take medications as usual unless your doctor advises otherwise.",
        urgency: "Routine",
        resultsIndicate: "Normal means your thyroid is functioning well. Abnormal results may indicate overactive or underactive thyroid, both very treatable conditions.",
        reassurance: "Thyroid problems are incredibly common, especially in women. They're highly treatable with simple medication, and most people live completely normal lives."
    },
    "liver function": {
        name: "Liver Function Test (LFT)",
        icon: "🫀",
        simpleExplanation: "A group of blood tests that check how well your liver is working and if there's any liver damage.",
        whyDone: "Used to detect liver disease, monitor liver health, check medication effects on the liver, or as part of routine health assessment.",
        preparation: "Usually no fasting required, but some doctors prefer it. Avoid alcohol for 24 hours before the test.",
        urgency: "Routine",
        resultsIndicate: "Normal results mean your liver is functioning well. Abnormal results might indicate liver inflammation, damage, or other conditions requiring further evaluation.",
        reassurance: "The liver is very resilient and can heal itself in many cases. Abnormal results don't always mean serious disease - they guide your doctor to help you."
    },
    "kidney function": {
        name: "Kidney Function Test (Creatinine, BUN)",
        icon: "💧",
        simpleExplanation: "Blood tests that check how well your kidneys are filtering waste from your blood.",
        whyDone: "Used to detect kidney problems, monitor chronic conditions like diabetes or high blood pressure, or check medication effects.",
        preparation: "No special preparation usually needed. Drink water normally and avoid excessive meat intake the day before.",
        urgency: "Routine",
        resultsIndicate: "Normal results mean your kidneys are filtering properly. Abnormal results might suggest kidney stress or disease, requiring further evaluation.",
        reassurance: "Early detection of kidney issues allows for effective management. Many kidney conditions can be managed well with diet, medication, and lifestyle changes."
    },
    "vitamin d": {
        name: "Vitamin D Test",
        icon: "☀️",
        simpleExplanation: "A blood test that measures the level of Vitamin D in your body. Vitamin D is important for bone health and immunity.",
        whyDone: "Done when you have bone problems, muscle weakness, fatigue, or as routine screening, especially if you have limited sun exposure.",
        preparation: "No special preparation needed. You can eat and drink normally.",
        urgency: "Routine",
        resultsIndicate: "Normal means you have adequate Vitamin D. Low levels are very common and easily treated with supplements and sun exposure.",
        reassurance: "Vitamin D deficiency is extremely common worldwide and is one of the easiest nutritional deficiencies to correct with simple supplements."
    },
    "vitamin b12": {
        name: "Vitamin B12 Test",
        icon: "💊",
        simpleExplanation: "A blood test that checks the level of Vitamin B12 in your blood. B12 is essential for nerve function and blood cell production.",
        whyDone: "Done if you have fatigue, weakness, numbness, or are vegetarian/vegan. Also checked in people with digestive issues.",
        preparation: "No fasting needed. However, avoid B12 supplements for a few days before the test if possible (check with your doctor).",
        urgency: "Routine",
        resultsIndicate: "Normal means adequate B12. Low levels can cause fatigue and nerve problems, but are easily treated with supplements or injections.",
        reassurance: "B12 deficiency is common, especially in vegetarians and older adults. It responds very well to treatment, and symptoms improve within weeks."
    },
    "hba1c": {
        name: "HbA1c (Glycated Hemoglobin)",
        icon: "📊",
        simpleExplanation: "A blood test that shows your average blood sugar level over the past 2-3 months.",
        whyDone: "Used to diagnose diabetes, prediabetes, or monitor blood sugar control in people with diabetes.",
        preparation: "No fasting required - this test can be done any time of day.",
        urgency: "Routine",
        resultsIndicate: "Normal (<5.7%) means good sugar control. 5.7-6.4% suggests prediabetes. 6.5% or higher may indicate diabetes.",
        reassurance: "This test gives a complete picture of your sugar control. If high, lifestyle changes and medication work extremely well. Regular monitoring helps prevent complications."
    },
    "urine routine": {
        name: "Urine Routine / Urinalysis",
        icon: "🧪",
        simpleExplanation: "A test that examines your urine to check for infections, kidney problems, diabetes, and other conditions.",
        whyDone: "Done to detect urinary tract infections, kidney disease, diabetes, or as part of routine health checkups.",
        preparation: "Collect first morning urine if possible. Clean the genital area before collecting. Collect midstream urine in a clean container.",
        urgency: "Routine",
        resultsIndicate: "Normal means no infection or abnormalities detected. Abnormal results might show infection, blood, protein, or sugar requiring further evaluation.",
        reassurance: "This is a very simple, non-invasive test. Urinary infections are common and easily treated. Most abnormalities are minor and treatable."
    },
    "ecg": {
        name: "ECG / EKG (Electrocardiogram)",
        icon: "💓",
        simpleExplanation: "A quick, painless test that records the electrical activity of your heart using stickers placed on your chest.",
        whyDone: "Checks heart rhythm, detects heart problems, evaluates chest pain, or done before surgery as a routine precaution.",
        preparation: "No fasting needed. Wear comfortable clothing. Avoid oily lotions on chest. Mention any medications you're taking.",
        urgency: "Routine",
        resultsIndicate: "Normal means your heart's electrical activity is regular. Abnormal results might show rhythm issues, past heart damage, or need for further tests.",
        reassurance: "This is a completely painless, safe test that takes only a few minutes. Many minor ECG changes are normal variations and not concerning."
    },
    "chest xray": {
        name: "Chest X-Ray",
        icon: "🫁",
        simpleExplanation: "An imaging test that takes pictures of your chest, including lungs, heart, and chest bones, using very low radiation.",
        whyDone: "Used to check for lung infections, heart size, chest injuries, or as routine screening before surgery or for certain jobs.",
        preparation: "No special preparation. Remove jewelry and metal objects. Wear simple clothing. Inform if pregnant.",
        urgency: "Routine",
        resultsIndicate: "Normal means clear lungs and normal heart size. Abnormal results might show infections, fluid, or other findings requiring follow-up.",
        reassurance: "This is one of the oldest, safest imaging tests. Radiation exposure is minimal - less than a day's natural background radiation."
    },
    "ultrasound abdomen": {
        name: "Abdominal Ultrasound",
        icon: "📡",
        simpleExplanation: "A painless imaging test that uses sound waves (like sonar) to create pictures of organs in your belly.",
        whyDone: "Examines liver, gallbladder, kidneys, pancreas, and spleen. Used for abdominal pain, checking organ size, or detecting stones.",
        preparation: "Usually requires fasting for 6-8 hours. Drink water as instructed. Wear comfortable loose clothing.",
        urgency: "Routine",
        resultsIndicate: "Normal means organs look healthy in size and structure. Abnormal findings might show stones, cysts, or enlarged organs needing further evaluation.",
        reassurance: "This is completely safe with no radiation. The gel might feel cold, but the test is painless. Many findings like simple cysts are very common and harmless."
    }
};

// State
let selectedTests = [];
const runtimeTests = {};

const synonyms = {
    "complete blood count": "cbc",
    "full blood count": "cbc",
    "fbc": "cbc",
    "cbp": "cbc",
    "blood glucose": "blood sugar",
    "glucose": "blood sugar",
    "sugar": "blood sugar",
    "cholesterol": "lipid profile",
    "lipids": "lipid profile",
    "tsh": "thyroid",
    "t3": "thyroid",
    "t4": "thyroid",
    "lft": "liver function",
    "liver test": "liver function",
    "kft": "kidney function",
    "renal function": "kidney function",
    "creatinine": "kidney function",
    "bun": "kidney function",
    "b12": "vitamin b12",
    "vit b12": "vitamin b12",
    "vit d": "vitamin d",
    "hba1c": "hba1c",
    "glycated hemoglobin": "hba1c",
    "urinalysis": "urine routine",
    "urine test": "urine routine",
    "ekg": "ecg",
    "electrocardiogram": "ecg",
    "xray chest": "chest xray",
    "chest x-ray": "chest xray",
    "usg abdomen": "ultrasound abdomen",
    "ultrasound": "ultrasound abdomen",
    "sonography": "ultrasound abdomen"
};

function normalizeText(text) {
    return (text || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function makeCustomKey(name) {
    const base = normalizeText(name).slice(0, 60).replace(/\s+/g, "-") || "custom";
    const unique = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    return `custom:${base}:${unique}`;
}

function getTestByKey(key) {
    return testsDatabase[key] || runtimeTests[key] || null;
}

function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a) return b.length;
    if (!b) return a.length;
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + cost
            );
        }
    }
    return dp[m][n];
}

function parseMultipleTests(input) {
    const raw = (input || "").trim();
    if (!raw) return [];
    return raw
        .split(/,|\band\b|\b&\b|\n/gi)
        .map(s => s.trim())
        .filter(Boolean);
}

function bestMatch(term) {
    const normalized = normalizeText(term);
    if (!normalized) return null;

    // Synonym exact
    if (synonyms[normalized]) return { key: synonyms[normalized], score: 0, kind: "synonym" };

    // Exact key
    if (testsDatabase[normalized]) return { key: normalized, score: 0, kind: "exact" };

    // Exact name
    for (const key of Object.keys(testsDatabase)) {
        const nameNorm = normalizeText(testsDatabase[key].name);
        if (nameNorm === normalized) return { key, score: 0, kind: "exact" };
    }

    // Contains
    for (const key of Object.keys(testsDatabase)) {
        const nameNorm = normalizeText(testsDatabase[key].name);
        if (key.includes(normalized) || nameNorm.includes(normalized)) {
            return { key, score: 1, kind: "contains" };
        }
    }

    // Fuzzy (typos)
    let best = null;
    for (const key of Object.keys(testsDatabase)) {
        const keyScore = levenshtein(normalized, key);
        const nameScore = levenshtein(normalized, normalizeText(testsDatabase[key].name));
        const score = Math.min(keyScore, nameScore);
        if (!best || score < best.score) best = { key, score, kind: "fuzzy" };
    }

    // Threshold: tolerate small typos
    const maxAllowed = normalized.length <= 6 ? 2 : 3;
    if (best && best.score <= maxAllowed) return best;

    return null;
}

function guessTestTemplate(name) {
    const n = normalizeText(name);
    const icon = (() => {
        if (/(mri|ct|scan|x ray|xray|ultrasound|sonography)/.test(n)) return "🖼️";
        if (/(ecg|ekg|electrocardio)/.test(n)) return "💓";
        if (/(urine|urinalysis)/.test(n)) return "🧪";
        if (/(stool)/.test(n)) return "🧫";
        if (/(blood|cbc|hemoglobin|glucose|cholesterol|hba1c|vitamin|thyroid|liver|kidney|creatinine)/.test(n)) return "🩸";
        return "🧾";
    })();

    let simpleExplanation = "A medical test used to collect information about how your body is working.";
    let whyDone = "Doctors order this test to help understand symptoms, check general health, or monitor an existing health concern.";
    let preparation = "Preparation depends on the exact test. Follow the lab or your doctor’s instructions.";
    let urgency = "Routine";
    let resultsIndicate = "Results are usually reported as normal or abnormal. Abnormal results often mean your doctor may ask follow-up questions or order additional tests.";
    let reassurance = "Many tests are ordered just to be safe or to rule things out. A test name alone doesn’t mean something serious.";

    if (/(x ray|xray|ct|mri|ultrasound|sonography|scan)/.test(n)) {
        simpleExplanation = "An imaging test that creates pictures of the inside of your body.";
        whyDone = "Commonly used to look at organs or bones and help explain pain, swelling, injury, or other symptoms.";
        preparation = "Often no major preparation. You may need to remove metal objects. Tell the staff if you are pregnant or could be pregnant.";
        resultsIndicate = "Normal results mean the images look typical. Abnormal findings may show inflammation, fluid, growths, stones, injury, or other changes that need follow-up.";
        reassurance = "Imaging is very common. Many findings are minor or incidental and just help guide next steps.";
    } else if (/(ecg|ekg|electrocardio)/.test(n)) {
        simpleExplanation = "A quick, painless test that records your heart’s electrical activity using stickers placed on your skin.";
        whyDone = "Often done for chest discomfort, palpitations, shortness of breath, or as a routine heart check.";
        preparation = "No fasting. Wear comfortable clothing; avoid lotions on the chest area.";
        resultsIndicate = "Normal means your heart rhythm and electrical patterns look typical. Abnormal results can suggest rhythm changes or other patterns that your doctor will evaluate.";
        reassurance = "An ECG is safe and takes only a few minutes. Many minor changes can be normal variations.";
    } else if (/(urine|urinalysis)/.test(n)) {
        simpleExplanation = "A urine test that checks for signs of infection and how your kidneys and body are working.";
        whyDone = "Commonly ordered for burning while urinating, frequent urination, fever, or as part of a routine check.";
        preparation = "Often best with a clean-catch, midstream sample. Follow collection instructions from the lab.";
        resultsIndicate = "Normal means no concerning findings. Abnormal results can show infection markers, blood, protein, or sugar that may need follow-up.";
        reassurance = "Urine tests are simple and non-invasive. Abnormal results often have straightforward explanations.";
    } else if (/(blood|cbc|hemoglobin|glucose|cholesterol|hba1c|vitamin|thyroid|liver|kidney|creatinine)/.test(n)) {
        simpleExplanation = "A blood test that measures specific substances or cells in your blood.";
        whyDone = "Used to check overall health, screen for common problems, or monitor an ongoing condition.";
        preparation = "Some blood tests require fasting, others do not. Confirm with your doctor or the lab.";
        resultsIndicate = "Normal results fall within expected ranges. Abnormal results may suggest your doctor should review diet, medications, timing of the test, or do more testing.";
        reassurance = "Blood tests are extremely common. One abnormal value doesn’t automatically mean a serious problem.";
    }

    return {
        name: name,
        icon,
        simpleExplanation,
        whyDone,
        preparation,
        urgency,
        resultsIndicate,
        reassurance
    };
}

function showSuggestions(term) {
    const box = document.getElementById('searchSuggestions');
    const normalized = normalizeText(term);
    if (!normalized || normalized.length < 2) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }

    const candidates = Object.keys(testsDatabase)
        .map(key => {
            const t = testsDatabase[key];
            const score = Math.min(
                levenshtein(normalized, key),
                levenshtein(normalized, normalizeText(t.name))
            );
            const boosted = (key.includes(normalized) || normalizeText(t.name).includes(normalized)) ? score - 2 : score;
            return { key, score: boosted, test: t };
        })
        .sort((a, b) => a.score - b.score)
        .slice(0, 6);

    if (candidates.length === 0) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }

    box.innerHTML = candidates
        .map(c => `
            <button class="suggestion-item" type="button" data-key="${c.key}">
                <span>${c.test.icon}</span>
                <span>${escapeHtml(c.test.name)}</span>
                <span class="muted">(${escapeHtml(c.key)})</span>
            </button>
        `)
        .join('');
    box.style.display = 'block';

    box.querySelectorAll('.suggestion-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-key');
            toggleTest(key);
            const input = document.getElementById('searchInput');
            input.value = '';
            showSuggestions('');
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTestButtons();
    setupEventListeners();
    updateUI();
});

function initializeTestButtons() {
    const testButtons = document.getElementById('testButtons');
    const commonTests = ['cbc', 'blood sugar', 'thyroid', 'lipid profile', 'vitamin d', 'hba1c'];
    
    commonTests.forEach(testKey => {
        const test = testsDatabase[testKey];
        if (test) {
            const btn = document.createElement('button');
            btn.className = 'test-btn';
            btn.textContent = test.name;
            btn.onclick = () => toggleTest(testKey);
            btn.dataset.testKey = testKey;
            testButtons.appendChild(btn);
        }
    });
}

function setupEventListeners() {
    const input = document.getElementById('searchInput');
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchTests();
        }
        if (e.key === 'Escape') {
            showSuggestions('');
        }
    });

    input.addEventListener('input', function() {
        showSuggestions(input.value);
    });

    document.addEventListener('click', function(e) {
        const box = document.getElementById('searchSuggestions');
        if (!box) return;
        const inSearch = e.target === input || box.contains(e.target);
        if (!inSearch) showSuggestions('');
    });
}

function toggleTest(testKey) {
    if (!getTestByKey(testKey) && testsDatabase[testKey] === undefined) return;
    const index = selectedTests.indexOf(testKey);
    if (index > -1) {
        selectedTests.splice(index, 1);
    } else {
        selectedTests.push(testKey);
    }
    renderSelection();
}

function searchTests() {
    const input = document.getElementById('searchInput');
    const raw = input.value;
    const terms = parseMultipleTests(raw);
    if (terms.length === 0) return;

    let anyAdded = false;
    for (const term of terms) {
        const match = bestMatch(term);
        if (match) {
            if (!selectedTests.includes(match.key)) {
                selectedTests.push(match.key);
                anyAdded = true;
            }
            continue;
        }

        // Create a safe fallback “AI” explanation for unknown tests
        const customKey = makeCustomKey(term);
        runtimeTests[customKey] = guessTestTemplate(term);
        selectedTests.push(customKey);
        anyAdded = true;
    }

    input.value = '';
    showSuggestions('');
    if (anyAdded) renderSelection();
}

function updateSelectedTests() {
    const container = document.getElementById('selectedTests');
    if (selectedTests.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    let html = '<div class="selected-header">Selected Tests:</div><div class="selected-tags">';
    selectedTests.forEach(testKey => {
        const test = getTestByKey(testKey);
        if (!test) return;
        html += `
            <span class="selected-tag">
                ${test.name}
                <span class="remove" onclick="removeTest('${testKey}')">✕</span>
            </span>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

function updateButtonStates() {
    document.querySelectorAll('.test-btn').forEach(btn => {
        const testKey = btn.dataset.testKey;
        if (selectedTests.includes(testKey)) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

function removeTest(testKey) {
    const index = selectedTests.indexOf(testKey);
    if (index > -1) {
        selectedTests.splice(index, 1);
        renderSelection();
    }
}

function explainTests() {
    if (selectedTests.length === 0) {
        alert('Please select at least one test to get an explanation.');
        return;
    }
    
    const context = document.getElementById('contextInput').value.trim();
    const resultsDiv = document.getElementById('results');
    
    let html = '';
    
    // Add context if provided
    if (context) {
        html += `
            <div class="context-display">
                <strong>Context:</strong> ${escapeHtml(context)}
            </div>
        `;
    }
    
    // Add each test explanation
    selectedTests.forEach(testKey => {
        const test = getTestByKey(testKey);
        if (test) html += createTestCard(test);
    });
    
    resultsDiv.innerHTML = html;
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function createTestCard(test) {
    const urgencyClass = getUrgencyClass(test.urgency);
    
    return `
        <div class="test-card">
            <h2>${test.icon} ${test.name}</h2>
            
            <div class="test-section">
                <h3>📝 Simple Explanation:</h3>
                <p>${test.simpleExplanation}</p>
            </div>
            
            <div class="test-section">
                <h3>🔍 Why This Test Is Done:</h3>
                <p>${test.whyDone}</p>
            </div>
            
            <div class="test-section">
                <h3>📋 Preparation (If Any):</h3>
                <p>${test.preparation}</p>
            </div>
            
            <div class="test-section">
                <h3>⏱️ Urgency Level:</h3>
                <span class="urgency-badge ${urgencyClass}">${test.urgency}</span>
            </div>
            
            <div class="test-section">
                <h3>📊 What the Results Usually Indicate:</h3>
                <p>${test.resultsIndicate}</p>
            </div>
            
            <div class="test-section">
                <h3>💚 Key Reassurance for the Patient:</h3>
                <div class="reassurance-box">
                    <p>${test.reassurance}</p>
                </div>
            </div>
        </div>
    `;
}

function getUrgencyClass(urgency) {
    const urgencyLower = urgency.toLowerCase();
    if (urgencyLower.includes('routine')) return 'urgency-routine';
    if (urgencyLower.includes('important')) return 'urgency-important';
    if (urgencyLower.includes('time-sensitive')) return 'urgency-time-sensitive';
    return 'urgency-routine';
}

function clearAll() {
    selectedTests = [];
    document.getElementById('searchInput').value = '';
    document.getElementById('contextInput').value = '';
    document.getElementById('results').innerHTML = '';
    showSuggestions('');
    renderSelection();
}

function updateUI() {
    const contextCard = document.getElementById('contextCard');
    const actionButtons = document.getElementById('actionButtons');
    
    if (selectedTests.length > 0) {
        contextCard.style.display = 'block';
        actionButtons.style.display = 'flex';
    } else {
        contextCard.style.display = 'none';
        actionButtons.style.display = 'none';
    }
}

function renderSelection() {
    updateSelectedTests();
    updateButtonStates();
    updateUI();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
