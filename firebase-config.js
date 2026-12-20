// Encrypted Firebase Configuration Module
// API key is encrypted with PBKDF2 (SHA-256) + AES-256-GCM

export const ADMIN_UID = "AwryoXM7KuQ7HXBuTmYtRFt3Rtt1";

const ENCRYPTED_API_KEY = {
    s: "zKFviEjLh1rk3hhOmCuyYg==",
    iv: "o0ZIUsNuvnr/XVwc",
    ct: "iWxLrQLlyQfe0Y+658GTkDl20eW51b1Q98zlTVb0oqRt03Y91E4JJmvs3ZphBguSD0kMIdB0lw=="
};

const PASS_KEY = "M.Harish9842";

function base64ToUint8Array(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}

async function decryptApiKey(payload, password) {
    const enc = new TextEncoder();
    const dec = new TextDecoder();
    const salt = base64ToUint8Array(payload.s);
    const iv = base64ToUint8Array(payload.iv);
    const ciphertext = base64ToUint8Array(payload.ct);

    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        enc.encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
    );

    const plainBuffer = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        key,
        ciphertext
    );

    return dec.decode(plainBuffer);
}

let cachedConfig = null;

export async function getFirebaseConfig() {
    if (cachedConfig) return cachedConfig;

    const apiKey = await decryptApiKey(ENCRYPTED_API_KEY, PASS_KEY);
    cachedConfig = {
        apiKey,
        authDomain: "grand-lekage-web.firebaseapp.com",
        projectId: "grand-lekage-web",
        storageBucket: "grand-lekage-web.appspot.com",
        messagingSenderId: "185245033432",
        appId: "1:185245033432:web:258e597d6b2b7ad46f48ad",
        measurementId: "G-B4GCWFR374"
    };
    return cachedConfig;
}
