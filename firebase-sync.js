// Camada de autenticação anônima (com nome) e sincronização com Cloud Firestore (SDK Modular v11)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
  updateProfile,
  onAuthStateChanged,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const LOCAL_PROFILE_KEY = 'sme_fortaleza_local_session_v3';

function sanitizeTopics(topics) {
  const out = {};
  if (!topics || typeof topics !== 'object') return out;
  for (const [k, v] of Object.entries(topics)) {
    if (v && (v.watched || v.reviewed || (Number(v.questions) || 0) > 0)) {
      out[k] = {
        watched: Boolean(v.watched),
        reviewed: Boolean(v.reviewed),
        questions: Math.max(0, parseInt(v.questions, 10) || 0)
      };
    }
  }
  return out;
}

function sanitizeBoolMap(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj)) {
    if (v) out[k] = true;
  }
  return out;
}

function sanitizeQuizAnswers(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v.selected === 'number') {
      out[k] = {
        selected: v.selected,
        isCorrect: Boolean(v.isCorrect)
      };
    }
  }
  return out;
}

const config = window.FIREBASE_CONFIG;
const isConfigured = Boolean(config && config.apiKey && config.projectId);

let app = null;
let auth = null;
let db = null;
let hasRemoteDoc = false;
let saveTimer = null;
let statusCallback = null;

if (isConfigured) {
  app = initializeApp(config);
  auth = getAuth(app);
  db = getFirestore(app);
}

function notifyStatus(status, label) {
  if (typeof statusCallback === 'function') {
    statusCallback(status, label);
  }
}

function getLocalStorageKey(uid) {
  return `sme_fortaleza_user_${uid || 'local'}`;
}

function saveLocalCache(uid, profileData) {
  try {
    localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(profileData));
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify({
      uid: uid || 'local',
      displayName: profileData.displayName,
      area: profileData.area
    }));
  } catch (e) {
    // ignore storage errors
  }
}

