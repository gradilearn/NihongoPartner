// ============================================================
// storage.js
// SSW CBT Storage Manager
// ============================================================

const ACTIVE_EXAM_KEY = "ssw_active_exam_state";


// =========================
// ACTIVE EXAM
// =========================

function initiateExamState(category, questions, durationSeconds) {

    const state = {
        category: category,
        questions: questions,
        answers: Array(questions.length).fill(null),
        currentIndex: 0,
        remainingTime: durationSeconds
    };

    localStorage.setItem(
        ACTIVE_EXAM_KEY,
        JSON.stringify(state)
    );

    return state;
}


function getActiveExamState() {

    const data = localStorage.getItem(ACTIVE_EXAM_KEY);

    if (!data) return null;

    try {

        return JSON.parse(data);

    } catch (error) {

        console.error("Failed load exam state:", error);

        localStorage.removeItem(ACTIVE_EXAM_KEY);

        return null;
    }
}


function updateActiveExamState(state) {

    localStorage.setItem(
        ACTIVE_EXAM_KEY,
        JSON.stringify(state)
    );

}


function clearActiveExamState() {

    localStorage.removeItem(ACTIVE_EXAM_KEY);

}



// =========================
// HISTORY
// =========================

function getExamHistory(category) {

    const key = `ssw_history_${category}`;

    const data = localStorage.getItem(key);

    if (!data) return [];

    try {

        return JSON.parse(data);

    } catch (error) {

        console.error("Failed load history:", error);

        return [];

    }

}



function saveResultToHistory(result) {

    const category = result.category;

    if (!category) {

        console.error("Category missing");

        return;

    }


    const history = getExamHistory(category);

    history.unshift(result);


    localStorage.setItem(
        `ssw_history_${category}`,
        JSON.stringify(history.slice(0,50))
    );


    localStorage.setItem(
        `ssw_result_${result.id}`,
        JSON.stringify(result)
    );

}



function getExamResultById(examId) {

    const data = localStorage.getItem(
        `ssw_result_${examId}`
    );


    if (!data) return null;


    try {

        return JSON.parse(data);

    } catch(error) {

        console.error("Failed load result:", error);

        return null;

    }

}



// =========================
// CLEAR DATA
// =========================

function clearExamHistory(category) {

    localStorage.removeItem(
        `ssw_history_${category}`
    );

}



// ============================================================
// CHAT AI -- riwayat percakapan (auto-hapus setelah N hari)
// ============================================================
// Setiap sesi chat disimpan sebagai key terpisah "ssw_chat_session_<id>",
// plus 1 index ringkas "ssw_chat_index" (daftar id + judul + waktu update)
// supaya panel Riwayat tidak perlu baca semua sesi penuh satu-satu.
// Retensi (default 3 hari) diambil dari CHAT_AI_CONFIG.historyRetentionDays
// di config.js -- kalau config.js belum dimuat, fallback ke 3 hari.

const CHAT_INDEX_KEY = "ssw_chat_index";

function _chatRetentionMs() {
    var days = (typeof CHAT_AI_CONFIG !== "undefined" && CHAT_AI_CONFIG.historyRetentionDays)
        ? CHAT_AI_CONFIG.historyRetentionDays
        : 3;
    return days * 24 * 60 * 60 * 1000;
}

function _getChatIndex() {
    try {
        return JSON.parse(localStorage.getItem(CHAT_INDEX_KEY) || "[]");
    } catch (e) {
        return [];
    }
}

function _saveChatIndex(index) {
    localStorage.setItem(CHAT_INDEX_KEY, JSON.stringify(index));
}

// Buang sesi yang sudah lewat masa retensi. Dipanggil otomatis di awal
// setiap operasi baca/tulis chat supaya ruang localStorage tetap hemat
// tanpa perlu background job/alarm terpisah.
function purgeExpiredChatSessions() {
    var index = _getChatIndex();
    var now = Date.now();
    var ttl = _chatRetentionMs();

    var kept = [];
    index.forEach(function (entry) {
        if (now - entry.updatedAt > ttl) {
            localStorage.removeItem("ssw_chat_session_" + entry.id);
        } else {
            kept.push(entry);
        }
    });

    if (kept.length !== index.length) {
        _saveChatIndex(kept);
    }

    return kept;
}

function createChatSession() {
    var id = "c" + Date.now() + Math.random().toString(36).slice(2, 7);
    var now = Date.now();
    var session = { id: id, title: "Obrolan baru", messages: [], createdAt: now, updatedAt: now };

    localStorage.setItem("ssw_chat_session_" + id, JSON.stringify(session));

    var index = purgeExpiredChatSessions();
    index.unshift({ id: id, title: session.title, updatedAt: now });
    _saveChatIndex(index);

    localStorage.setItem("ssw_chat_active_id", id);

    return session;
}

function getChatSession(id) {
    var data = localStorage.getItem("ssw_chat_session_" + id);
    if (!data) return null;
    try {
        return JSON.parse(data);
    } catch (e) {
        return null;
    }
}

// Simpan sesi (dipanggil tiap ada pesan baru). Judul otomatis diambil dari
// pesan pertama user (dipotong) kalau sesi masih berjudul default.
function saveChatSession(session) {
    session.updatedAt = Date.now();

    if (session.title === "Obrolan baru" && session.messages.length > 0) {
        var firstUserMsg = session.messages.find(function (m) { return m.role === "user" && m.text; });
        if (firstUserMsg) {
            session.title = firstUserMsg.text.slice(0, 40) + (firstUserMsg.text.length > 40 ? "…" : "");
        }
    }

    localStorage.setItem("ssw_chat_session_" + session.id, JSON.stringify(session));

    var index = _getChatIndex();
    var entry = index.find(function (e) { return e.id === session.id; });
    if (entry) {
        entry.title = session.title;
        entry.updatedAt = session.updatedAt;
    } else {
        index.unshift({ id: session.id, title: session.title, updatedAt: session.updatedAt });
    }
    index.sort(function (a, b) { return b.updatedAt - a.updatedAt; });
    _saveChatIndex(index);
}

function getChatSessionList() {
    return purgeExpiredChatSessions().sort(function (a, b) { return b.updatedAt - a.updatedAt; });
}

function deleteChatSession(id) {
    localStorage.removeItem("ssw_chat_session_" + id);
    var index = _getChatIndex().filter(function (e) { return e.id !== id; });
    _saveChatIndex(index);

    if (localStorage.getItem("ssw_chat_active_id") === id) {
        localStorage.removeItem("ssw_chat_active_id");
    }
}

function getActiveChatSessionId() {
    purgeExpiredChatSessions();
    var id = localStorage.getItem("ssw_chat_active_id");
    if (id && getChatSession(id)) return id;
    return null;
}

function setActiveChatSessionId(id) {
    localStorage.setItem("ssw_chat_active_id", id);
}


function clearAllCBTData() {

    Object.keys(localStorage).forEach(key => {

        if (key.startsWith("ssw_")) {

            localStorage.removeItem(key);

        }

    });

}