import { jsx as E, jsxs as ne } from "react/jsx-runtime";
import J, { createContext as z, useMemo as F, useRef as A, useEffect as k, useState as R, useContext as W, useCallback as U } from "react";
function te(e = {}) {
  const { nonce: n, onScriptLoadSuccess: t, onScriptLoadError: o } = e, [l, i] = R(!1), c = A(t);
  c.current = t;
  const s = A(o);
  return s.current = o, k(() => {
    const u = document.createElement("script");
    return u.src = "https://accounts.google.com/gsi/client", u.async = !0, u.defer = !0, u.nonce = n, u.onload = () => {
      var r;
      i(!0), (r = c.current) === null || r === void 0 || r.call(c);
    }, u.onerror = () => {
      var r;
      i(!1), (r = s.current) === null || r === void 0 || r.call(s);
    }, document.body.appendChild(u), () => {
      document.body.removeChild(u);
    };
  }, [n]), l;
}
const $ = z(null);
function oe({ clientId: e, nonce: n, onScriptLoadSuccess: t, onScriptLoadError: o, children: l }) {
  const i = te({
    nonce: n,
    onScriptLoadSuccess: t,
    onScriptLoadError: o
  }), c = F(() => ({
    clientId: e,
    scriptLoadedSuccessfully: i
  }), [e, i]);
  return J.createElement($.Provider, { value: c }, l);
}
function M() {
  const e = W($);
  if (!e)
    throw new Error("Google OAuth components must be used within GoogleOAuthProvider");
  return e;
}
function q(e) {
  var n;
  return (n = e == null ? void 0 : e.clientId) !== null && n !== void 0 ? n : e == null ? void 0 : e.client_id;
}
const ie = { large: 40, medium: 32, small: 20 };
function le({ onSuccess: e, onError: n, useOneTap: t, promptMomentNotification: o, type: l = "standard", theme: i = "outline", size: c = "large", text: s, shape: u, logo_alignment: r, width: d, locale: v, click_listener: g, containerProps: w, ...f }) {
  const h = A(null), { clientId: a, scriptLoadedSuccessfully: p } = M(), S = A(e);
  S.current = e;
  const m = A(n);
  m.current = n;
  const I = A(o);
  return I.current = o, k(() => {
    var L, x, P, C, y, _, b, K, T;
    if (p)
      return (P = (x = (L = window == null ? void 0 : window.google) === null || L === void 0 ? void 0 : L.accounts) === null || x === void 0 ? void 0 : x.id) === null || P === void 0 || P.initialize({
        client_id: a,
        callback: (D) => {
          var G;
          if (!(D != null && D.credential))
            return (G = m.current) === null || G === void 0 ? void 0 : G.call(m);
          const { credential: N, select_by: ee } = D;
          S.current({
            credential: N,
            clientId: q(D),
            select_by: ee
          });
        },
        ...f
      }), (_ = (y = (C = window == null ? void 0 : window.google) === null || C === void 0 ? void 0 : C.accounts) === null || y === void 0 ? void 0 : y.id) === null || _ === void 0 || _.renderButton(h.current, {
        type: l,
        theme: i,
        size: c,
        text: s,
        shape: u,
        logo_alignment: r,
        width: d,
        locale: v,
        click_listener: g
      }), t && ((T = (K = (b = window == null ? void 0 : window.google) === null || b === void 0 ? void 0 : b.accounts) === null || K === void 0 ? void 0 : K.id) === null || T === void 0 || T.prompt(I.current)), () => {
        var D, G, N;
        t && ((N = (G = (D = window == null ? void 0 : window.google) === null || D === void 0 ? void 0 : D.accounts) === null || G === void 0 ? void 0 : G.id) === null || N === void 0 || N.cancel());
      };
  }, [
    a,
    p,
    t,
    l,
    i,
    c,
    s,
    u,
    r,
    d,
    v
  ]), J.createElement("div", { ...w, ref: h, style: { height: ie[c], ...w == null ? void 0 : w.style } });
}
function re({ onSuccess: e, onError: n, promptMomentNotification: t, cancel_on_tap_outside: o, prompt_parent_id: l, state_cookie_domain: i, hosted_domain: c, use_fedcm_for_prompt: s = !1, use_fedcm_for_button: u = !1, disabled: r, auto_select: d }) {
  const { clientId: v, scriptLoadedSuccessfully: g } = M(), w = A(e);
  w.current = e;
  const f = A(n);
  f.current = n;
  const h = A(t);
  h.current = t, k(() => {
    var a, p, S, m, I, L, x, P, C;
    if (g) {
      if (r) {
        (S = (p = (a = window == null ? void 0 : window.google) === null || a === void 0 ? void 0 : a.accounts) === null || p === void 0 ? void 0 : p.id) === null || S === void 0 || S.cancel();
        return;
      }
      return (L = (I = (m = window == null ? void 0 : window.google) === null || m === void 0 ? void 0 : m.accounts) === null || I === void 0 ? void 0 : I.id) === null || L === void 0 || L.initialize({
        client_id: v,
        callback: (y) => {
          var _;
          if (!(y != null && y.credential))
            return (_ = f.current) === null || _ === void 0 ? void 0 : _.call(f);
          const { credential: b, select_by: K } = y;
          w.current({
            credential: b,
            clientId: q(y),
            select_by: K
          });
        },
        hosted_domain: c,
        cancel_on_tap_outside: o,
        prompt_parent_id: l,
        state_cookie_domain: i,
        use_fedcm_for_prompt: s,
        use_fedcm_for_button: u,
        auto_select: d
      }), (C = (P = (x = window == null ? void 0 : window.google) === null || x === void 0 ? void 0 : x.accounts) === null || P === void 0 ? void 0 : P.id) === null || C === void 0 || C.prompt(h.current), () => {
        var y, _, b;
        (b = (_ = (y = window == null ? void 0 : window.google) === null || y === void 0 ? void 0 : y.accounts) === null || _ === void 0 ? void 0 : _.id) === null || b === void 0 || b.cancel();
      };
    }
  }, [
    v,
    g,
    o,
    l,
    i,
    c,
    s,
    u,
    r,
    d
  ]);
}
const V = z(null);
function H() {
  const e = W(V);
  if (!e)
    throw new Error(
      "useAuthContext must be used within <AuthProvider>. Wrap your app (or the component tree that uses social auth) with <AuthProvider>."
    );
  return e;
}
function j({ children: e }) {
  const [n, t] = R(null), [o, l] = R(null), [i, c] = R(!1), [s, u] = R(null), r = n ? "google" : o ? "apple" : null, d = U(() => {
    t(null), l(null), u(null);
  }, []), v = F(
    () => ({
      googleUser: n,
      appleUser: o,
      isLoading: i,
      error: s,
      activeProvider: r,
      signOut: d,
      setGoogleUser: t,
      setAppleUser: l,
      setIsLoading: c,
      setError: u
    }),
    [n, o, i, s, r, d]
  );
  return /* @__PURE__ */ E(V.Provider, { value: v, children: e });
}
function pe({ googleClientId: e, children: n }) {
  return e ? /* @__PURE__ */ E(oe, { clientId: e, children: /* @__PURE__ */ E(j, { children: n }) }) : /* @__PURE__ */ E(j, { children: n });
}
function Q(e) {
  const n = e.split(".");
  if (n.length !== 3)
    throw new Error("Invalid JWT format: expected 3 parts separated by dots");
  const o = n[1].replace(/-/g, "+").replace(/_/g, "/"), l = o.padEnd(o.length + (4 - o.length % 4) % 4, "=");
  try {
    const i = atob(l);
    return JSON.parse(i);
  } catch {
    throw new Error("Failed to decode JWT payload: invalid base64 or JSON");
  }
}
function X() {
  const { googleUser: e, isLoading: n, error: t, setGoogleUser: o, setIsLoading: l, setError: i, signOut: c } = H(), s = U(
    (u) => {
      l(!0), i(null);
      try {
        const r = Q(u.credential), d = {
          id: r.sub,
          name: r.name ?? null,
          givenName: r.given_name ?? null,
          familyName: r.family_name ?? null,
          email: r.email ?? null,
          emailVerified: r.email_verified ?? !1,
          picture: r.picture ?? null,
          credential: u.credential
        };
        return o(d), d;
      } catch (r) {
        const d = r instanceof Error ? r : new Error(String(r));
        throw i(d), d;
      } finally {
        l(!1);
      }
    },
    [o, l, i]
  );
  return {
    googleUser: e,
    isLoading: n,
    error: t,
    handleCredentialResponse: s,
    signOut: c
  };
}
function we({
  onSuccess: e,
  onError: n,
  autoSelect: t = !1,
  cancelOnTapOutside: o = !1
}) {
  const { handleCredentialResponse: l } = X();
  re({
    onSuccess: (i) => {
      const c = l(i);
      e(c, i);
    },
    onError: n,
    auto_select: t,
    cancel_on_tap_outside: o
  });
}
function de({
  clientId: e,
  // consumed by parent AuthProvider, kept in props for co-location
  onSuccess: n,
  onError: t,
  text: o = "signin_with",
  theme: l = "outline",
  size: i = "large",
  shape: c = "rectangular",
  width: s,
  locale: u,
  useOneTap: r = !1,
  className: d,
  style: v
}) {
  const { handleCredentialResponse: g } = X(), w = U(
    (f) => {
      if (!f.credential) return;
      const h = g(f);
      n(h, f);
    },
    [g, n]
  );
  return /* @__PURE__ */ E("div", { className: d, style: v, children: /* @__PURE__ */ E(
    le,
    {
      onSuccess: w,
      onError: t,
      text: o,
      theme: l,
      size: i,
      shape: c,
      width: s,
      locale: u,
      useOneTap: r,
      auto_select: !1
    }
  ) });
}
const ce = "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js", B = "apple-signin-sdk";
let O = null;
function Y() {
  return O || (document.getElementById(B) ? (O = Promise.resolve(), O) : (O = new Promise((e, n) => {
    const t = document.createElement("script");
    t.id = B, t.src = ce, t.async = !0, t.defer = !0, t.addEventListener("load", () => e()), t.addEventListener("error", () => {
      O = null, n(new Error("Failed to load Apple Sign-In SDK. Check your network connection."));
    }), document.head.appendChild(t);
  }), O));
}
function fe() {
  return typeof window < "u" && "AppleID" in window;
}
function Z() {
  const { appleUser: e, isLoading: n, error: t, setAppleUser: o, setIsLoading: l, setError: i, signOut: c } = H(), [s, u] = R(!1);
  k(() => {
    Y().then(() => u(!0)).catch((d) => {
      i(d instanceof Error ? d : new Error(String(d)));
    });
  }, []);
  const r = U(
    (d) => {
      var v, g, w, f, h;
      l(!0), i(null);
      try {
        const a = Q(d.authorization.id_token), p = a.is_private_email === !0 || a.is_private_email === "true", S = {
          id: a.sub,
          email: ((v = d.user) == null ? void 0 : v.email) ?? a.email ?? null,
          firstName: ((w = (g = d.user) == null ? void 0 : g.name) == null ? void 0 : w.firstName) ?? null,
          lastName: ((h = (f = d.user) == null ? void 0 : f.name) == null ? void 0 : h.lastName) ?? null,
          identityToken: d.authorization.id_token,
          authorizationCode: d.authorization.code,
          isPrivateEmail: p
        };
        return o(S), S;
      } catch (a) {
        const p = a instanceof Error ? a : new Error(String(a));
        throw i(p), p;
      } finally {
        l(!1);
      }
    },
    [o, l, i]
  );
  return {
    appleUser: e,
    isLoading: n,
    error: t,
    isSDKReady: s,
    handleSuccess: r,
    signOut: c
  };
}
function ge(e, n, t) {
  const { handleSuccess: o, isSDKReady: l } = Z();
  return U(async () => {
    if (!l || !window.AppleID)
      throw new Error("Apple SDK is not ready yet. Wait for isSDKReady to be true.");
    window.AppleID.auth.init({
      clientId: e.clientId,
      scope: e.scope ?? "name email",
      redirectURI: e.redirectURI,
      responseType: e.responseType ?? "code",
      responseMode: e.responseMode ?? "query",
      state: e.state,
      nonce: e.nonce,
      usePopup: !0
    });
    try {
      const i = await window.AppleID.auth.signIn(), c = o(i);
      n(c, i);
    } catch (i) {
      t && t(i);
    }
  }, [l, e, o, n, t]);
}
const ue = "appleid-signin";
function ae({
  clientId: e,
  redirectURI: n,
  onSuccess: t,
  onError: o,
  scope: l = "name email",
  responseType: i = "code",
  responseMode: c = "query",
  type: s = "sign-in",
  color: u = "black",
  border: r = !1,
  borderRadius: d = 15,
  width: v = 200,
  height: g = 44,
  className: w,
  style: f
}) {
  const h = A(null), { handleSuccess: a } = Z(), p = U(
    (m) => {
      const I = m, L = a(I.detail);
      t(L, I.detail);
    },
    [a, t]
  ), S = U(
    (m) => {
      o && o(m.detail);
    },
    [o]
  );
  return k(() => {
    let m = !0;
    return Y().then(() => {
      !m || !h.current || window.AppleID && window.AppleID.auth.init({
        clientId: e,
        scope: l,
        redirectURI: n,
        responseType: i,
        responseMode: c,
        usePopup: !0
      });
    }).catch((I) => {
      o && o({ error: String(I) });
    }), () => {
      m = !1;
    };
  }, [e, l, n, i, c, o]), k(() => (document.addEventListener("AppleIDSignInOnSuccess", p), document.addEventListener("AppleIDSignInOnFailure", S), () => {
    document.removeEventListener("AppleIDSignInOnSuccess", p), document.removeEventListener("AppleIDSignInOnFailure", S);
  }), [p, S]), /* @__PURE__ */ E("div", { className: w, style: f, children: /* @__PURE__ */ E(
    "div",
    {
      ref: h,
      id: ue,
      "data-color": u,
      "data-border": String(r),
      "data-border-radius": String(d),
      "data-width": String(v),
      "data-height": String(g),
      "data-type": s,
      style: {
        width: `${v}px`,
        height: `${g}px`,
        borderRadius: `${d}px`
      }
    }
  ) });
}
function he({
  googleClientId: e,
  appleClientId: n,
  appleRedirectURI: t,
  onSuccess: o,
  onError: l,
  layout: i = "vertical",
  gap: c = 12,
  googleButtonProps: s,
  appleButtonProps: u,
  className: r,
  style: d
}) {
  const v = (a, p) => {
    o("google", a);
  }, g = () => {
    l && l("google");
  }, w = (a, p) => {
    o("apple", a);
  }, f = (a) => {
    l && l("apple", new Error(a.error));
  }, h = {
    display: "flex",
    flexDirection: i === "vertical" ? "column" : "row",
    alignItems: i === "vertical" ? "flex-start" : "center",
    gap: `${c}px`,
    ...d
  };
  return /* @__PURE__ */ ne("div", { className: r, style: h, children: [
    /* @__PURE__ */ E(
      de,
      {
        clientId: e,
        onSuccess: v,
        onError: g,
        ...s
      }
    ),
    /* @__PURE__ */ E(
      ae,
      {
        clientId: n,
        redirectURI: t,
        onSuccess: w,
        onError: f,
        ...u
      }
    )
  ] });
}
export {
  ae as AppleSignInButton,
  pe as AuthProvider,
  de as GoogleSignInButton,
  he as SocialAuthButtons,
  Q as decodeJwtPayload,
  fe as isAppleSDKLoaded,
  Y as loadAppleSDK,
  Z as useAppleAuth,
  ge as useAppleSignInTrigger,
  H as useAuth,
  X as useGoogleAuth,
  we as useGoogleOneTap
};
//# sourceMappingURL=index.js.map
