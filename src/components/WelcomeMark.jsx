import { useEffect } from "react";

export default function WelcomeMark({ onFinish }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finishOnPreference = () => { if (preference.matches) onFinish(); };
    const finishOnEscape = event => { if (event.key === "Escape") onFinish(); };
    const finishOnFocus = event => {
      if (!event.target.closest?.(".welcomeSequence")) onFinish();
    };
    const timer = window.setTimeout(onFinish, 4500);
    preference.addEventListener("change", finishOnPreference);
    window.addEventListener("keydown", finishOnEscape);
    document.addEventListener("focusin", finishOnFocus);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", finishOnPreference);
      window.removeEventListener("keydown", finishOnEscape);
      document.removeEventListener("focusin", finishOnFocus);
    };
  }, [onFinish]);

  return (
    <div className="welcomeSequence">
      <div className="welcomeCurtain" aria-hidden="true" onAnimationEnd={event => {
        if (event.target === event.currentTarget && event.animationName === "introCurtain") onFinish();
      }}>
        <div className="welcomeFrame">
          <div className="welcomeTop"><span>BA /</span><span>Independent portfolio</span></div>
          <div className="welcomeCenter">
            <span className="welcomeOrbit"><i /><i /></span>
            <div className="welcomeWords">
              <span className="welcomeGreeting">Hello<span>.</span></span>
              <span className="welcomeIdentity">Brandon Aulac<span>.</span></span>
            </div>
            <p className="welcomeSubline">Data · Software · Technology</p>
          </div>
          <div className="welcomeBottom"><span>Connecticut, USA</span><span className="welcomeProgress"><i /></span><span>01 / Introduction</span></div>
        </div>
      </div>
      <button className="welcomeSkip" type="button" onClick={onFinish}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>
  );
}