function loadLocalCache(uid) {
  try {
    const raw = localStorage.getItem(getLocalStorageKey(uid));
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return null;
}

function loadLegacyLocalState() {
  try {
    const raw = localStorage.getItem('sme_fortaleza_ef_v2');
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return null;
}

window.FirebaseBridge = {
  isConfigured,

  onSyncStatus(cb) {
    statusCallback = cb;
  },

  initAuthObserver(onReady) {
    if (!isConfigured) {
      // Fallback local mode when Firebase config is not yet attached
      try {
        const savedSession = JSON.parse(localStorage.getItem(LOCAL_PROFILE_KEY) || 'null');
        if (savedSession && savedSession.displayName && savedSession.area) {
          const cached = loadLocalCache(savedSession.uid) || {};
          notifyStatus('local', 'Salvo localmente');
          onReady({
            uid: savedSession.uid,
            displayName: savedSession.displayName,
            area: savedSession.area,
            topics: cached.topics || {},
            weeks: cached.weeks || {},
            tasks: cached.tasks || {},
            quizAnswers: cached.quizAnswers || {},
            selectedWeek: cached.selectedWeek || null
          });
          return;
        }
      } catch (e) {
        // ignore
      }
      notifyStatus('local', 'Modo local');
      onReady(null);
      return;
    }

    let firstHandled = false;
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        hasRemoteDoc = false;
        if (!firstHandled) {
          firstHandled = true;
          onReady(null);
        }
        return;
      }

      try {
        notifyStatus('syncing', 'Carregando da nuvem...');
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          hasRemoteDoc = true;
          const data = snap.data();
          const profile = {
            uid: user.uid,
            displayName: data.displayName || user.displayName || 'Estudante',
            area: data.area || 'educacao_fisica',
            topics: data.topics || {},
            weeks: data.weeks || {},
            tasks: data.tasks || {},
            quizAnswers: data.quizAnswers || {},
            selectedWeek: data.selectedWeek || null
          };
          saveLocalCache(user.uid, profile);
          notifyStatus('synced', 'Salvo na nuvem');
          if (!firstHandled) {
            firstHandled = true;
            onReady(profile);
          }
          return;
        }
      } catch (err) {
        console.warn('Firestore read fallback to local cache:', err);
        const cached = loadLocalCache(user.uid);
        if (cached && cached.displayName && cached.area) {
          notifyStatus('error', 'Offline (cache local)');
          if (!firstHandled) {
            firstHandled = true;
            onReady({ uid: user.uid, ...cached });
          }
          return;
        }
      }

      if (!firstHandled) {
        firstHandled = true;
        onReady(null);
      }
    });
  },

  async loginAnonymous(displayName, area) {
    const cleanName = String(displayName || '').trim().slice(0, 60);
    if (!cleanName) throw new Error('Informe seu nome para entrar.');

    if (!isConfigured) {
      const uid = 'local_' + Math.random().toString(36).slice(2, 10);
      const legacy = area === 'educacao_fisica' ? loadLegacyLocalState() : null;
      const profile = {
        uid,
        displayName: cleanName,
        area,
        topics: legacy ? sanitizeTopics(legacy.topics) : {},
        weeks: legacy ? sanitizeBoolMap(legacy.weeks) : {},
        tasks: legacy ? sanitizeBoolMap(legacy.tasks) : {},
        quizAnswers: legacy ? sanitizeQuizAnswers(legacy.quizAnswers) : {},
        selectedWeek: legacy ? (legacy.selectedWeek || null) : null
      };
      saveLocalCache(uid, profile);
      notifyStatus('local', 'Salvo localmente');
      return profile;
    }

    notifyStatus('syncing', 'Entrando...');
    let user = auth.currentUser;
    if (!user) {
      const cred = await signInAnonymously(auth);
      user = cred.user;
    }
    try {
      await updateProfile(user, { displayName: cleanName });
    } catch (e) {
      // non-fatal
    }

    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);
    let profile;
    if (snap.exists()) {
      hasRemoteDoc = true;
      const existing = snap.data();
      profile = {
        uid: user.uid,
        displayName: cleanName,
        area,
        topics: existing.topics || {},
        weeks: existing.weeks || {},
        tasks: existing.tasks || {},
        quizAnswers: existing.quizAnswers || {},
        selectedWeek: existing.selectedWeek || null
      };
      await updateDoc(userRef, {
        displayName: cleanName,
        area,
        topics: sanitizeTopics(profile.topics),
        weeks: sanitizeBoolMap(profile.weeks),
        tasks: sanitizeBoolMap(profile.tasks),
        quizAnswers: sanitizeQuizAnswers(profile.quizAnswers),
        selectedWeek: profile.selectedWeek || null,
        updatedAt: serverTimestamp()
      });
    } else {
      const legacy = area === 'educacao_fisica' ? loadLegacyLocalState() : null;
      profile = {
        uid: user.uid,
        displayName: cleanName,
        area,
        topics: legacy ? sanitizeTopics(legacy.topics) : {},
        weeks: legacy ? sanitizeBoolMap(legacy.weeks) : {},
        tasks: legacy ? sanitizeBoolMap(legacy.tasks) : {},
        quizAnswers: legacy ? sanitizeQuizAnswers(legacy.quizAnswers) : {},
        selectedWeek: legacy ? (legacy.selectedWeek || null) : null
      };
      await setDoc(userRef, {
        displayName: cleanName,
        area,
        topics: profile.topics,
        weeks: profile.weeks,
        tasks: profile.tasks,
        quizAnswers: profile.quizAnswers,
        selectedWeek: profile.selectedWeek || null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      hasRemoteDoc = true;
    }

    saveLocalCache(user.uid, profile);
    notifyStatus('synced', 'Salvo na nuvem');
    return profile;
  },

  scheduleSave(uid, profileData) {
    const payload = {
      displayName: String(profileData.displayName || 'Estudante').trim().slice(0, 60) || 'Estudante',
      area: profileData.area || 'educacao_fisica',
      topics: sanitizeTopics(profileData.topics),
      weeks: sanitizeBoolMap(profileData.weeks),
      tasks: sanitizeBoolMap(profileData.tasks),
      quizAnswers: sanitizeQuizAnswers(profileData.quizAnswers),
      selectedWeek: profileData.selectedWeek ? String(profileData.selectedWeek).slice(0, 16) : null
    };

    saveLocalCache(uid, payload);

    if (!isConfigured || !auth || !auth.currentUser) {
      notifyStatus('local', 'Salvo localmente');
      return;
    }

    notifyStatus('syncing', 'Salvando na nuvem...');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try {
        const userRef = doc(db, 'users', auth.currentUser.uid);
        if (hasRemoteDoc) {
          await updateDoc(userRef, {
            ...payload,
            updatedAt: serverTimestamp()
          });
        } else {
          await setDoc(userRef, {
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
          hasRemoteDoc = true;
        }
        notifyStatus('synced', 'Salvo na nuvem');
      } catch (err) {
        console.error('Erro ao salvar no Firestore:', err);
        notifyStatus('error', 'Erro na nuvem (salvo local)');
      }
    }, 500);
  },

  async logout() {
    clearTimeout(saveTimer);
    hasRemoteDoc = false;
    try {
      localStorage.removeItem(LOCAL_PROFILE_KEY);
    } catch (e) {
      // ignore
    }
    if (isConfigured && auth) {
      await signOut(auth);
    }
  },

  async deleteUserDoc() {
    if (isConfigured && auth && auth.currentUser) {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      await deleteDoc(userRef);
      hasRemoteDoc = false;
    }
  }
};

window.dispatchEvent(new Event('firebase-bridge-ready'));
