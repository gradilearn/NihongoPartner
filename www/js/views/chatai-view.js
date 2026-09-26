/**
 * js/views/chatai-view.js
 * Halaman "ChatAI" -- MANDIRI dengan Pipa Data Streaming TTS dan Antrean Audio Berkinerja Tinggi.
 */
(function () {
    "use strict";

    var session = null;          
    var isNavigatingBack = false;
    var pendingImage = null;     
    var pendingAudio = null;     

    var mediaRecorder = null;
    var recordedChunks = [];
    var recordStartedAt = 0;
    var recordTimerInterval = null;

    var isLiveMode = false;
    var liveTurnId = 0;          
    var liveAudioCtx = null;
    var liveAnalyser = null;
    var liveSilenceTimer = null;
    var liveHardStopTimer = null;
    var liveStream = null;

    var activeUtterance = null;
    var isSendingMessage = false;
    var isRecordingCancelled = false;

    // ===== KOMPONEN PIPA DATA VOICE LIVE STREAMING & DUAL QUEUE =====
    var sentenceBuffer = "";
    var isStreamFinished = false;
    var SENTENCE_DELIMITERS = /[.!?;。！？；\n]/;
    var activeAbortController = null;

    // State Manajer Audio & Fetch TTS Paralel yang Aman
    var sentenceCount = 0;
    var playIndex = 0;
    var sentences = []; // Menyimpan objek: { index, text, audioUrl, fetched, error, fetching }
    var activeTtsFetches = 0;
    var isPlayingAudio = false;
    var voiceState = "idle"; // "idle" | "listening" | "processing" | "speaking" | "stopping"

    var liveAudioPlayer = null;
    var container_ref = null; 

    var CHAT_CATEGORIES = [
        {
            id: "translate",
            icon: "🔤",
            label: "Translate",
            desc: "Terjemahan cepat + penjelasan singkat",
            introText: "Mode Translate:\nSilahkan kirim teks yang ingin diterjemahkan."
        },
        {
            id: "percakapan",
            icon: "💬",
            label: "Percakapan",
            desc: "Latihan ngobrol bahasa Jepang",
            introText: "Mode Percakapan:\nAyo mulai ngobrol dalam bahasa Jepang, saya akan bantu koreksi & balas."
        },
        {
            id: "latihan",
            icon: "📝",
            label: "Latihan Soal",
            desc: "Soal latihan ujian SSW Kaigo",
            introText: "Mode Latihan Soal:\nKatakan topiknya (misal: DPL, MMT, KK, KDK, SB) atau ketik \"mulai\" untuk soal acak."
        },
        {
            id: "explore_japan",
            icon: "🌸",
            label: "Eksplor Jepang",
            desc: "Cari tahu berbagai hal tentang Jepang",
            introText: "Mode Eksplor Jepang:\nTanyakan apa saja tentang Jepang."
        }
    ];

    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str || "";
        return div.innerHTML;
    }

    function svg(paths, size) {
        size = size || 20;
        return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
    }

    function sanitizeMimeType(mimeType) {
        if (!mimeType) return "";
        return mimeType.split(";")[0].trim();
    }

    function formatMarkdown(text) {
        if (!text) return "";
        var cleaned = text.replace(/\n{3,}/g, "\n\n");
        var escaped = escapeHtml(cleaned);
        escaped = escaped.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        escaped = escaped.replace(/\*(.*?)\*/g, "<em>$1</em>");
        escaped = escaped.replace(/^\s*[-*]\s+(.*)$/gm, "&bull; $1");
        escaped = escaped.replace(/\n/g, "<br>");
        return escaped;
    }

    var ICONS = {
        plus: svg('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'),
        mic: svg('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>'),
        stop: svg('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
        send: svg('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'),
        live: svg('<path d="M4 15a1 1 0 0 1-1-1v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1z"/><path d="M8 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0v10a1 1 0 0 1-1 1z"/><path d="M12 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0v16a1 1 0 0 1-1 1z"/><path d="M16 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0v10a1 1 0 0 1-1 1z"/><path d="M20 15a1 1 0 0 1-1-1v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1z"/>'),
        newChat: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
        history: svg('<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/>'),
        close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
        trash: svg('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>'),
        play: svg('<polygon points="5 3 19 12 5 21 5 3"/>'),
        back: svg('<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>'),
        image: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>'),
        aiSpark: '<svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><circle cx="12" cy="2.5" r="1" fill="currentColor" stroke="none"/><line x1="12" y1="3.5" x2="12" y2="5"/><circle cx="9" cy="14" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1.3" fill="currentColor" stroke="none"/><path d="M9.5 17.5c.6.5 1.4.8 2.5.8s1.9-.3 2.5-.8"/><line x1="1.5" y1="13" x2="4" y2="13"/><line x1="20" y1="13" x2="22.5" y2="13"/></svg>'
    };

    function stopAllAudioAndMic() {
        if (isLiveMode) {
            var actionBtn = document.getElementById("chataiActionBtn");
            if (actionBtn) {
                try { exitLiveMode(actionBtn); } catch (e) {}
            } else {
                isLiveMode = false;
                liveTurnId++;
            }
        }

        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch (e) {}
        }

        stopAIPlayback();

        if (liveStream) {
            try {
                liveStream.getTracks().forEach(function (track) { track.stop(); });
            } catch (e) {}
            liveStream = null;
        }

        if (liveAudioCtx) {
            try { liveAudioCtx.close(); } catch (e) {}
            liveAudioCtx = null;
        }

        clearTimeout(liveSilenceTimer);
        clearTimeout(liveHardStopTimer);
        liveSilenceTimer = null;
        liveHardStopTimer = null;
        liveTurnId++;
    }

    function goBackToOrigin() {
        stopAllAudioAndMic();
        isNavigatingBack = true;
        if (window.history && window.history.length > 1) {
            window.history.back();
            return;
        }
        var ref = document.referrer;
        if (ref && ref.indexOf(window.location.origin) === 0) {
            window.location.replace(ref);
            return;
        }
        window.location.replace("index.html#home");
    }

    function blobToBase64(blob) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onloadend = function () {
                var result = reader.result || "";
                resolve(result.split(",")[1] || "");
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    function pickSupportedMimeType(candidates) {
        if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
        for (var i = 0; i < candidates.length; i++) {
            if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
        }
        return "";
    }

    function saveChatSessionSafe(sess) {
        if (isLiveMode) return; 
        if (typeof saveChatSession !== "function") return;
        try {
            saveChatSession(sess);
        } catch (err) {
            var isQuotaExceeded = err && (
                err.name === "QuotaExceededError" ||
                err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
                err.code === 22 ||
                err.code === 1014
            );
            if (isQuotaExceeded) {
                try {
                    saveChatSession(buildStorageSafeSessionCopy(sess));
                } catch (err2) {}
            }
        }
    }

    function buildStorageSafeSessionCopy(sess) {
        if (!sess || !sess.messages) return sess;
        var total = sess.messages.length;
        var copy = {};
        for (var k in sess) {
            if (Object.prototype.hasOwnProperty.call(sess, k)) copy[k] = sess[k];
        }
        copy.messages = sess.messages.map(function (m, idx) {
            var isRecent = idx >= total - 2;
            if (!isRecent && m.audio && m.audio.base64) {
                var mCopy = {};
                for (var mk in m) {
                    if (Object.prototype.hasOwnProperty.call(m, mk)) mCopy[mk] = m[mk];
                }
                mCopy.audio = { mimeType: m.audio.mimeType, base64: "", durationSec: m.audio.durationSec };
                return mCopy;
            }
            return m;
        });
        return copy;
    }

    function sessionMessagesToContents(messages) {
        return messages.map(function (m) {
            var parts = [];
            if (m.text) parts.push({ text: m.text });
            if (m.image) {
                parts.push({
                    inline_data: {
                        mime_type: sanitizeMimeType(m.image.mimeType),
                        data: m.image.base64
                    }
                });
            }
            if (m.audio) {
                parts.push({
                    inline_data: {
                        mime_type: sanitizeMimeType(m.audio.mimeType),
                        data: m.audio.base64
                    }
                });
            }
            return { role: m.role === "user" ? "user" : "model", parts: parts };
        });
    }

    // Streaming API Klien
    async function callGeminiProxyStream(messages, category, onChunk) {
        if (!window.CHAT_AI_CONFIG || !CHAT_AI_CONFIG.proxyUrl) {
            throw new Error("CHAT_AI_CONFIG belum diatur di config.js");
        }

        var appSecret = CHAT_AI_CONFIG.appSharedSecret || "";
        var apiKey = CHAT_AI_CONFIG.apiKey || "";
        var headers = { "Content-Type": "application/json" };

        if (appSecret) {
            headers["X-App-Secret"] = appSecret;
        } else if (apiKey) {
            headers["Authorization"] = "Bearer " + apiKey;
        }

        if (activeAbortController) {
            activeAbortController.abort();
        }
        activeAbortController = new AbortController();

        var res = await fetch(CHAT_AI_CONFIG.proxyUrl, {
            method: "POST",
            headers: headers,
            signal: activeAbortController.signal,
            body: JSON.stringify({
                model: CHAT_AI_CONFIG.model || "gemini-3.5-flash",
                contents: sessionMessagesToContents(messages),
                category: category || "default",
                stream: true 
            })
        });

        if (!res.ok) {
            throw new Error("Gagal memulai koneksi streaming (HTTP " + res.status + ")");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";
        let isFirstChunk = true;

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            let lines = buffer.split("\n");
            buffer = lines.pop(); 

            for (let line of lines) {
                line = line.trim();
                if (!line) continue;

                if (line.startsWith("data:")) {
                    let dataStr = line.slice(5).trim();
                    if (dataStr === "[DONE]") continue;

                    try {
                        let parsed = JSON.parse(dataStr);
                        if (isFirstChunk) {
                            console.log("[AI] Groq first chunk");
                            isFirstChunk = false;
                        }

                        let textChunk = "";
                        if (parsed.text) {
                            textChunk = parsed.text;
                        } else if (parsed.choices && parsed.choices[0].delta && parsed.choices[0].delta.content) {
                            textChunk = parsed.choices[0].delta.content;
                        } else if (parsed.candidates && parsed.candidates[0].content && parsed.candidates[0].content.parts[0].text) {
                            textChunk = parsed.candidates[0].content.parts[0].text;
                        }

                        if (textChunk) {
                            onChunk(textChunk);
                        }
                    } catch (e) {}
                }
            }
        }
    }

    // ===== MANAJEMEN DUAL QUEUE (FETCH TTS PARALEL & PEMUTARAN AUDIO) =====
    function appendToSentenceBuffer(chunk, onSentenceComplete) {
        sentenceBuffer += chunk;
        let match;
        while ((match = sentenceBuffer.match(SENTENCE_DELIMITERS))) {
            let index = match.index;
            let sentence = sentenceBuffer.slice(0, index + 1).trim();
            sentenceBuffer = sentenceBuffer.slice(index + 1);
            if (sentence) {
                onSentenceComplete(sentence);
            }
        }
    }

    function flushRemainingSentence(onSentenceComplete) {
        let sentence = sentenceBuffer.trim();
        if (sentence) {
            onSentenceComplete(sentence);
        }
        sentenceBuffer = "";
    }

    function addToAudioQueue(sentence, container, actionBtn, turnId) {
        if (!isLiveMode || turnId !== liveTurnId) return;

        let index = sentenceCount++;
        let item = {
            index: index,
            text: sentence,
            audioUrl: null,
            fetched: false,
            error: false,
            fetching: false
        };
        sentences.push(item);
        console.log("[AI] Groq sentence ready:", sentence);
        triggerTtsFetch();
    }

    // Pre-fetching parallel aman (maksimal 2 concurrency)
    function triggerTtsFetch() {
        if (!isLiveMode) return;
        if (activeTtsFetches >= 2) return; 

        let nextItem = sentences.find(s => !s.fetched && !s.error && s.audioUrl === null && s.fetching !== true);
        if (!nextItem) return;

        nextItem.fetching = true;
        activeTtsFetches++;
        console.log(`[TTS] sentence queued: "${nextItem.text}"`);

        (async () => {
            try {
                let voice = await fetchAIVoice(nextItem.text);
                nextItem.audioUrl = "data:" + voice.mimeType + ";base64," + voice.audioBase64;
                nextItem.fetched = true;
            } catch (e) {
                console.warn("[TTS] pre-fetch gagal, disiapkan untuk fallback manual:", e);
                nextItem.error = true;
                nextItem.fetched = true; 
            } finally {
                nextItem.fetching = false;
                activeTtsFetches--;
                triggerTtsFetch(); 
                triggerPlayback(); 
            }
        })();

        if (activeTtsFetches < 2) {
            triggerTtsFetch();
        }
    }

    // Playback Queue Teratur (Anti overlap & Gapless)
    function triggerPlayback() {
        if (!isLiveMode || isPlayingAudio) return;

        let currentItem = sentences.find(s => s.index === playIndex);
        if (!currentItem) {
            if (isStreamFinished && playIndex >= sentenceCount) {
                console.log("[AUDIO] Semua antrean audio telah diputar.");
                voiceState = "listening";
                var statusText = document.getElementById("chatai-live-status-text");
                if (statusText) statusText.innerText = "Partner AI Sedang Menyimak...";

                if (isLiveMode) {
                    liveRecordTurn(container_ref, document.getElementById("chataiActionBtn"), liveTurnId);
                }
            }
            return;
        }

        if (!currentItem.fetched) return; // Tunggu fetch selesai

        if (currentItem.error || !currentItem.audioUrl) {
            console.log(`[AUDIO] Memutar via browser fallback: "${currentItem.text}"`);
            isPlayingAudio = true;
            voiceState = "speaking";
            console.log("[TTS] audio started");
            speakBrowserFallback(currentItem.text, function () {
                isPlayingAudio = false;
                console.log("[TTS] audio completed");
                playIndex++;
                triggerPlayback();
            });
            return;
        }

        isPlayingAudio = true;
        voiceState = "speaking";
        console.log("[TTS] audio started");

        var statusText = document.getElementById("chatai-live-status-text");
        if (statusText) statusText.innerText = "Partner AI Sedang Menjawab...";

        if (!liveAudioPlayer) {
            liveAudioPlayer = new Audio();
        }

        liveAudioPlayer.src = currentItem.audioUrl;
        liveAudioPlayer.onended = function () {
            isPlayingAudio = false;
            console.log("[TTS] audio completed");
            playIndex++;
            triggerPlayback();
        };
        liveAudioPlayer.onerror = function () {
            console.warn("[AUDIO] error memutar, beralih ke speech synthesis.");
            speakBrowserFallback(currentItem.text, function () {
                isPlayingAudio = false;
                console.log("[TTS] audio completed");
                playIndex++;
                triggerPlayback();
            });
        };

        liveAudioPlayer.play().catch(function (err) {
            console.warn("[AUDIO] play ditolak, menggunakan fallback:", err);
            speakBrowserFallback(currentItem.text, function () {
                isPlayingAudio = false;
                console.log("[TTS] audio completed");
                playIndex++;
                triggerPlayback();
            });
        });
    }

    function clearAudioQueue() {
        sentences = [];
        sentenceCount = 0;
        playIndex = 0;
        activeTtsFetches = 0;
        isPlayingAudio = false;
        isStreamFinished = false;
        stopAIPlayback();
    }

    function getCategoryById(id) {
        for (var i = 0; i < CHAT_CATEGORIES.length; i++) {
            if (CHAT_CATEGORIES[i].id === id) return CHAT_CATEGORIES[i];
        }
        return null;
    }

    function lockCategoryIfUnset() {
        if (!session.category) {
            session.category = "default";
        }
    }

    function startNewSession() {
        session = createChatSession();
        session.category = null;
        session.messages = [];
        saveChatSessionSafe(session);
        pendingImage = null;
        pendingAudio = null;
        return session;
    }

    function render(container) {
        container_ref = container;
        startNewSession();

        container.innerHTML =
            '<div class="chatai-wrap">' +
                '<div class="chatai-header">' +
                    '<div class="chatai-header-left">' +
                        '<button id="chataiBackBtn" class="chatai-icon-btn" aria-label="Kembali" title="Kembali">' + ICONS.back + '</button>' +
                        '<div class="chatai-header-titlewrap">' +
                            '<h1 class="chatai-header-title">Partner AI</h1>' +
                            '<span id="chataiCategoryBadge" class="chatai-category-badge" style="display:none;"></span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="chatai-header-actions">' +
                        '<button id="chataiNewBtn" class="chatai-icon-btn" aria-label="Chat baru" title="Chat baru">' + ICONS.newChat + '</button>' +
                        '<button id="chataiHistoryBtn" class="chatai-icon-btn" aria-label="Riwayat" title="Riwayat">' + ICONS.history + '</button>' +
                    '</div>' +
                '</div>' +
                '<div id="chataiMessages" class="chatai-messages"></div>' +
                '<div id="chataiAttachPreview" class="chatai-attach-preview" style="display:none;"></div>' +
                '<div class="chatai-inputbar">' +
                    '<input type="file" id="chataiImageInput" accept="image/*" style="display:none;">' +
                    '<button id="chataiAttachBtn" class="chatai-round-btn" aria-label="Tambah gambar" title="Tambah gambar">' + ICONS.plus + '</button>' +
                    '<textarea id="chataiInput" rows="1" placeholder="Tanya apa aja..."></textarea>' +
                    '<button id="chataiMicBtn" class="chatai-round-btn" aria-label="Rekam pesan suara" title="Rekam pesan suara">' + ICONS.mic + '</button>' +
                    '<button id="chataiActionBtn" class="chatai-round-btn chatai-round-btn--primary" aria-label="Live chat" title="Mulai obrolan langsung">' + ICONS.live + '</button>' +
                '</div>' +
                '<div id="chataiHistoryOverlay" class="chatai-overlay" style="display:none;">' +
                    '<div class="chatai-overlay-panel">' +
                        '<div class="chatai-overlay-head">' +
                            '<h2>Riwayat Obrolan</h2>' +
                            '<button id="chataiCloseHistoryBtn" class="chatai-icon-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
                        '</div>' +
                        '<p class="chatai-overlay-note">Riwayat tersimpan otomatis terhapus setelah ' + ((window.CHAT_AI_CONFIG && CHAT_AI_CONFIG.historyRetentionDays) || 3) + ' hari.</p>' +
                        '<div id="chataiHistoryList" class="chatai-history-list"></div>' +
                    '</div>' +
                '</div>' +
            '</div>';

        wireEvents(container);
        updateCategoryBadge(container);
        renderMessages();
    }

    function updateCategoryBadge(container) {
        var badge = container.querySelector("#chataiCategoryBadge");
        var inputEl = container.querySelector("#chataiInput");
        if (!badge) return;

        var cat = session.category ? getCategoryById(session.category) : null;
        if (cat) {
            badge.style.display = "";
            badge.textContent = cat.icon + " " + cat.label;
            if (inputEl) inputEl.placeholder = "Tanya apa aja (" + cat.label + ")...";
        } else {
            badge.style.display = "none";
            if (inputEl) inputEl.placeholder = "Tanya apa aja...";
        }
    }

    function bubble(m) {
        var isUser = m.role === "user";
        var wrap = document.createElement("div");
        wrap.className = "chatai-bubble-wrap " + (isUser ? "is-user" : "is-model");

        var b = document.createElement("div");
        b.className = "chatai-bubble " + (isUser ? "is-user" : "is-model") + (m.error ? " is-error" : "");

        if (m.image) {
            var img = document.createElement("img");
            img.src = "data:" + m.image.mimeType + ";base64," + m.image.base64;
            img.className = "chatai-bubble-image";
            b.appendChild(img);
        }

        if (m.audio) {
            var audioTag = document.createElement("audio");
            audioTag.controls = true;
            audioTag.className = "chatai-bubble-audio";
            audioTag.src = "data:" + m.audio.mimeType + ";base64," + m.audio.base64;
            b.appendChild(audioTag);
        }

        var textEl = document.createElement("div");
        textEl.className = "chatai-bubble-text";
        textEl.innerHTML = m.text ? formatMarkdown(m.text) : "";
        b.appendChild(textEl);

        wrap.appendChild(b);
        return wrap;
    }

    function renderMessages() {
        var messagesEl = document.getElementById("chataiMessages");
        if (!messagesEl) return;
        messagesEl.innerHTML = "";

        var isEmpty = !session.messages || session.messages.length === 0;
        if (!isEmpty) {
            session.messages.forEach(function (m) {
                messagesEl.appendChild(bubble(m));
            });
        }

        var showPicker = !session.category && isEmpty;
        if (showPicker) {
            messagesEl.appendChild(buildWelcomeAI());
            var welcomeText = document.createElement("div");
            welcomeText.className = "chatai-empty";
            welcomeText.textContent = "Mulai ngobrol dengan AI di sini. Kirim teks, gambar, suara, atau mulai obrolan langsung.";
            messagesEl.appendChild(welcomeText);
            messagesEl.appendChild(buildCategoryPicker());
        }
        messagesAreaScrollToBottom();
    }

    function messagesAreaScrollToBottom() {
        var messagesEl = document.getElementById("chataiMessages");
        if (messagesEl) {
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }
    }

    function buildWelcomeAI() {
        var wrap = document.createElement("div");
        wrap.className = "chatai-welcome-ai";
        wrap.innerHTML =
            '<div class="chatai-ai-logo">' +
                '<div class="chatai-ai-logo-inner">' + ICONS.aiSpark + '</div>' +
            '</div>' +
            '<h2>Partner AI</h2>';
        return wrap;
    }

    function buildCategoryPicker() {
        var wrap = document.createElement("div");
        wrap.className = "chatai-category-picker";
        wrap.style.cssText = "display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; margin:12px 0 16px;";

        CHAT_CATEGORIES.forEach(function (cat) {
            var chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chatai-category-chip";
            chip.style.cssText = "display:flex; flex-direction:column; align-items:flex-start; gap:2px;" +
                "padding:12px 14px; border-radius:14px; border:1px solid rgba(0,0,0,0.12);" +
                "background:rgba(0,0,0,0.03); cursor:pointer; text-align:left; width:100%; box-sizing:border-box;" +
                "transition:transform .15s ease, box-shadow .15s ease, background .15s ease;" +
                "-webkit-tap-highlight-color:transparent;";
            chip.innerHTML =
                '<span style="font-size:13.5px; font-weight:700; color:var(--md-on-surface,#0F172A);">' + cat.icon + " " + escapeHtml(cat.label) + "</span>" +
                '<span style="font-size:11.5px; opacity:0.7; color:var(--md-on-surface-variant,#64748B); line-height:1.3; margin-top:2px;">' + escapeHtml(cat.desc) + "</span>";
            
            chip.addEventListener("click", function () {
                if (chip.classList.contains("is-selecting")) return;
                chip.classList.add("is-selecting");
                setTimeout(function () {
                    selectCategory(cat.id);
                }, 220);
            });
            wrap.appendChild(chip);
        });
        return wrap;
    }

    function selectCategory(categoryId) {
        var cat = getCategoryById(categoryId);
        if (!cat || session.category) return;

        session.category = cat.id;
        session.messages.push({ role: "model", text: cat.introText });
        saveChatSessionSafe(session);

        if (container_ref) updateCategoryBadge(container_ref);
        renderMessages();
    }

    // Mengirim Pesan Teks (Mendukung Streaming tanpa TTS)
    async function sendMessage(container, inputEl, actionBtn) {
        if (isSendingMessage) return;
        
        var text = inputEl.value.trim();
        if (!text && !pendingImage && !pendingAudio) return;

        isSendingMessage = true;
        actionBtn.disabled = true;

        lockCategoryIfUnset();

        var userMsg = { role: "user", text: text };
        if (pendingImage) userMsg.image = { mimeType: pendingImage.mimeType, base64: pendingImage.base64 };
        if (pendingAudio) userMsg.audio = { mimeType: pendingAudio.mimeType, base64: pendingAudio.base64 };

        session.messages.push(userMsg);
        saveChatSessionSafe(session);
        renderMessages();

        inputEl.value = "";
        autoResize(inputEl);
        clearAttachPreview(container);
        updateActionButton(container);

        var messagesEl = document.getElementById("chataiMessages");
        if (!messagesEl) return;

        var replyBubble = bubble({ role: "model", text: "" });
        messagesEl.appendChild(replyBubble);
        messagesAreaScrollToBottom();

        var textEl = replyBubble.querySelector(".chatai-bubble-text");
        if (textEl) {
            textEl.innerHTML = "<em>Sedang berpikir...</em>";
        }

        var completeReplyText = "";

        try {
            console.log("[AI] Stream request started");
            await callGeminiProxyStream(session.messages, session.category, function (chunk) {
                completeReplyText += chunk;
                if (textEl) {
                    textEl.innerHTML = formatMarkdown(completeReplyText);
                }
                messagesAreaScrollToBottom();
            });
            console.log("[AI] Stream completed");

            session.messages.push({
                role: "model",
                text: completeReplyText
            });
        } catch (err) {
            if (err.name === "AbortError") {
                console.log("[AI] Stream aborted");
                return;
            }
            if (textEl) {
                textEl.innerHTML = '<span class="is-error">' + escapeHtml(err.message) + '</span>';
            }
            session.messages.push({ role: "model", text: err.message, error: true });
        }

        saveChatSessionSafe(session);
        isSendingMessage = false;
        actionBtn.disabled = false;
    }

    function clearAttachPreview(container) {
        pendingImage = null;
        pendingAudio = null;
        var preview = container.querySelector("#chataiAttachPreview");
        if (preview) {
            preview.style.display = "none";
            preview.innerHTML = "";
        }
        updateActionButton(container);
    }

    function showAttachPreview(container, kind) {
        var preview = container.querySelector("#chataiAttachPreview");
        if (!preview) return;
        preview.innerHTML = "";
        preview.style.display = "flex";

        var chip = document.createElement("div");
        chip.className = "chatai-attach-chip";

        if (kind === "image" && pendingImage) {
            var img = document.createElement("img");
            img.src = "data:" + pendingImage.mimeType + ";base64," + pendingImage.base64;
            chip.appendChild(img);
        } else if (kind === "audio" && pendingAudio) {
            var label = document.createElement("span");
            label.textContent = "🎤 Pesan suara (" + pendingAudio.durationSec + "s)";
            chip.appendChild(label);
        }

        var removeBtn = document.createElement("button");
        removeBtn.className = "chatai-attach-remove";
        removeBtn.innerHTML = ICONS.close;
        removeBtn.setAttribute("aria-label", "Hapus lampiran");
        removeBtn.addEventListener("click", function () { clearAttachPreview(container); });
        chip.appendChild(removeBtn);

        preview.appendChild(chip);
    }

    async function getAudioStream() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error("Browser tidak mendukung getUserMedia.");
        }
        try {
            return await navigator.mediaDevices.getUserMedia(MIC_CONSTRAINTS);
        } catch (err) {
            return await navigator.mediaDevices.getUserMedia({ audio: true });
        }
    }

    async function startVoiceNoteRecording(container, micBtn) {
        try {
            var stream = await getAudioStream();
            var mimeType = pickSupportedMimeType(["audio/webm;codecs=opus", "audio/webm", "audio/mp4"]);
            mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType: mimeType } : undefined);
            recordedChunks = [];
            recordStartedAt = Date.now();
            isRecordingCancelled = false;

            var attachBtn = container.querySelector("#chataiAttachBtn");
            if (attachBtn) {
                attachBtn.innerHTML = ICONS.trash;
                attachBtn.title = "Batalkan rekaman";
            }

            mediaRecorder.ondataavailable = function (e) {
                if (e.data && e.data.size > 0) recordedChunks.push(e.data);
            };

            mediaRecorder.onstop = async function () {
                var blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
                try {
                    stream.getTracks().forEach(function (t) { t.stop(); });
                } catch (e) {}

                clearInterval(recordTimerInterval);

                var attachBtn = container.querySelector("#chataiAttachBtn");
                if (attachBtn) {
                    attachBtn.innerHTML = ICONS.plus;
                    attachBtn.title = "Tambah gambar";
                }

                if (isRecordingCancelled) {
                    isRecordingCancelled = false;
                    pendingAudio = null;
                    clearAttachPreview(container);
                    micBtn.classList.remove("is-recording");
                    micBtn.innerHTML = ICONS.mic;
                    updateActionButton(container);
                    return;
                }

                var base64 = await blobToBase64(blob);
                var durationSec = Math.max(1, Math.round((Date.now() - recordStartedAt) / 1000));

                micBtn.classList.remove("is-recording");
                micBtn.innerHTML = ICONS.mic;

                if (blob.size > 0) {
                    pendingAudio = {
                        mimeType: blob.type || "audio/webm",
                        base64: base64,
                        durationSec: durationSec
                    };
                    var inputEl = container.querySelector("#chataiInput");
                    var actionBtn = container.querySelector("#chataiActionBtn");
                    if (inputEl && actionBtn) {
                        sendMessage(container, inputEl, actionBtn);
                    }
                } else {
                    updateActionButton(container);
                }
            };

            mediaRecorder.start();
            micBtn.classList.add("is-recording");
            micBtn.innerHTML = ICONS.stop;
        } catch (err) {
            alert("Tidak bisa mengakses microphone: " + err.message);
        }
    }

    function stopVoiceNoteRecording() {
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            mediaRecorder.stop();
        }
    }

    function cancelVoiceNoteRecording(container, micBtn) {
        isRecordingCancelled = true;
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            mediaRecorder.stop();
        }
    }

    function stopAIPlayback() {
        if (liveAudioPlayer) {
            try {
                liveAudioPlayer.pause();
                liveAudioPlayer.currentTime = 0;
            } catch (e) {}
            liveAudioPlayer.onended = null;
            liveAudioPlayer.onerror = null;
        }
        try {
            window.speechSynthesis.cancel();
            activeUtterance = null;
        } catch (e) {}
    }

    function detectFallbackSpeechLang(text) {
        if (/[\u3040-\u30ff\u30a0-\u30ff\u4e00-\u9fff]/.test(text || "")) return "ja-JP";
        return "id-ID";
    }

    function speakBrowserFallback(text, onDone) {
        try {
            window.speechSynthesis.cancel();
            activeUtterance = new SpeechSynthesisUtterance(text);
            activeUtterance.lang = detectFallbackSpeechLang(text);
            var completed = false;
            var handleDone = function () {
                if (completed) return;
                completed = true;
                activeUtterance = null;
                if (typeof onDone === "function") onDone();
            };
            activeUtterance.onend = handleDone;
            activeUtterance.onerror = handleDone;
            window.speechSynthesis.speak(activeUtterance);
        } catch (e) {
            activeUtterance = null;
            if (typeof onDone === "function") onDone();
        }
    }

    async function fetchAIVoice(text) {
        if (!window.CHAT_AI_CONFIG || !CHAT_AI_CONFIG.proxyUrl) {
            throw new Error("CHAT_AI_CONFIG belum diatur di config.js");
        }
        var appSecret = CHAT_AI_CONFIG.appSharedSecret || "";
        var apiKey = CHAT_AI_CONFIG.apiKey || "";
        var headers = { "Content-Type": "application/json" };
        if (appSecret) {
            headers["X-App-Secret"] = appSecret;
        } else if (apiKey) {
            headers["Authorization"] = "Bearer " + apiKey;
        }

        var res = await fetch(CHAT_AI_CONFIG.proxyUrl, {
            method: "POST",
            headers: headers,
            body: JSON.stringify({ mode: "tts", text: text })
        });
        var data = await res.json().catch(function () { return null; });
        if (!res.ok || !data || !data.audioBase64) {
            throw new Error("Gagal mengambil suara AI.");
        }
        return { audioBase64: data.audioBase64, mimeType: data.mimeType || "audio/wav" };
    }

    function injectLiveStyles() {
        if (document.getElementById("chatai-live-styles")) return;
        var style = document.createElement("style");
        style.id = "chatai-live-styles";
        style.textContent = `
            .chatai-live-overlay {
                position: fixed;
                top: 56px;
                left: 0;
                width: 100vw;
                height: calc(100vh - 56px);
                background: var(--md-background, #F8FAFC);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
                animation: fadeInOffline 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
            }
            html[data-theme="dark"] .chatai-live-overlay {
                background: #0b0e14;
            }
            .chatai-live-content {
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 20px;
                padding: 24px;
                max-width: 360px;
                width: 100%;
            }
            .chatai-live-pulse-container {
                position: relative;
                width: 150px;
                height: 150px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 10px;
            }
            .chatai-live-ai-logo {
                width: 96px;
                height: 96px;
                background: var(--md-primary, #608a2d);
                color: #ffffff;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 8px 24px rgba(96, 138, 45, 0.3);
                z-index: 2;
            }
            .chatai-live-ai-logo svg {
                width: 54px;
                height: 54px;
            }
            .chatai-live-pulse-ring {
                position: absolute;
                width: 100%;
                height: 100%;
                border-radius: 50%;
                background: var(--md-primary, #608a2d);
                opacity: 0.4;
                z-index: 1;
                animation: chatai-pulse-grow 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            }
            .chatai-live-pulse-ring.delay-1 { animation-delay: 0s; }
            .chatai-live-pulse-ring.delay-2 { animation-delay: 0.6s; }
            @keyframes chatai-pulse-grow {
                0% { transform: scale(0.6); opacity: 0.6; }
                100% { transform: scale(1.4); opacity: 0; }
            }
            .chatai-live-content h2 {
                font-size: 19px;
                font-weight: 700;
                color: var(--md-on-surface, #0f172a);
                margin: 0;
            }
            html[data-theme="dark"] .chatai-live-content h2 { color: #ffffff; }
            .chatai-live-subtext {
                font-size: 13px;
                color: var(--md-on-surface-variant, #64748b);
                margin: 0;
                line-height: 1.5;
            }
            html[data-theme="dark"] .chatai-live-subtext { color: #94a3b8; }
            .chatai-live-stop-btn {
                background: #ef4444;
                color: #ffffff;
                border: none;
                padding: 12px 24px;
                border-radius: 24px;
                font-size: 13.5px;
                font-weight: 700;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
                transition: transform 0.15s ease;
            }
            .chatai-live-stop-btn:active { transform: scale(0.96); }
        `;
        document.head.appendChild(style);
    }

    async function enterLiveMode(container, actionBtn) {
        liveTurnId++;
        isLiveMode = true;
        actionBtn.classList.add("is-live");
        injectLiveStyles();

        if (!document.getElementById("chatai-live-overlay")) {
            var liveOverlay = document.createElement("div");
            liveOverlay.id = "chatai-live-overlay";
            liveOverlay.className = "chatai-live-overlay";
            liveOverlay.innerHTML = `
                <div class="chatai-live-content">
                    <div class="chatai-live-pulse-container">
                        <div class="chatai-live-pulse-ring delay-1"></div>
                        <div class="chatai-live-pulse-ring delay-2"></div>
                        <div class="chatai-live-ai-logo">${ICONS.aiSpark}</div>
                    </div>
                    <h2 id="chatai-live-status-text">Partner AI Sedang Menyimak...</h2>
                    <p class="chatai-live-subtext">Obrolan langsung aktif. Silakan bicara secara bebas.</p>
                    <button id="chatai-live-stop-btn" class="chatai-live-stop-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor"/>
                        </svg>
                        Akhiri Obrolan
                    </button>
                </div>
            `;
            container.appendChild(liveOverlay);

            var stopBtn = liveOverlay.querySelector("#chatai-live-stop-btn");
            if (stopBtn) {
                stopBtn.onclick = function() { exitLiveMode(actionBtn); };
            }
        }
        await liveRecordTurn(container, actionBtn, liveTurnId);
    }

    function exitLiveMode(actionBtn) {
        isLiveMode = false;
        liveTurnId++;
        voiceState = "stopping";
        console.log("[VOICE] User stopped");

        actionBtn.classList.remove("is-live", "is-recording");
        clearTimeout(liveSilenceTimer);
        clearTimeout(liveHardStopTimer);
        
        if (activeAbortController) {
            activeAbortController.abort();
            console.log("[AI] Stream aborted");
        }

        clearAudioQueue();
        console.log("[TTS] Queue cleared");
        console.log("[AUDIO] Playback stopped");

        var liveOverlay = document.getElementById("chatai-live-overlay");
        if (liveOverlay) liveOverlay.remove();

        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch (e) {}
        }
        if (liveStream) {
            try { liveStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
            liveStream = null;
        }
        if (liveAudioCtx) {
            try { liveAudioCtx.close(); } catch (e) {}
            liveAudioCtx = null;
        }
        if (container_ref) {
            updateActionButton(container_ref);
            renderMessages(); 
        }
    }

    async function liveRecordTurn(container, actionBtn, turnId) {
        if (!isLiveMode || turnId !== liveTurnId) return;

        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch (e) {}
        }
        if (liveStream) {
            try { liveStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
            liveStream = null;
        }
        
        var statusText = document.getElementById("chatai-live-status-text");
        if (statusText) statusText.innerText = "Partner AI Sedang Menyimak...";
        voiceState = "listening";

        try {
            liveStream = await getAudioStream();
        } catch (err) {
            var friendlyMsg = "Microphone tidak dapat digunakan. Pastikan izin microphone diberikan.";
            alert(friendlyMsg);
            exitLiveMode(actionBtn);
            return;
        }

        if (!isLiveMode || turnId !== liveTurnId) {
            if (liveStream) {
                liveStream.getTracks().forEach(function (t) { t.stop(); });
                liveStream = null;
            }
            return;
        }

        var mimeType = pickSupportedMimeType(["audio/webm;codecs=opus", "audio/webm", "audio/mp4"]);
        mediaRecorder = new MediaRecorder(liveStream, mimeType ? { mimeType: mimeType } : undefined);
        recordedChunks = [];
        recordStartedAt = Date.now();

        liveAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var source = liveAudioCtx.createMediaStreamSource(liveStream);
        liveAnalyser = liveAudioCtx.createAnalyser();
        liveAnalyser.fftSize = 512;
        source.connect(liveAnalyser);
        
        if (liveAudioCtx.state === "suspended") {
            try { liveAudioCtx.resume(); } catch (e) {}
        }

        var dataArray = new Uint8Array(liveAnalyser.frequencyBinCount);
        var hasSpokenYet = false;

        function checkSilence() {
            if (!isLiveMode || turnId !== liveTurnId || !mediaRecorder || mediaRecorder.state === "inactive") return;
            liveAnalyser.getByteTimeDomainData(dataArray);
            var maxDeviation = 0;
            for (var i = 0; i < dataArray.length; i++) {
                maxDeviation = Math.max(maxDeviation, Math.abs(dataArray[i] - 128));
            }
            var isSpeaking = maxDeviation > 8;

            if (isSpeaking) {
                hasSpokenYet = true;
                clearTimeout(liveSilenceTimer);
                liveSilenceTimer = setTimeout(function () { stopLiveTurn(); }, 1400);
            } else if (hasSpokenYet && !liveSilenceTimer) {
                liveSilenceTimer = setTimeout(function () { stopLiveTurn(); }, 1400);
            }

            if (mediaRecorder && mediaRecorder.state !== "inactive") {
                requestAnimationFrame(checkSilence);
            }
        }

        mediaRecorder.ondataavailable = function (e) {
            if (e.data && e.data.size > 0) recordedChunks.push(e.data);
        };

        mediaRecorder.onstop = async function () {
            clearTimeout(liveSilenceTimer);
            clearTimeout(liveHardStopTimer);
            liveSilenceTimer = null;
            
            if (liveStream) {
                try { liveStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
                liveStream = null;
            }
            if (liveAudioCtx) {
                try { liveAudioCtx.close(); } catch (e) {}
                liveAudioCtx = null;
            }

            actionBtn.classList.remove("is-recording");
            
            var statusText = document.getElementById("chatai-live-status-text");
            if (statusText) statusText.innerText = "Memproses Jawaban...";
            voiceState = "processing";

            if (recordedChunks.length === 0 || !isLiveMode || turnId !== liveTurnId) return;

            var blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
            var base64 = await blobToBase64(blob);

            lockCategoryIfUnset();

            var userMsg = { role: "user", text: "", audio: { mimeType: blob.type || "audio/webm", base64: base64 } };
            session.messages.push(userMsg);
            saveChatSessionSafe(session);

            let completeReplyText = "";
            sentenceBuffer = ""; 
            isStreamFinished = false;
            clearAudioQueue(); 

            try {
                if (statusText) statusText.innerText = "Memproses Jawaban...";
                console.log("[AI] Groq request started");

                await callGeminiProxyStream(session.messages, session.category, function (textChunk) {
                    if (!isLiveMode || turnId !== liveTurnId) return;
                    completeReplyText += textChunk;

                    appendToSentenceBuffer(textChunk, function (completeSentence) {
                        if (isLiveMode && turnId === turnId) {
                            addToAudioQueue(completeSentence, container, actionBtn, turnId);
                        }
                    });
                });

                if (!isLiveMode || turnId !== liveTurnId) return;

                flushRemainingSentence(function (lastSentence) {
                    if (isLiveMode && turnId === turnId) {
                        addToAudioQueue(lastSentence, container, actionBtn, turnId);
                    }
                });

                isStreamFinished = true;
                console.log("[AI] Groq completed");

                session.messages.push({ role: "model", text: completeReplyText });
                saveChatSessionSafe(session);

                triggerPlayback();

            } catch (err) {
                if (err.name === "AbortError") {
                    console.log("[AI] Stream aborted");
                    return;
                }
                console.error("[STREAM ERROR]", err);
                if (!isLiveMode || turnId !== liveTurnId) return;

                session.messages.push({ role: "model", text: "Terjadi kesalahan koneksi streaming.", error: true });
                saveChatSessionSafe(session);

                if (isLiveMode && turnId === liveTurnId) {
                    liveRecordTurn(container, actionBtn, turnId);
                }
            }
        };

        mediaRecorder.start(); 
        actionBtn.classList.add("is-recording");
        requestAnimationFrame(checkSilence);

        liveHardStopTimer = setTimeout(function () { stopLiveTurn(); }, 15000);
    }

    function stopLiveTurn() {
        clearTimeout(liveSilenceTimer);
        clearTimeout(liveHardStopTimer);
        liveSilenceTimer = null;
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch (e) {}
        }
    }

    function updateActionButton(container) {
        if (!container) return;
        var inputEl = container.querySelector("#chataiInput");
        var actionBtn = container.querySelector("#chataiActionBtn");
        var micBtn = container.querySelector("#chataiMicBtn");
        if (!inputEl || !actionBtn) return;

        var hasContent = inputEl.value.trim().length > 0 || pendingImage || pendingAudio;
        var hasText = inputEl.value.trim().length > 0;

        if (micBtn) micBtn.style.display = hasText ? "none" : "";

        if (isLiveMode) {
            actionBtn.innerHTML = ICONS.stop;
            actionBtn.title = "Akhiri obrolan langsung";
            return;
        }

        if (hasContent) {
            actionBtn.innerHTML = ICONS.send;
            actionBtn.title = "Kirim";
            actionBtn.classList.remove("chatai-round-btn--live");
        } else {
            actionBtn.innerHTML = ICONS.live;
            actionBtn.title = "Mulai obrolan langsung";
            actionBtn.classList.add("chatai-round-btn--live");
        }
    }

    function autoResize(inputEl) {
        inputEl.style.height = "auto";
        inputEl.style.height = Math.min(inputEl.scrollHeight, 100) + "px";
    }

    function renderHistoryList(container) {
        var listEl = container.querySelector("#chataiHistoryList");
        if (!listEl) return;
        
        var sessions = getChatSessionList();
        listEl.innerHTML = "";

        if (sessions.length === 0) {
            var empty = document.createElement("p");
            empty.className = "chatai-overlay-note";
            empty.textContent = "Belum ada riwayat obrolan.";
            listEl.appendChild(empty);
            return;
        }

        sessions.forEach(function (entry) {
            var item = document.createElement("div");
            item.className = "chatai-history-item" + (entry.id === session.id ? " is-active" : "");

            var titleEl = document.createElement("span");
            titleEl.className = "chatai-history-item-title";
            titleEl.textContent = entry.title || "Obrolan";
            item.appendChild(titleEl);

            var delBtn = document.createElement("button");
            delBtn.className = "chatai-icon-btn";
            delBtn.innerHTML = ICONS.trash;
            delBtn.setAttribute("aria-label", "Hapus obrolan ini");
            delBtn.addEventListener("click", function (e) {
                e.stopPropagation();
                if (!confirm("Hapus obrolan ini?")) return;
                deleteChatSession(entry.id);
                if (entry.id === session.id) {
                    session = createChatSession();
                    renderMessages();
                }
                renderHistoryList(container);
            });
            item.appendChild(delBtn);

            item.addEventListener("click", function () {
                setActiveChatSessionId(entry.id);
                session = getChatSession(entry.id) || createChatSession();
                updateCategoryBadge(container);
                renderMessages();
                var overlay = container.querySelector("#chataiHistoryOverlay");
                if (overlay) overlay.style.display = "none";
            });

            listEl.appendChild(item);
        });
    }

    function wireEvents(container) {
        var inputEl = container.querySelector("#chataiInput");
        var actionBtn = container.querySelector("#chataiActionBtn");
        var micBtn = container.querySelector("#chataiMicBtn");
        var attachBtn = container.querySelector("#chataiAttachBtn");
        var imageInput = container.querySelector("#chataiImageInput");
        var newBtn = container.querySelector("#chataiNewBtn");
        var historyBtn = container.querySelector("#chataiHistoryBtn");
        var closeHistoryBtn = container.querySelector("#chataiCloseHistoryBtn");
        var historyOverlay = container.querySelector("#chataiHistoryOverlay");
        var backBtn = container.querySelector("#chataiBackBtn");

        backBtn.addEventListener("click", goBackToOrigin);

        inputEl.addEventListener("input", function () {
            autoResize(inputEl);
            updateActionButton(container);
        });

        inputEl.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                setTimeout(function () { autoResize(inputEl); }, 0);
            }
        });

        attachBtn.addEventListener("click", function () { 
            if (micBtn.classList.contains("is-recording")) {
                cancelVoiceNoteRecording(container, micBtn);
            } else {
                imageInput.click(); 
            }
        });

        imageInput.addEventListener("change", async function () {
            var file = imageInput.files && imageInput.files[0];
            if (!file) return;
            var base64 = await blobToBase64(file);
            pendingImage = { mimeType: file.type || "image/jpeg", base64: base64 };
            showAttachPreview(container, "image");
            updateActionButton(container);
            imageInput.value = "";
        });

        micBtn.addEventListener("click", function () {
            if (isLiveMode) return;
            if (micBtn.classList.contains("is-recording")) {
                stopVoiceNoteRecording();
            } else {
                startVoiceNoteRecording(container, micBtn).then(function () {
                    updateActionButton(container);
                });
            }
        });

        actionBtn.addEventListener("click", function () {
            if (isLiveMode) {
                exitLiveMode(actionBtn);
                updateActionButton(container);
                return;
            }

            if (!liveAudioPlayer) liveAudioPlayer = new Audio();
            try {
                liveAudioPlayer.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
                liveAudioPlayer.play().catch(function(e) { console.log("Audio unlock:", e); });
            } catch (e) {}

            var hasContent = inputEl.value.trim().length > 0 || pendingImage || pendingAudio;
            if (hasContent) {
                sendMessage(container, inputEl, actionBtn);
            } else {
                enterLiveMode(container, actionBtn);
            }
        });

        newBtn.addEventListener("click", function () {
            window.speechSynthesis.cancel();
            if (isLiveMode) exitLiveMode(actionBtn);

            if (mediaRecorder && mediaRecorder.state !== "inactive") {
                try { mediaRecorder.stop(); } catch (e) {}
            }
            micBtn.classList.remove("is-recording");
            micBtn.innerHTML = ICONS.mic;

            if (historyOverlay) historyOverlay.style.display = "none";

            startNewSession();
            inputEl.value = "";
            autoResize(inputEl);
            clearAttachPreview(container);
            updateCategoryBadge(container);
            renderMessages();
            updateActionButton(container);
        });

        historyBtn.addEventListener("click", function () {
            renderHistoryList(container);
            if (historyOverlay) historyOverlay.style.display = "flex";
        });

        closeHistoryBtn.addEventListener("click", function () {
            if (historyOverlay) historyOverlay.style.display = "none";
        });

        historyOverlay.addEventListener("click", function (e) {
            if (e.target === historyOverlay) historyOverlay.style.display = "none";
        });

        updateActionButton(container);
    }

    var MIC_CONSTRAINTS = {
        audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
        }
    };

    window.addEventListener("pagehide", stopAllAudioAndMic);
    window.addEventListener("unload", stopAllAudioAndMic);

    document.addEventListener("DOMContentLoaded", function () {
        var root = document.getElementById("chatai-root");
        if (root) render(root);
    });
})();