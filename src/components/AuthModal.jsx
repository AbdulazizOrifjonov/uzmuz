import { useEffect, useRef, useState } from "react";

export default function AuthModal({ open, initialTab, onClose, onToast }) {
  const [activeTab, setActiveTab] = useState(initialTab || "signin");
  const [signinPhone, setSigninPhone] = useState("");
  const [signinPassword, setSigninPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab || "signin");
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => firstInputRef.current?.focus(), 220);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) firstInputRef.current?.focus();
  }, [activeTab, open]);

  if (!open) return null;

  function handleSignin(e) {
    e.preventDefault();
    if (!signinPhone.trim()) { onToast("Telefon raqam yoki emailni kiriting."); return; }
    if (!signinPassword) { onToast("Parolni kiriting."); return; }
    setSigninPhone("");
    setSigninPassword("");
    onClose();
    onToast("Xush kelibsiz! Demo rejimida muvaffaqiyatli kirildi.");
  }

  function handleSignup(e) {
    e.preventDefault();
    if (!signupName.trim()) { onToast("Ism va familiyani kiriting."); return; }
    if (!signupPhone.trim()) { onToast("Telefon raqamni kiriting."); return; }
    if (signupPassword.length < 6) { onToast("Parol kamida 6 ta belgidan iborat bo'lsin."); return; }
    if (signupPassword !== signupConfirm) { onToast("Parollar mos kelmadi."); return; }
    const name = signupName.trim();
    setSignupName("");
    setSignupPhone("");
    setSignupPassword("");
    setSignupConfirm("");
    onClose();
    onToast(`${name}, ro'yxatdan o'tish muvaffaqiyatli yakunlandi!`);
  }

  return (
    <div
      className="auth-overlay open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="auth-modal" role="document">
        <button className="auth-close" type="button" onClick={onClose} aria-label="Yopish">✕</button>

        <div className="auth-header">
          <div className="auth-logo">u</div>
          <h2 className="auth-title" id="auth-title">Xush kelibsiz</h2>
          <p className="auth-subtitle">Hisobingizga kiring yoki yangisini yarating</p>
        </div>

        <div className="auth-tabs" role="tablist">
          <button
            className={`auth-tab${activeTab === "signin" ? " active" : ""}`}
            type="button"
            role="tab"
            onClick={() => setActiveTab("signin")}
          >
            Kirish
          </button>
          <button
            className={`auth-tab${activeTab === "signup" ? " active" : ""}`}
            type="button"
            role="tab"
            onClick={() => setActiveTab("signup")}
          >
            Ro'yxatdan o'tish
          </button>
        </div>

        {activeTab === "signin" && (
          <form className="auth-form active" onSubmit={handleSignin} noValidate>
            <div className="auth-field">
              <label htmlFor="signin-phone">Telefon raqam yoki email</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">📱</span>
                <input
                  ref={firstInputRef}
                  className="auth-input"
                  id="signin-phone"
                  type="text"
                  placeholder="+998 90 93 582 17 74"
                  autoComplete="username"
                  value={signinPhone}
                  onChange={(e) => setSigninPhone(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="signin-password">Parol</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  className="auth-input"
                  id="signin-password"
                  type="password"
                  placeholder="Parolingizni kiriting"
                  autoComplete="current-password"
                  value={signinPassword}
                  onChange={(e) => setSigninPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-row-options">
              <label className="auth-remember">
                <input type="checkbox" />
                <span>Eslab qol</span>
              </label>
              <button
                className="auth-forgot"
                type="button"
                onClick={() => onToast("Parolni tiklash xizmati demo rejimda mavjud emas.")}
              >
                Parolni unutdingizmi?
              </button>
            </div>
            <button className="auth-submit" type="submit">Kirish</button>
            <p className="auth-switch">
              Hisobingiz yo'qmi?
              <button type="button" onClick={() => setActiveTab("signup")}>Ro'yxatdan o'ting</button>
            </p>
          </form>
        )}

        {activeTab === "signup" && (
          <form className="auth-form active" onSubmit={handleSignup} noValidate>
            <div className="auth-field">
              <label htmlFor="signup-name">Ism va familiya</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">👤</span>
                <input
                  ref={firstInputRef}
                  className="auth-input"
                  id="signup-name"
                  type="text"
                  placeholder="Aliyev Ali"
                  autoComplete="name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="signup-phone">Telefon raqam</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">📱</span>
                <input
                  className="auth-input"
                  id="signup-phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  autoComplete="tel"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="signup-password">Parol</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  className="auth-input"
                  id="signup-password"
                  type="password"
                  placeholder="Kamida 6 ta belgi"
                  autoComplete="new-password"
                  minLength={6}
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="signup-confirm">Parolni tasdiqlang</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔐</span>
                <input
                  className="auth-input"
                  id="signup-confirm"
                  type="password"
                  placeholder="Parolni qayta kiriting"
                  autoComplete="new-password"
                  value={signupConfirm}
                  onChange={(e) => setSignupConfirm(e.target.value)}
                  required
                />
              </div>
            </div>
            <button className="auth-submit" type="submit">Ro'yxatdan o'tish</button>
            <p className="auth-switch">
              Allaqachon hisobingiz bormi?
              <button type="button" onClick={() => setActiveTab("signin")}>Kiring</button>
            </p>
          </form>
        )}

        <div className="auth-divider">yoki</div>

        <div className="auth-social">
          <button
            className="auth-social-btn"
            type="button"
            onClick={() => onToast("Google orqali kirish demo rejimda yoqilmagan.")}
          >
            <span>🔵</span> Google
          </button>
          <button
            className="auth-social-btn"
            type="button"
            onClick={() => onToast("Apple orqali kirish demo rejimda yoqilmagan.")}
          >
            <span>🍎</span> Apple
          </button>
        </div>

        <p className="auth-foot">
          Davom etish bilan siz{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); onToast("Foydalanish shartlari sahifasi tez orada qo'shiladi."); }}>
            Foydalanish shartlari
          </a>{" "}
          va{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); onToast("Maxfiylik siyosati sahifasi tez orada qo'shiladi."); }}>
            Maxfiylik siyosati
          </a>
          ga rozilik bildirasiz.
        </p>
      </div>
    </div>
  );
}
