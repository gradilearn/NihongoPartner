/**
 * js/views/obrolan-view.js
 * View "Obrolan" - Fitur Chat Global Realtime menggunakan Supabase.
 * Perbaikan: Mengatasi penumpukan Safe Area agar tata letak pas di atas Bottom Nav.
 * Optimasi: SWR Caching & Payload Minimal untuk load instan 0ms.
 */
(function () {
    "use strict";

    // Konfigurasi Kredensial Supabase
    var supabaseUrl = window.SUPABASE_URL || "https://yidmhsyvjtgqdqlargue.supabase.co";
    var supabaseKey = window.SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpZG1oc3l2anRncWRxbGFyZ3VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYyOTY2MjMsImV4cCI6MjEwMTg3MjYyM30.VpxoP6B8UaCEQStUEVPgZ1nefhSjH-hBDHR1G4pBXBc";

    // Inisialisasi Supabase Client
    var supabaseClient = null;
    if (window.supabase) {
        supabaseClient = window.supabaseClient || window.supabase.createClient(supabaseUrl, supabaseKey, {
            auth: {
                persistSession: false,
                detectSessionInUrl: false
            }
        });
    }

    var chatChannel = null;
    var localMessages = []; // Menyimpan state pesan lokal

    // Injeksi CSS Khusus untuk Tampilan Obrolan & Gaya Kartu Offline Mandiri
    var style = document.createElement("style");
    style.textContent = 
        ".chat-global-wrap { position:relative; display:flex; flex-direction:column; height:calc(100dvh - 66px); min-height:0; max-width:600px; width:100%; margin:0 auto; box-sizing:border-box; overflow:hidden; font-family:-apple-system,BlinkMacSystemFont,sans-serif; }\n" +
        ".chat-global-header{position:absolute;top:22px;right:18px;z-index:20}.chat-clear-btn{width:32px;height:32px;display:flex;align-items:center;justify-content:center;padding:0;border:1px solid rgba(255,255,255,.3);border-radius:50%;background:linear-gradient(145deg,#b91c1c,#ef4444,#991b1b);color:#fff;box-shadow:0 3px 10px rgba(127,29,29,.4),inset 0 1px 1px rgba(255,255,255,.35);cursor:pointer;}\n" + 
        ".chat-global-status { display:flex; align-items:center; justify-content:center; }\n" +
        ".chat-status-dot { width:8px; height:8px; background:#10b981; border-radius:50%; display:inline-block; animation:chat-pulse 1.8s infinite; }\n" +
        ".chat-status-dot.is-offline { background:#ef4444 !important; animation:none; }\n" + 
        ".chat-clear-btn-icon { background:none; border:none; cursor:pointer; padding:6px; border-radius:50%; display:flex; align-items:center; justify-content:center; transition:background 0.15s; }\n" +
        ".chat-clear-btn-icon:hover { background:var(--md-surface-variant,#F1F5F9); }\n" +
        ".chat-global-messages { flex:1; min-height:0; overflow-y:auto; -webkit-overflow-scrolling:touch; padding:54px 16px 12px; display:flex; flex-direction:column; gap:14px; background:var(--md-background,#f8fafc); box-sizing:border-box; }\n" +
        ".chat-bubble-wrap { display:flex; gap:10px; max-width:82%; }\n" +
        ".chat-bubble-wrap.is-me { align-self:flex-end; flex-direction:row-reverse; }\n" +
        ".chat-bubble-wrap.is-other { align-self:flex-start; }\n" +
        ".chat-avatar { width:34px; height:34px; border-radius:50%; overflow:hidden; background:#cbd5e1; display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 2px 4px rgba(0,0,0,0.05); }\n" +
        ".chat-bubble-content { display:flex; flex-direction:column; max-width:100%; }\n" +
        ".chat-sender { font-size:11px; color:var(--md-on-surface-variant,#64748B); margin-bottom:3px; font-weight:600; margin-left:4px; }\n" +
        ".chat-bubble { background:var(--md-surface,#fff); color:var(--md-on-surface,#0F172A); padding:9px 13px; border-radius:14px; font-size:13.5px; line-height:1.45; word-break:break-word; border:1px solid var(--md-outline,#E2E8F0); box-shadow:0 1px 2px rgba(0,0,0,0.02); display:flex; flex-direction:column; cursor:pointer; -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; transition:transform 0.1s; }\n" +
        ".chat-bubble:active { transform:scale(0.98); opacity:0.9; }\n" +
        ".chat-bubble-wrap.is-me .chat-bubble { background:var(--md-primary,#6366F1); color:#ffffff; border:none; box-shadow:0 2px 4px rgba(99,102,241,0.15); }\n" +
        ".chat-time { font-size:9px; color:var(--md-on-surface-variant,#94A3B8); align-self:flex-end; margin-top:4px; font-weight:500; }\n" +
        ".chat-bubble-wrap.is-me .chat-time { color:rgba(255,255,255,0.75); }\n" +
        ".chat-input-bar { position:relative; left:auto; right:auto; bottom:auto; width:calc(100% - 24px); max-width:576px; margin:0px auto 42px; z-index:2; flex-shrink:0; display:flex; flex-direction:row; gap:8px; padding:8px 12px; border-radius:30px; background:var(--md-surface,#fff); align-items:center; border:1px solid var(--md-outline,#E2E8F0); box-shadow:0 4px 16px rgba(0,0,0,.15); box-sizing:border-box; pointer-events:auto; }\n" +
        ".chat-input-bar input { min-width:0; flex:1; border:none; border-radius:20px; padding:10px 16px; font-size:14px; outline:none; background:var(--md-surface-variant,#F1F5F9); color:var(--md-on-surface,#0F172A); transition:background 0.15s; }\n" +
        ".chat-input-bar input:focus { background:var(--md-surface-variant,#E2E8F0); }\n" +
        ".chat-send-btn { background:var(--md-primary,#6366F1); color:#fff; border:none; border-radius:50%; width:38px; height:38px; display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; box-shadow:0 2px 6px rgba(99,102,241,0.2); transition:transform 0.1s; }\n" +
        ".chat-send-btn:active { transform:scale(0.95); }\n" +
        "\n/* CSS UNTUK ACTION SHEET LONG PRESS */\n" +
        ".chat-action-sheet { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 10000; display: none; flex-direction: column; justify-content: flex-end; }\n" +
        ".chat-action-sheet-backdrop { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.4); }\n" +
        ".chat-action-sheet-content { position: relative; background: var(--md-surface, #fff); border-top-left-radius: 16px; border-top-right-radius: 16px; padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px)) 16px; box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.1); display: flex; flex-direction: column; gap: 10px; max-width: 600px; margin: 0 auto; width: 100%; box-sizing: border-box; }\n" +
        ".chat-action-sheet-title { font-size: 12px; font-weight: 700; color: var(--md-on-surface-variant, #64748B); text-transform: uppercase; letter-spacing: 0.5px; text-align: center; margin-bottom: 6px; }\n" +
        ".action-sheet-btn { width: 100%; padding: 14px; border: none; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; transition: background 0.15s; }\n" +
        ".action-sheet-btn.delete { background: #fee2e2; color: #ef4444; }\n" +
        ".action-sheet-btn.delete:active { background: #fca5a5; }\n" +
        ".action-sheet-btn.cancel { background: var(--md-surface-variant, #F1F5F9); color: var(--md-on-surface, #0F172A); }\n" +
        ".action-sheet-btn.cancel:active { background: var(--md-outline, #E2E8F0); }\n" +
        "@keyframes chat-pulse { 0% { transform: scale(0.95); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.95); opacity: 0.5; } }\n" +
        "\n/* CSS FALLBACK GAYA CBT UNTUK MODE OFFLINE */\n" +
        ".dash-container { padding: 14px 20px; margin: 15px auto; max-width: 480px; box-sizing: border-box; }\n" +
        ".stat-card { padding: 24px 16px; border-radius: 10px; text-align: center; background-color: var(--md-surface, #fff); border: 1px solid var(--md-outline, rgba(0,0,0,0.08)); box-shadow: var(--md-shadow-1, 0 1px 2px rgba(0,0,0,.05)); }\n" +
        "html[data-theme='dark'] .stat-card { background-color: #11141e !important; border: 1px solid rgba(255, 255, 255, 0.04) !important; }\n" +
        ".btn-start { background: #3b82f6 !important; color: #ffffff !important; border-radius: 12px; padding: 12px; font-size: 15px; font-weight: 700; border: none; width: 100%; cursor: pointer; transition: background-color 0.22s ease; }\n" +
        ".btn-start:hover { background: #2563eb !important; }";
    document.head.appendChild(style);

    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str || "";
        return div.innerHTML;
    }

    function formatTime(timestampOrIso) {
        var d = new Date(timestampOrIso);
        var hrs = d.getHours().toString().padStart(2, '0');
        var mins = d.getMinutes().toString().padStart(2, '0');
        return hrs + ":" + mins;
    }

    function getAvatarColor(username) {
        var hash = 0;
        for (var i = 0; i < username.length; i++) {
            hash = username.charCodeAt(i) + ((hash << 5) - hash);
        }
        var colors = ["#EF4444", "#F97316", "#F59E0B", "#10B981", "#06B6D4", "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899"];
        return colors[Math.abs(hash) % colors.length];
    }

    function saveMessagesToCache(msgs) {
        try {
            localStorage.setItem("ssw_chat_cache", JSON.stringify(msgs));
        } catch (e) {
            console.warn("[CHAT CACHE] Penyimpanan lokal penuh, mencoba memotong riwayat cache chat...", e);
            try {
                if (msgs && msgs.length > 15) {
                    var reducedMsgs = msgs.slice(-15);
                    localStorage.setItem("ssw_chat_cache", JSON.stringify(reducedMsgs));
                } else if (msgs && msgs.length > 3) {
                    var minimalMsgs = msgs.slice(-3);
                    localStorage.setItem("ssw_chat_cache", JSON.stringify(minimalMsgs));
                } else {
                    localStorage.removeItem("ssw_chat_cache");
                }
            } catch (innerError) {
                console.warn("[CHAT CACHE] Penyimpanan lokal browser Anda penuh.", innerError);
            }
        }
    }

    function loadMessagesFromCache() {
        try {
            var data = localStorage.getItem("ssw_chat_cache");
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }

    async function loadInitialMessages() {
        if (!supabaseClient) return null;
        try {
            var res = await supabaseClient
                .from("messages")
                .select("id, sender, avatar, text, created_at")
                .order("created_at", { ascending: false })
                .limit(40);

            if (res.error) throw res.error;
            return res.data ? res.data.reverse() : [];
        } catch (e) {
            console.warn("Gagal mengambil pesan dari server:", e);
            throw e;
        }
    }

    async function sendGlobalMessage(text) {
        if (!supabaseClient) return null;
        var myName = localStorage.getItem("userNickname") || "Aibō";
        var myPic = localStorage.getItem("userProfilePic") || "";

        try {
            var res = await supabaseClient
                .from("messages")
                .insert([{ sender: myName, avatar: myPic, text: text }])
                .select("id, sender, avatar, text, created_at");

            if (res.error) throw res.error;
            return res.data ? res.data[0] : null;
        } catch (e) {
            alert("Gagal mengirim pesan: " + e.message);
            return null;
        }
    }

    // Fungsi bantu untuk merender status offline dengan gaya yang persis sama seperti CBT Dashboard
    function renderOfflineState(container) {
        container.innerHTML = `
            <div class="dash-container">
                <div class="stat-card" style="padding: 24px 16px; border-color: var(--md-outline, #E2E8F0); margin-top: 40px !important;">
                    <div style="font-size: 36px; margin-bottom: 8px;">⚠️</div>
                    <h3 style="font-size: 15px !important; color: var(--md-on-surface, #0f172a); font-weight: 700; margin-bottom: 6px !important;">Obrolan Tidak Dapat Dimuat</h3>
                    <p style="font-size: 13px !important; color: var(--md-on-surface-variant, #64748b); font-weight: normal; line-height: 1.5; margin-bottom: 16px !important;">
                        Perangkat Anda sedang offline atau koneksi internet tidak stabil. Data obrolan realtime tidak dapat diakses saat ini.
                    </p>
                    <button id="btn-offline-retry" class="btn-start" style="max-width: 180px; margin: 0 auto; padding: 10px; font-size: 13px; display: flex; align-items: center; justify-content: center;">Coba Lagi</button>
                </div>
            </div>
        `;

        var btnRetry = container.querySelector("#btn-offline-retry");
        btnRetry.onclick = async function () {
            btnRetry.disabled = true;
            btnRetry.innerHTML = '<span class="offline-spinner"></span> Menghubungkan...';

            if (!document.getElementById("offline-spinner-style")) {
                var spinStyle = document.createElement("style");
                spinStyle.id = "offline-spinner-style";
                spinStyle.innerHTML = `
                    .offline-spinner {
                        display: inline-block;
                        width: 14px;
                        height: 14px;
                        border: 2.2px solid rgba(255, 255, 255, 0.3);
                        border-radius: 50%;
                        border-top-color: #ffffff;
                        animation: offline-spin-keyframes 0.8s linear infinite;
                        margin-right: 8px;
                    }
                    @keyframes offline-spin-keyframes {
                        to { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(spinStyle);
            }

            await new Promise(function (resolve) { setTimeout(resolve, 1000); });

            // 1. Cek status koneksi fisik dari browser
            if (!navigator.onLine) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
                return;
            }

            // 2. Jika browser mendeteksi ada koneksi, coba hubungkan kembali
            try {
                var testMsgs = await loadInitialMessages();
                if (testMsgs) {
                    render(container);
                } else {
                    throw new Error("Pesan kosong");
                }
            } catch (e) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
            }
        };
    }

    function render(container) {
        if (chatChannel) {
            supabaseClient.removeChannel(chatChannel);
            chatChannel = null;
        }

        // --- PENANGANAN UTAMA JIKA PERANGKAT OFFLINE SEJAK AWAL ---
        var isOffline = !navigator.onLine;
        if (isOffline) {
            renderOfflineState(container);
            return;
        }

        var myName = localStorage.getItem("userNickname") || "Aibō";

        container.innerHTML =
            '<div class="chat-global-wrap">' +
                '<div class="chat-global-header">' +
                    '<button id="btnClearLocalChat" class="chat-clear-btn" title="Hapus percakapan">' +
                        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<path d="M3 6h18"/>' +
                            '<path d="M8 6V4h8v2"/>' +
                            '<path d="M19 6l-1 14H6L5 6"/>' +
                            '<path d="M10 11v5"/>' +
                            '<path d="M14 11v5"/>' +
                        '</svg>' +
                    '</button>' +
                '</div>' +

                '<div id="chatMessagesArea" class="chat-global-messages">' +
                    '<div style="margin:auto; font-size:12px; color:var(--md-on-surface-variant, #64748B); text-align:center;">' +
                        'Menghubungkan ke ruang obrolan...' +
                    '</div>' +
                '</div>' +

                '<div class="chat-input-bar">' +
                    '<input type="text" id="chatInputMessage" placeholder="Ketik pesan..." autocomplete="off">' +
                    '<button type="button" id="chatSendBtn" class="chat-send-btn" aria-label="Kirim">' +
                        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' +
                    '</button>' +
                '</div>' +

                '<div id="chatActionSheet" class="chat-action-sheet">' +
                    '<div class="chat-action-sheet-backdrop"></div>' +
                    '<div class="chat-action-sheet-content">' +
                        '<div class="chat-action-sheet-title">Aksi Pesan</div>' +
                        '<button type="button" id="btnActionDelete" class="action-sheet-btn delete">' +
                            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' +
                            'Hapus untuk Semua Orang' +
                        '</button>' +
                        '<button type="button" id="btnActionCancel" class="action-sheet-btn cancel">Batal</button>' +
                    '</div>' +
                '</div>' +
            '</div>';

        var messagesArea = container.querySelector("#chatMessagesArea");
        var inputMsg = container.querySelector("#chatInputMessage");
        var sendBtn = container.querySelector("#chatSendBtn");
        var clearLocalBtn = container.querySelector("#btnClearLocalChat");
        
        var actionSheet = container.querySelector("#chatActionSheet");
        var backdrop = container.querySelector(".chat-action-sheet-backdrop");
        var btnActionDelete = container.querySelector("#btnActionDelete");
        var btnActionCancel = container.querySelector("#btnActionCancel");

        var activeMsgId = null;
        var pressTimer = null;
        
        function buildBubbleHtml(msg) {
            var isMe = (msg.sender === myName);
            var wrapClass = isMe ? "chat-bubble-wrap is-me" : "chat-bubble-wrap is-other";
            
            var avatarMarkup = "";
            if (msg.avatar) {
                avatarMarkup = '<img src="' + msg.avatar + '" style="width:100%; height:100%; object-fit:cover;">';
            } else {
                var firstLetter = (msg.sender || "U").charAt(0).toUpperCase();
                var bgColor = getAvatarColor(msg.sender || "U");
                avatarMarkup = '<div style="width:100%; height:100%; background:' + bgColor + '; color:#fff; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700;">' + firstLetter + '</div>';
            }

            return '<div class="' + wrapClass + '">' +
                '<div class="chat-avatar">' + avatarMarkup + '</div>' +
                '<div class="chat-bubble-content">' +
                    (isMe ? '' : '<span class="chat-sender">' + escapeHtml(msg.sender) + '</span>') +
                    '<div class="chat-bubble" data-id="' + msg.id + '">' +
                        '<div style="white-space:pre-wrap;">' + escapeHtml(msg.text) + '</div>' +
                        '<span class="chat-time">' + formatTime(msg.created_at) + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }

        function renderMessagesUI(forceScroll) {
            var localClearedAt = localStorage.getItem("chat_cleared_at");
            var filteredList = localMessages;

            if (localClearedAt) {
                var clearTimestamp = new Date(localClearedAt).getTime();
                filteredList = localMessages.filter(function (msg) {
                    return new Date(msg.created_at).getTime() > clearTimestamp;
                });
            }

            if (filteredList.length === 0) {
                messagesArea.innerHTML = 
                    '<div style="margin:auto; font-size:12px; color:var(--md-on-surface-variant, #64748B); text-align:center; max-width:240px; line-height:1.4;">' +
                        'Belum ada percakapan baru. 💬' +
                    '</div>';
                return;
            }

            var html = "";
            filteredList.forEach(function (msg) {
                html += buildBubbleHtml(msg);
            });
            messagesArea.innerHTML = html;

            var isNearBottom = messagesArea.scrollHeight - messagesArea.scrollTop - messagesArea.clientHeight < 180;
            if (forceScroll || isNearBottom) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }
        }

        function openActionSheet(msgId) {
            activeMsgId = msgId;
            actionSheet.style.display = "flex";
            if (navigator.vibrate) {
                navigator.vibrate(40);
            }
        }

        function closeActionSheet() {
            actionSheet.style.display = "none";
            activeMsgId = null;
        }

        function startPress(e) {
            var bubble = e.target.closest(".chat-bubble");
            if (!bubble) return;

            var wrap = bubble.closest(".chat-bubble-wrap");
            if (!wrap || !wrap.classList.contains("is-me")) return;

            var msgId = bubble.getAttribute("data-id");
            if (!msgId) return;

            if (pressTimer) clearTimeout(pressTimer);
            pressTimer = setTimeout(function () {
                openActionSheet(msgId);
            }, 600);
        }

        function cancelPress() {
            if (pressTimer) {
                clearTimeout(pressTimer);
                pressTimer = null;
            }
        }

        messagesArea.addEventListener("mousedown", startPress);
        messagesArea.addEventListener("touchstart", startPress, { passive: true });
        
        messagesArea.addEventListener("mouseup", cancelPress);
        messagesArea.addEventListener("touchend", cancelPress);
        messagesArea.addEventListener("touchmove", cancelPress);
        messagesArea.addEventListener("mouseleave", cancelPress);

        btnActionCancel.addEventListener("click", closeActionSheet);
        backdrop.addEventListener("click", closeActionSheet);

        btnActionDelete.addEventListener("click", async function () {
            if (!activeMsgId) return;
            var targetId = activeMsgId;
            closeActionSheet();

            var confirmDelete = confirm("Hapus pesan ini secara permanen untuk semua orang?");
            if (!confirmDelete) return;

            try {
                var res = await supabaseClient
                    .from("messages")
                    .delete()
                    .eq("id", targetId);

                if (res.error) throw res.error;
            } catch (err) {
                alert("Gagal menghapus pesan: " + err.message);
            }
        });

        // ====================================================================
        // PENANGANAN JARINGAN & BACKUP RETRY (SWR ENHANCED)
        // ====================================================================
        function initRealtimeConnection() {
            var statusDot = container.querySelector(".chat-status-dot");
            if (statusDot) {
                statusDot.classList.remove("is-offline");
                statusDot.parentNode.setAttribute("title", "Menghubungkan...");
            }

            loadInitialMessages().then(function (freshMsgs) {
                if (freshMsgs && freshMsgs.length > 0) {
                    localMessages = freshMsgs;
                    saveMessagesToCache(freshMsgs);
                }
                renderMessagesUI(true);

                if (!supabaseClient || !document.body.contains(container)) return;

                if (chatChannel) {
                    supabaseClient.removeChannel(chatChannel);
                    chatChannel = null;
                }

                var channel = supabaseClient
                    .channel("global-chat-" + Date.now())
                    .on(
                        "postgres_changes",
                        { event: "*", schema: "public", table: "messages" },
                        function (payload) {
                            if (payload.eventType === "INSERT") {
                                var newMessage = payload.new;
                                
                                var isDuplicate = localMessages.some(function (m) {
                                    return m.id === newMessage.id;
                                });

                                if (!isDuplicate) {
                                    localMessages.push(newMessage);

                                    if (localMessages.length > 50) {
                                        localMessages.shift();
                                    }
                                    
                                    saveMessagesToCache(localMessages);
                                    renderMessagesUI(false);
                                }

                            } else if (payload.eventType === "DELETE") {
                                var deletedId = payload.old.id;

                                localMessages = localMessages.filter(function (m) {
                                    return m.id !== deletedId;
                                });
                                
                                saveMessagesToCache(localMessages);
                                renderMessagesUI(false);
                            }
                        }
                    );

                chatChannel = channel;

                channel.subscribe(function (status) {
                    console.log("[CHAT REALTIME]", status);
                    if (status === "SUBSCRIBED") {
                        if (statusDot) {
                            statusDot.classList.remove("is-offline");
                            statusDot.parentNode.setAttribute("title", "Terhubung Realtime");
                        }
                    } else if (status === "CLOSED" || status === "CHANNEL_ERROR") {
                        if (statusDot) {
                            statusDot.classList.add("is-offline");
                            statusDot.parentNode.setAttribute("title", "Koneksi Realtime Terputus");
                        }
                    }
                });
            }).catch(function (err) {
                console.warn("Gagal menyegarkan pesan:", err);
                if (statusDot) {
                    statusDot.classList.add("is-offline");
                }

                // KASUS A: Cache benar-benar kosong, alihkan senyap ke halaman offline
                if (localMessages.length === 0) {
                    renderOfflineState(container);
                } 
                // KASUS B: Riwayat cache masih ada, bubuhkan spanduk error kecil di bawah
                else {
                    var errorBanner = document.createElement("div");
                    errorBanner.id = "chatConnectionErrorBanner";
                    errorBanner.style.cssText = "font-size:11px; color:#ef4444; text-align:center; padding:8px; background:rgba(239,68,68,0.08); border-radius:8px; margin: 10px 0; display:flex; flex-direction:column; gap:4px; align-items:center;";
                    errorBanner.innerHTML = 
                        '<span>Gagal sinkronisasi data server terbaru.</span>' +
                        '<button type="button" id="btnRetryBanner" style="background:none; border:none; color:var(--md-primary,#6366F1); font-weight:700; cursor:pointer; text-decoration:underline; font-size:11px; padding:0;">Hubungkan Kembali</button>';
                    
                    var existingBanner = messagesArea.querySelector("#chatConnectionErrorBanner");
                    if (existingBanner) existingBanner.remove();

                    messagesArea.appendChild(errorBanner);

                    var btnRetryBanner = errorBanner.querySelector("#btnRetryBanner");
                    if (btnRetryBanner) {
                        btnRetryBanner.addEventListener("click", function () {
                            errorBanner.innerHTML = '<span style="color:var(--md-on-surface-variant, #64748B);">Menghubungkan...</span>';
                            initRealtimeConnection();
                        });
                    }
                }
            });
        }

        // ====================================================================
        // INISIALISASI UTAMA (SWR + KONEKSI)
        // ====================================================================
        localMessages = loadMessagesFromCache();
        renderMessagesUI(true);

        initRealtimeConnection();

        clearLocalBtn.addEventListener("click", function () {
            var confirmClear = confirm("Apakah Anda ingin menyembunyikan semua riwayat chat saat ini dari HP Anda?");
            if (confirmClear) {
                try {
                    localStorage.setItem("chat_cleared_at", new Date().toISOString());
                } catch (e) {
                    console.warn("[CHAT] Gagal menyimpan tanda pembersihan chat karena penyimpanan penuh:", e);
                }
                renderMessagesUI(true);
            }
        });

        var checkDOMInterval = setInterval(function () {
            if (!document.body.contains(container)) {
                var floatingInput = document.querySelector(".chat-input-bar");
                if (floatingInput) floatingInput.remove();

                if (chatChannel) {
                    supabaseClient.removeChannel(chatChannel);
                    chatChannel = null;
                }

                clearInterval(checkDOMInterval);
            }
        }, 3000);

        async function handleSend() {
            var text = inputMsg.value.trim();
            if (!text) return;

            inputMsg.value = "";
            inputMsg.focus();

            sendBtn.disabled = true;
            var newMsg = await sendGlobalMessage(text);
            sendBtn.disabled = false;

            if (newMsg) {
                var isDuplicate = localMessages.some(function (m) {
                    return m.id === newMsg.id;
                });

                if (!isDuplicate) {
                    localMessages.push(newMsg);
                    if (localMessages.length > 50) {
                        localMessages.shift();
                    }
                    saveMessagesToCache(localMessages);
                    renderMessagesUI(true);
                }
            }
        }

        sendBtn.addEventListener("click", handleSend);

        inputMsg.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        });
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("obrolan", render);
    }
})();