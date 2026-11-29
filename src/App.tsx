import { useState } from "react";
import Brand from "./components/Brand";
import Flow from "./components/Flow";
import { themes, type PlatformId } from "./theme";

type Screen = "select" | "flow" | "confirmed";

export default function App() {
  const [screen, setScreen] = useState<Screen>("select");
  const [platform, setPlatform] = useState<PlatformId>("upwork");
  const theme = themes[platform];

  const start = (p: PlatformId) => {
    setPlatform(p);
    setScreen("flow");
  };

  return (
    <div
      className="flex min-h-screen flex-col transition-colors"
      style={{ background: screen === "select" ? "#f5f7f6" : theme.bg }}
    >
      <header className="border-b bg-white" style={{ borderColor: screen === "select" ? "#e5e7eb" : theme.border }}>
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          {screen === "select" ? (
            <span className="flex items-center gap-2 text-lg font-bold text-slate-800">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" strokeLinecap="round" />
              </svg>
              Identity Verification
            </span>
          ) : (
            <Brand theme={theme} />
          )}
          {screen !== "select" && (
            <span className="text-sm font-medium" style={{ color: theme.muted }}>Identity verification</span>
          )}
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        {screen === "select" && (
          <div className="anim-fade-up w-full max-w-3xl text-center">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Verify your identity</h1>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Choose a platform to verify your account. You'll complete an 8-step check — 20 seconds each — covering your face and your documents.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {/* Upwork */}
              <button
                onClick={() => start("upwork")}
                className="group rounded-2xl border bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: themes.upwork.border, background: "#fff" }}
              >
                <div className="flex h-16 items-center">
                  <Brand theme={themes.upwork} size={38} />
                </div>
                <h2 className="mt-4 text-xl font-bold" style={{ color: themes.upwork.text }}>Verify with Upwork</h2>
                <p className="mt-1 text-sm" style={{ color: themes.upwork.muted }}>
                  Confirm your freelancer identity and unlock more opportunities.
                </p>
                <span
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-semibold text-white transition group-hover:brightness-90"
                  style={{ background: themes.upwork.primary }}
                >
                  Verify with Upwork
                </span>
              </button>

              {/* LinkedIn */}
              <button
                onClick={() => start("linkedin")}
                className="group rounded-2xl border bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: themes.linkedin.border }}
              >
                <div className="flex h-16 items-center">
                  <Brand theme={themes.linkedin} size={38} />
                </div>
                <h2 className="mt-4 text-xl font-bold" style={{ color: themes.linkedin.text }}>Verify with LinkedIn</h2>
                <p className="mt-1 text-sm" style={{ color: themes.linkedin.muted }}>
                  Add a trusted verification badge to your professional profile.
                </p>
                <span
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-semibold text-white transition group-hover:brightness-90"
                  style={{ background: themes.linkedin.primary }}
                >
                  Verify with LinkedIn
                </span>
              </button>
            </div>

            <p className="mt-8 text-xs text-slate-500">Both options run the same secure 8-step verification flow.</p>
          </div>
        )}

        {screen === "flow" && <Flow key={platform} theme={theme} onDone={() => setScreen("confirmed")} />}

        {screen === "confirmed" && (
          <div className="anim-fade-up w-full max-w-md rounded-2xl border bg-white p-10 text-center shadow-lg" style={{ borderColor: theme.border }}>
            <div className="anim-pop mx-auto flex h-24 w-24 items-center justify-center rounded-full" style={{ background: theme.primary }}>
              <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h2 className="mt-6 text-2xl font-bold" style={{ color: theme.text }}>
              Your account has been verified. Thanks!
            </h2>
            <p className="mt-2 text-sm" style={{ color: theme.muted }}>Verified via {theme.name}</p>
            <button
              onClick={() => setScreen("select")}
              className="mt-8 rounded-full border px-6 py-2.5 text-sm font-semibold transition hover:bg-black/5"
              style={{ borderColor: theme.primary, color: theme.primary }}
            >
              Back to start
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
