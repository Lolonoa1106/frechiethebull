(function () {
    const p = document.createElement("link").relList;
    if (p && p.supports && p.supports("modulepreload")) return;
    for (const y of document.querySelectorAll('link[rel="modulepreload"]')) w(y);
    new MutationObserver(y => {
        for (const v of y)
            if (v.type === "childList")
                for (const N of v.addedNodes) N.tagName === "LINK" && N.rel === "modulepreload" && w(N)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function u(y) {
        const v = {};
        return y.integrity && (v.integrity = y.integrity), y.referrerPolicy && (v.referrerPolicy = y.referrerPolicy), y.crossOrigin === "use-credentials" ? v.credentials = "include" : y.crossOrigin === "anonymous" ? v.credentials = "omit" : v.credentials = "same-origin", v
    }

    function w(y) {
        if (y.ep) return;
        y.ep = !0;
        const v = u(y);
        fetch(y.href, v)
    }
})();

function hf(a) {
    return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a
}
var Mi = {
        exports: {}
    },
    _r = {},
    Di = {
        exports: {}
    },
    X = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hu;

function mf() {
    if (Hu) return X;
    Hu = 1;
    var a = Symbol.for("react.element"),
        p = Symbol.for("react.portal"),
        u = Symbol.for("react.fragment"),
        w = Symbol.for("react.strict_mode"),
        y = Symbol.for("react.profiler"),
        v = Symbol.for("react.provider"),
        N = Symbol.for("react.context"),
        k = Symbol.for("react.forward_ref"),
        b = Symbol.for("react.suspense"),
        M = Symbol.for("react.memo"),
        $ = Symbol.for("react.lazy"),
        H = Symbol.iterator;

    function W(h) {
        return h === null || typeof h != "object" ? null : (h = H && h[H] || h["@@iterator"], typeof h == "function" ? h : null)
    }
    var ee = {
            isMounted: function () {
                return !1
            },
            enqueueForceUpdate: function () {},
            enqueueReplaceState: function () {},
            enqueueSetState: function () {}
        },
        le = Object.assign,
        D = {};

    function O(h, j, Y) {
        this.props = h, this.context = j, this.refs = D, this.updater = Y || ee
    }
    O.prototype.isReactComponent = {}, O.prototype.setState = function (h, j) {
        if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, h, j, "setState")
    }, O.prototype.forceUpdate = function (h) {
        this.updater.enqueueForceUpdate(this, h, "forceUpdate")
    };

    function se() {}
    se.prototype = O.prototype;

    function fe(h, j, Y) {
        this.props = h, this.context = j, this.refs = D, this.updater = Y || ee
    }
    var Ee = fe.prototype = new se;
    Ee.constructor = fe, le(Ee, O.prototype), Ee.isPureReactComponent = !0;
    var ae = Array.isArray,
        Pe = Object.prototype.hasOwnProperty,
        je = {
            current: null
        },
        G = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
        };

    function ue(h, j, Y) {
        var Z, te = {},
            ne = null,
            ce = null;
        if (j != null)
            for (Z in j.ref !== void 0 && (ce = j.ref), j.key !== void 0 && (ne = "" + j.key), j) Pe.call(j, Z) && !G.hasOwnProperty(Z) && (te[Z] = j[Z]);
        var oe = arguments.length - 2;
        if (oe === 1) te.children = Y;
        else if (1 < oe) {
            for (var ve = Array(oe), et = 0; et < oe; et++) ve[et] = arguments[et + 2];
            te.children = ve
        }
        if (h && h.defaultProps)
            for (Z in oe = h.defaultProps, oe) te[Z] === void 0 && (te[Z] = oe[Z]);
        return {
            $$typeof: a,
            type: h,
            key: ne,
            ref: ce,
            props: te,
            _owner: je.current
        }
    }

    function Fe(h, j) {
        return {
            $$typeof: a,
            type: h.type,
            key: j,
            ref: h.ref,
            props: h.props,
            _owner: h._owner
        }
    }

    function Je(h) {
        return typeof h == "object" && h !== null && h.$$typeof === a
    }

    function dt(h) {
        var j = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + h.replace(/[=:]/g, function (Y) {
            return j[Y]
        })
    }
    var J = /\/+/g;

    function Me(h, j) {
        return typeof h == "object" && h !== null && h.key != null ? dt("" + h.key) : j.toString(36)
    }

    function De(h, j, Y, Z, te) {
        var ne = typeof h;
        (ne === "undefined" || ne === "boolean") && (h = null);
        var ce = !1;
        if (h === null) ce = !0;
        else switch (ne) {
            case "string":
            case "number":
                ce = !0;
                break;
            case "object":
                switch (h.$$typeof) {
                    case a:
                    case p:
                        ce = !0
                }
        }
        if (ce) return ce = h, te = te(ce), h = Z === "" ? "." + Me(ce, 0) : Z, ae(te) ? (Y = "", h != null && (Y = h.replace(J, "$&/") + "/"), De(te, j, Y, "", function (et) {
            return et
        })) : te != null && (Je(te) && (te = Fe(te, Y + (!te.key || ce && ce.key === te.key ? "" : ("" + te.key).replace(J, "$&/") + "/") + h)), j.push(te)), 1;
        if (ce = 0, Z = Z === "" ? "." : Z + ":", ae(h))
            for (var oe = 0; oe < h.length; oe++) {
                ne = h[oe];
                var ve = Z + Me(ne, oe);
                ce += De(ne, j, Y, ve, te)
            } else if (ve = W(h), typeof ve == "function")
                for (h = ve.call(h), oe = 0; !(ne = h.next()).done;) ne = ne.value, ve = Z + Me(ne, oe++), ce += De(ne, j, Y, ve, te);
            else if (ne === "object") throw j = String(h), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
        return ce
    }

    function qe(h, j, Y) {
        if (h == null) return h;
        var Z = [],
            te = 0;
        return De(h, Z, "", "", function (ne) {
            return j.call(Y, ne, te++)
        }), Z
    }

    function be(h) {
        if (h._status === -1) {
            var j = h._result;
            j = j(), j.then(function (Y) {
                (h._status === 0 || h._status === -1) && (h._status = 1, h._result = Y)
            }, function (Y) {
                (h._status === 0 || h._status === -1) && (h._status = 2, h._result = Y)
            }), h._status === -1 && (h._status = 0, h._result = j)
        }
        if (h._status === 1) return h._result.default;
        throw h._result
    }
    var pe = {
            current: null
        },
        R = {
            transition: null
        },
        U = {
            ReactCurrentDispatcher: pe,
            ReactCurrentBatchConfig: R,
            ReactCurrentOwner: je
        };

    function A() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    return X.Children = {
        map: qe,
        forEach: function (h, j, Y) {
            qe(h, function () {
                j.apply(this, arguments)
            }, Y)
        },
        count: function (h) {
            var j = 0;
            return qe(h, function () {
                j++
            }), j
        },
        toArray: function (h) {
            return qe(h, function (j) {
                return j
            }) || []
        },
        only: function (h) {
            if (!Je(h)) throw Error("React.Children.only expected to receive a single React element child.");
            return h
        }
    }, X.Component = O, X.Fragment = u, X.Profiler = y, X.PureComponent = fe, X.StrictMode = w, X.Suspense = b, X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = U, X.act = A, X.cloneElement = function (h, j, Y) {
        if (h == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
        var Z = le({}, h.props),
            te = h.key,
            ne = h.ref,
            ce = h._owner;
        if (j != null) {
            if (j.ref !== void 0 && (ne = j.ref, ce = je.current), j.key !== void 0 && (te = "" + j.key), h.type && h.type.defaultProps) var oe = h.type.defaultProps;
            for (ve in j) Pe.call(j, ve) && !G.hasOwnProperty(ve) && (Z[ve] = j[ve] === void 0 && oe !== void 0 ? oe[ve] : j[ve])
        }
        var ve = arguments.length - 2;
        if (ve === 1) Z.children = Y;
        else if (1 < ve) {
            oe = Array(ve);
            for (var et = 0; et < ve; et++) oe[et] = arguments[et + 2];
            Z.children = oe
        }
        return {
            $$typeof: a,
            type: h.type,
            key: te,
            ref: ne,
            props: Z,
            _owner: ce
        }
    }, X.createContext = function (h) {
        return h = {
            $$typeof: N,
            _currentValue: h,
            _currentValue2: h,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, h.Provider = {
            $$typeof: v,
            _context: h
        }, h.Consumer = h
    }, X.createElement = ue, X.createFactory = function (h) {
        var j = ue.bind(null, h);
        return j.type = h, j
    }, X.createRef = function () {
        return {
            current: null
        }
    }, X.forwardRef = function (h) {
        return {
            $$typeof: k,
            render: h
        }
    }, X.isValidElement = Je, X.lazy = function (h) {
        return {
            $$typeof: $,
            _payload: {
                _status: -1,
                _result: h
            },
            _init: be
        }
    }, X.memo = function (h, j) {
        return {
            $$typeof: M,
            type: h,
            compare: j === void 0 ? null : j
        }
    }, X.startTransition = function (h) {
        var j = R.transition;
        R.transition = {};
        try {
            h()
        } finally {
            R.transition = j
        }
    }, X.unstable_act = A, X.useCallback = function (h, j) {
        return pe.current.useCallback(h, j)
    }, X.useContext = function (h) {
        return pe.current.useContext(h)
    }, X.useDebugValue = function () {}, X.useDeferredValue = function (h) {
        return pe.current.useDeferredValue(h)
    }, X.useEffect = function (h, j) {
        return pe.current.useEffect(h, j)
    }, X.useId = function () {
        return pe.current.useId()
    }, X.useImperativeHandle = function (h, j, Y) {
        return pe.current.useImperativeHandle(h, j, Y)
    }, X.useInsertionEffect = function (h, j) {
        return pe.current.useInsertionEffect(h, j)
    }, X.useLayoutEffect = function (h, j) {
        return pe.current.useLayoutEffect(h, j)
    }, X.useMemo = function (h, j) {
        return pe.current.useMemo(h, j)
    }, X.useReducer = function (h, j, Y) {
        return pe.current.useReducer(h, j, Y)
    }, X.useRef = function (h) {
        return pe.current.useRef(h)
    }, X.useState = function (h) {
        return pe.current.useState(h)
    }, X.useSyncExternalStore = function (h, j, Y) {
        return pe.current.useSyncExternalStore(h, j, Y)
    }, X.useTransition = function () {
        return pe.current.useTransition()
    }, X.version = "18.3.1", X
}
var Bu;

function Vi() {
    return Bu || (Bu = 1, Di.exports = mf()), Di.exports
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vu;

function gf() {
    if (Vu) return _r;
    Vu = 1;
    var a = Vi(),
        p = Symbol.for("react.element"),
        u = Symbol.for("react.fragment"),
        w = Object.prototype.hasOwnProperty,
        y = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
        v = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
        };

    function N(k, b, M) {
        var $, H = {},
            W = null,
            ee = null;
        M !== void 0 && (W = "" + M), b.key !== void 0 && (W = "" + b.key), b.ref !== void 0 && (ee = b.ref);
        for ($ in b) w.call(b, $) && !v.hasOwnProperty($) && (H[$] = b[$]);
        if (k && k.defaultProps)
            for ($ in b = k.defaultProps, b) H[$] === void 0 && (H[$] = b[$]);
        return {
            $$typeof: p,
            type: k,
            key: W,
            ref: ee,
            props: H,
            _owner: y.current
        }
    }
    return _r.Fragment = u, _r.jsx = N, _r.jsxs = N, _r
}
var Wu;

function vf() {
    return Wu || (Wu = 1, Mi.exports = gf()), Mi.exports
}
var s = vf(),
    L = Vi();
const yf = hf(L);
var $l = {},
    Oi = {
        exports: {}
    },
    Ze = {},
    Ui = {
        exports: {}
    },
    $i = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qu;

function xf() {
    return Qu || (Qu = 1, function (a) {
        function p(R, U) {
            var A = R.length;
            R.push(U);
            e: for (; 0 < A;) {
                var h = A - 1 >>> 1,
                    j = R[h];
                if (0 < y(j, U)) R[h] = U, R[A] = j, A = h;
                else break e
            }
        }

        function u(R) {
            return R.length === 0 ? null : R[0]
        }

        function w(R) {
            if (R.length === 0) return null;
            var U = R[0],
                A = R.pop();
            if (A !== U) {
                R[0] = A;
                e: for (var h = 0, j = R.length, Y = j >>> 1; h < Y;) {
                    var Z = 2 * (h + 1) - 1,
                        te = R[Z],
                        ne = Z + 1,
                        ce = R[ne];
                    if (0 > y(te, A)) ne < j && 0 > y(ce, te) ? (R[h] = ce, R[ne] = A, h = ne) : (R[h] = te, R[Z] = A, h = Z);
                    else if (ne < j && 0 > y(ce, A)) R[h] = ce, R[ne] = A, h = ne;
                    else break e
                }
            }
            return U
        }

        function y(R, U) {
            var A = R.sortIndex - U.sortIndex;
            return A !== 0 ? A : R.id - U.id
        }
        if (typeof performance == "object" && typeof performance.now == "function") {
            var v = performance;
            a.unstable_now = function () {
                return v.now()
            }
        } else {
            var N = Date,
                k = N.now();
            a.unstable_now = function () {
                return N.now() - k
            }
        }
        var b = [],
            M = [],
            $ = 1,
            H = null,
            W = 3,
            ee = !1,
            le = !1,
            D = !1,
            O = typeof setTimeout == "function" ? setTimeout : null,
            se = typeof clearTimeout == "function" ? clearTimeout : null,
            fe = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

        function Ee(R) {
            for (var U = u(M); U !== null;) {
                if (U.callback === null) w(M);
                else if (U.startTime <= R) w(M), U.sortIndex = U.expirationTime, p(b, U);
                else break;
                U = u(M)
            }
        }

        function ae(R) {
            if (D = !1, Ee(R), !le)
                if (u(b) !== null) le = !0, be(Pe);
                else {
                    var U = u(M);
                    U !== null && pe(ae, U.startTime - R)
                }
        }

        function Pe(R, U) {
            le = !1, D && (D = !1, se(ue), ue = -1), ee = !0;
            var A = W;
            try {
                for (Ee(U), H = u(b); H !== null && (!(H.expirationTime > U) || R && !dt());) {
                    var h = H.callback;
                    if (typeof h == "function") {
                        H.callback = null, W = H.priorityLevel;
                        var j = h(H.expirationTime <= U);
                        U = a.unstable_now(), typeof j == "function" ? H.callback = j : H === u(b) && w(b), Ee(U)
                    } else w(b);
                    H = u(b)
                }
                if (H !== null) var Y = !0;
                else {
                    var Z = u(M);
                    Z !== null && pe(ae, Z.startTime - U), Y = !1
                }
                return Y
            } finally {
                H = null, W = A, ee = !1
            }
        }
        var je = !1,
            G = null,
            ue = -1,
            Fe = 5,
            Je = -1;

        function dt() {
            return !(a.unstable_now() - Je < Fe)
        }

        function J() {
            if (G !== null) {
                var R = a.unstable_now();
                Je = R;
                var U = !0;
                try {
                    U = G(!0, R)
                } finally {
                    U ? Me() : (je = !1, G = null)
                }
            } else je = !1
        }
        var Me;
        if (typeof fe == "function") Me = function () {
            fe(J)
        };
        else if (typeof MessageChannel < "u") {
            var De = new MessageChannel,
                qe = De.port2;
            De.port1.onmessage = J, Me = function () {
                qe.postMessage(null)
            }
        } else Me = function () {
            O(J, 0)
        };

        function be(R) {
            G = R, je || (je = !0, Me())
        }

        function pe(R, U) {
            ue = O(function () {
                R(a.unstable_now())
            }, U)
        }
        a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function (R) {
            R.callback = null
        }, a.unstable_continueExecution = function () {
            le || ee || (le = !0, be(Pe))
        }, a.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Fe = 0 < R ? Math.floor(1e3 / R) : 5
        }, a.unstable_getCurrentPriorityLevel = function () {
            return W
        }, a.unstable_getFirstCallbackNode = function () {
            return u(b)
        }, a.unstable_next = function (R) {
            switch (W) {
                case 1:
                case 2:
                case 3:
                    var U = 3;
                    break;
                default:
                    U = W
            }
            var A = W;
            W = U;
            try {
                return R()
            } finally {
                W = A
            }
        }, a.unstable_pauseExecution = function () {}, a.unstable_requestPaint = function () {}, a.unstable_runWithPriority = function (R, U) {
            switch (R) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    R = 3
            }
            var A = W;
            W = R;
            try {
                return U()
            } finally {
                W = A
            }
        }, a.unstable_scheduleCallback = function (R, U, A) {
            var h = a.unstable_now();
            switch (typeof A == "object" && A !== null ? (A = A.delay, A = typeof A == "number" && 0 < A ? h + A : h) : A = h, R) {
                case 1:
                    var j = -1;
                    break;
                case 2:
                    j = 250;
                    break;
                case 5:
                    j = 1073741823;
                    break;
                case 4:
                    j = 1e4;
                    break;
                default:
                    j = 5e3
            }
            return j = A + j, R = {
                id: $++,
                callback: U,
                priorityLevel: R,
                startTime: A,
                expirationTime: j,
                sortIndex: -1
            }, A > h ? (R.sortIndex = A, p(M, R), u(b) === null && R === u(M) && (D ? (se(ue), ue = -1) : D = !0, pe(ae, A - h))) : (R.sortIndex = j, p(b, R), le || ee || (le = !0, be(Pe))), R
        }, a.unstable_shouldYield = dt, a.unstable_wrapCallback = function (R) {
            var U = W;
            return function () {
                var A = W;
                W = U;
                try {
                    return R.apply(this, arguments)
                } finally {
                    W = A
                }
            }
        }
    }($i)), $i
}
var Gu;

function wf() {
    return Gu || (Gu = 1, Ui.exports = xf()), Ui.exports
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ku;

function kf() {
    if (Ku) return Ze;
    Ku = 1;
    var a = Vi(),
        p = wf();

    function u(e) {
        for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    var w = new Set,
        y = {};

    function v(e, t) {
        N(e, t), N(e + "Capture", t)
    }

    function N(e, t) {
        for (y[e] = t, e = 0; e < t.length; e++) w.add(t[e])
    }
    var k = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        b = Object.prototype.hasOwnProperty,
        M = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
        $ = {},
        H = {};

    function W(e) {
        return b.call(H, e) ? !0 : b.call($, e) ? !1 : M.test(e) ? H[e] = !0 : ($[e] = !0, !1)
    }

    function ee(e, t, n, r) {
        if (n !== null && n.type === 0) return !1;
        switch (typeof t) {
            case "function":
            case "symbol":
                return !0;
            case "boolean":
                return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
            default:
                return !1
        }
    }

    function le(e, t, n, r) {
        if (t === null || typeof t > "u" || ee(e, t, n, r)) return !0;
        if (r) return !1;
        if (n !== null) switch (n.type) {
            case 3:
                return !t;
            case 4:
                return t === !1;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
        }
        return !1
    }

    function D(e, t, n, r, l, o, i) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i
    }
    var O = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
        O[e] = new D(e, 0, !1, e, null, !1, !1)
    }), [
        ["acceptCharset", "accept-charset"],
        ["className", "class"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"]
    ].forEach(function (e) {
        var t = e[0];
        O[t] = new D(t, 1, !1, e[1], null, !1, !1)
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
        O[e] = new D(e, 2, !1, e.toLowerCase(), null, !1, !1)
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
        O[e] = new D(e, 2, !1, e, null, !1, !1)
    }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
        O[e] = new D(e, 3, !1, e.toLowerCase(), null, !1, !1)
    }), ["checked", "multiple", "muted", "selected"].forEach(function (e) {
        O[e] = new D(e, 3, !0, e, null, !1, !1)
    }), ["capture", "download"].forEach(function (e) {
        O[e] = new D(e, 4, !1, e, null, !1, !1)
    }), ["cols", "rows", "size", "span"].forEach(function (e) {
        O[e] = new D(e, 6, !1, e, null, !1, !1)
    }), ["rowSpan", "start"].forEach(function (e) {
        O[e] = new D(e, 5, !1, e.toLowerCase(), null, !1, !1)
    });
    var se = /[\-:]([a-z])/g;

    function fe(e) {
        return e[1].toUpperCase()
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
        var t = e.replace(se, fe);
        O[t] = new D(t, 1, !1, e, null, !1, !1)
    }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
        var t = e.replace(se, fe);
        O[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
    }), ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
        var t = e.replace(se, fe);
        O[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
    }), ["tabIndex", "crossOrigin"].forEach(function (e) {
        O[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1)
    }), O.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function (e) {
        O[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0)
    });

    function Ee(e, t, n, r) {
        var l = O.hasOwnProperty(t) ? O[t] : null;
        (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (le(t, n, l, r) && (n = null), r || l === null ? W(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }
    var ae = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
        Pe = Symbol.for("react.element"),
        je = Symbol.for("react.portal"),
        G = Symbol.for("react.fragment"),
        ue = Symbol.for("react.strict_mode"),
        Fe = Symbol.for("react.profiler"),
        Je = Symbol.for("react.provider"),
        dt = Symbol.for("react.context"),
        J = Symbol.for("react.forward_ref"),
        Me = Symbol.for("react.suspense"),
        De = Symbol.for("react.suspense_list"),
        qe = Symbol.for("react.memo"),
        be = Symbol.for("react.lazy"),
        pe = Symbol.for("react.offscreen"),
        R = Symbol.iterator;

    function U(e) {
        return e === null || typeof e != "object" ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null)
    }
    var A = Object.assign,
        h;

    function j(e) {
        if (h === void 0) try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            h = t && t[1] || ""
        }
        return `
` + h + e
    }
    var Y = !1;

    function Z(e, t) {
        if (!e || Y) return "";
        Y = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t)
                if (t = function () {
                        throw Error()
                    }, Object.defineProperty(t.prototype, "props", {
                        set: function () {
                            throw Error()
                        }
                    }), typeof Reflect == "object" && Reflect.construct) {
                    try {
                        Reflect.construct(t, [])
                    } catch (x) {
                        var r = x
                    }
                    Reflect.construct(e, [], t)
                } else {
                    try {
                        t.call()
                    } catch (x) {
                        r = x
                    }
                    e.call(t.prototype)
                }
            else {
                try {
                    throw Error()
                } catch (x) {
                    r = x
                }
                e()
            }
        } catch (x) {
            if (x && r && typeof x.stack == "string") {
                for (var l = x.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, c = o.length - 1; 1 <= i && 0 <= c && l[i] !== o[c];) c--;
                for (; 1 <= i && 0 <= c; i--, c--)
                    if (l[i] !== o[c]) {
                        if (i !== 1 || c !== 1)
                            do
                                if (i--, c--, 0 > c || l[i] !== o[c]) {
                                    var d = `
` + l[i].replace(" at new ", " at ");
                                    return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), d
                                } while (1 <= i && 0 <= c);
                        break
                    }
            }
        } finally {
            Y = !1, Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : "") ? j(e) : ""
    }

    function te(e) {
        switch (e.tag) {
            case 5:
                return j(e.type);
            case 16:
                return j("Lazy");
            case 13:
                return j("Suspense");
            case 19:
                return j("SuspenseList");
            case 0:
            case 2:
            case 15:
                return e = Z(e.type, !1), e;
            case 11:
                return e = Z(e.type.render, !1), e;
            case 1:
                return e = Z(e.type, !0), e;
            default:
                return ""
        }
    }

    function ne(e) {
        if (e == null) return null;
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
        switch (e) {
            case G:
                return "Fragment";
            case je:
                return "Portal";
            case Fe:
                return "Profiler";
            case ue:
                return "StrictMode";
            case Me:
                return "Suspense";
            case De:
                return "SuspenseList"
        }
        if (typeof e == "object") switch (e.$$typeof) {
            case dt:
                return (e.displayName || "Context") + ".Consumer";
            case Je:
                return (e._context.displayName || "Context") + ".Provider";
            case J:
                var t = e.render;
                return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
            case qe:
                return t = e.displayName || null, t !== null ? t : ne(e.type) || "Memo";
            case be:
                t = e._payload, e = e._init;
                try {
                    return ne(e(t))
                } catch {}
        }
        return null
    }

    function ce(e) {
        var t = e.type;
        switch (e.tag) {
            case 24:
                return "Cache";
            case 9:
                return (t.displayName || "Context") + ".Consumer";
            case 10:
                return (t._context.displayName || "Context") + ".Provider";
            case 18:
                return "DehydratedFragment";
            case 11:
                return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
            case 7:
                return "Fragment";
            case 5:
                return t;
            case 4:
                return "Portal";
            case 3:
                return "Root";
            case 6:
                return "Text";
            case 16:
                return ne(t);
            case 8:
                return t === ue ? "StrictMode" : "Mode";
            case 22:
                return "Offscreen";
            case 12:
                return "Profiler";
            case 21:
                return "Scope";
            case 13:
                return "Suspense";
            case 19:
                return "SuspenseList";
            case 25:
                return "TracingMarker";
            case 1:
            case 0:
            case 17:
            case 2:
            case 14:
            case 15:
                if (typeof t == "function") return t.displayName || t.name || null;
                if (typeof t == "string") return t
        }
        return null
    }

    function oe(e) {
        switch (typeof e) {
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return e;
            case "object":
                return e;
            default:
                return ""
        }
    }

    function ve(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }

    function et(e) {
        var t = ve(e) ? "checked" : "value",
            n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
            r = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var l = n.get,
                o = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function () {
                    return l.call(this)
                },
                set: function (i) {
                    r = "" + i, o.call(this, i)
                }
            }), Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }), {
                getValue: function () {
                    return r
                },
                setValue: function (i) {
                    r = "" + i
                },
                stopTracking: function () {
                    e._valueTracker = null, delete e[t]
                }
            }
        }
    }

    function Ar(e) {
        e._valueTracker || (e._valueTracker = et(e))
    }

    function Ki(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(),
            r = "";
        return e && (r = ve(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
    }

    function zr(e) {
        if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }

    function Bl(e, t) {
        var n = t.checked;
        return A({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        })
    }

    function Yi(e, t) {
        var n = t.defaultValue == null ? "" : t.defaultValue,
            r = t.checked != null ? t.checked : t.defaultChecked;
        n = oe(t.value != null ? t.value : n), e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        }
    }

    function Xi(e, t) {
        t = t.checked, t != null && Ee(e, "checked", t, !1)
    }

    function Vl(e, t) {
        Xi(e, t);
        var n = oe(t.value),
            r = t.type;
        if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
        else if (r === "submit" || r === "reset") {
            e.removeAttribute("value");
            return
        }
        t.hasOwnProperty("value") ? Wl(e, t.type, n) : t.hasOwnProperty("defaultValue") && Wl(e, t.type, oe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }

    function Zi(e, t, n) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var r = t.type;
            if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
            t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
        }
        n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
    }

    function Wl(e, t, n) {
        (t !== "number" || zr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
    }
    var Bn = Array.isArray;

    function mn(e, t, n, r) {
        if (e = e.options, t) {
            t = {};
            for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
            for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + oe(n), t = null, l = 0; l < e.length; l++) {
                if (e[l].value === n) {
                    e[l].selected = !0, r && (e[l].defaultSelected = !0);
                    return
                }
                t !== null || e[l].disabled || (t = e[l])
            }
            t !== null && (t.selected = !0)
        }
    }

    function Ql(e, t) {
        if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
        return A({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: "" + e._wrapperState.initialValue
        })
    }

    function Ji(e, t) {
        var n = t.value;
        if (n == null) {
            if (n = t.children, t = t.defaultValue, n != null) {
                if (t != null) throw Error(u(92));
                if (Bn(n)) {
                    if (1 < n.length) throw Error(u(93));
                    n = n[0]
                }
                t = n
            }
            t == null && (t = ""), n = t
        }
        e._wrapperState = {
            initialValue: oe(n)
        }
    }

    function qi(e, t) {
        var n = oe(t.value),
            r = oe(t.defaultValue);
        n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
    }

    function es(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
    }

    function ts(e) {
        switch (e) {
            case "svg":
                return "http://www.w3.org/2000/svg";
            case "math":
                return "http://www.w3.org/1998/Math/MathML";
            default:
                return "http://www.w3.org/1999/xhtml"
        }
    }

    function Gl(e, t) {
        return e == null || e === "http://www.w3.org/1999/xhtml" ? ts(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
    }
    var Lr, ns = function (e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, l)
            })
        } : e
    }(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
        else {
            for (Lr = Lr || document.createElement("div"), Lr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Lr.firstChild; e.firstChild;) e.removeChild(e.firstChild);
            for (; t.firstChild;) e.appendChild(t.firstChild)
        }
    });

    function Vn(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var Wn = {
            animationIterationCount: !0,
            aspectRatio: !0,
            borderImageOutset: !0,
            borderImageSlice: !0,
            borderImageWidth: !0,
            boxFlex: !0,
            boxFlexGroup: !0,
            boxOrdinalGroup: !0,
            columnCount: !0,
            columns: !0,
            flex: !0,
            flexGrow: !0,
            flexPositive: !0,
            flexShrink: !0,
            flexNegative: !0,
            flexOrder: !0,
            gridArea: !0,
            gridRow: !0,
            gridRowEnd: !0,
            gridRowSpan: !0,
            gridRowStart: !0,
            gridColumn: !0,
            gridColumnEnd: !0,
            gridColumnSpan: !0,
            gridColumnStart: !0,
            fontWeight: !0,
            lineClamp: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            tabSize: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0,
            fillOpacity: !0,
            floodOpacity: !0,
            stopOpacity: !0,
            strokeDasharray: !0,
            strokeDashoffset: !0,
            strokeMiterlimit: !0,
            strokeOpacity: !0,
            strokeWidth: !0
        },
        vc = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Wn).forEach(function (e) {
        vc.forEach(function (t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1), Wn[t] = Wn[e]
        })
    });

    function rs(e, t, n) {
        return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Wn.hasOwnProperty(e) && Wn[e] ? ("" + t).trim() : t + "px"
    }

    function ls(e, t) {
        e = e.style;
        for (var n in t)
            if (t.hasOwnProperty(n)) {
                var r = n.indexOf("--") === 0,
                    l = rs(n, t[n], r);
                n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l
            }
    }
    var yc = A({
        menuitem: !0
    }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });

    function Kl(e, t) {
        if (t) {
            if (yc[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null) throw Error(u(60));
                if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61))
            }
            if (t.style != null && typeof t.style != "object") throw Error(u(62))
        }
    }

    function Yl(e, t) {
        if (e.indexOf("-") === -1) return typeof t.is == "string";
        switch (e) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
        }
    }
    var Xl = null;

    function Zl(e) {
        return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
    }
    var Jl = null,
        gn = null,
        vn = null;

    function os(e) {
        if (e = pr(e)) {
            if (typeof Jl != "function") throw Error(u(280));
            var t = e.stateNode;
            t && (t = nl(t), Jl(e.stateNode, e.type, t))
        }
    }

    function is(e) {
        gn ? vn ? vn.push(e) : vn = [e] : gn = e
    }

    function ss() {
        if (gn) {
            var e = gn,
                t = vn;
            if (vn = gn = null, os(e), t)
                for (e = 0; e < t.length; e++) os(t[e])
        }
    }

    function as(e, t) {
        return e(t)
    }

    function us() {}
    var ql = !1;

    function cs(e, t, n) {
        if (ql) return e(t, n);
        ql = !0;
        try {
            return as(e, t, n)
        } finally {
            ql = !1, (gn !== null || vn !== null) && (us(), ss())
        }
    }

    function Qn(e, t) {
        var n = e.stateNode;
        if (n === null) return null;
        var r = nl(n);
        if (r === null) return null;
        n = r[t];
        e: switch (t) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
                break e;
            default:
                e = !1
        }
        if (e) return null;
        if (n && typeof n != "function") throw Error(u(231, t, typeof n));
        return n
    }
    var eo = !1;
    if (k) try {
        var Gn = {};
        Object.defineProperty(Gn, "passive", {
            get: function () {
                eo = !0
            }
        }), window.addEventListener("test", Gn, Gn), window.removeEventListener("test", Gn, Gn)
    } catch {
        eo = !1
    }

    function xc(e, t, n, r, l, o, i, c, d) {
        var x = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, x)
        } catch (C) {
            this.onError(C)
        }
    }
    var Kn = !1,
        Fr = null,
        Tr = !1,
        to = null,
        wc = {
            onError: function (e) {
                Kn = !0, Fr = e
            }
        };

    function kc(e, t, n, r, l, o, i, c, d) {
        Kn = !1, Fr = null, xc.apply(wc, arguments)
    }

    function Nc(e, t, n, r, l, o, i, c, d) {
        if (kc.apply(this, arguments), Kn) {
            if (Kn) {
                var x = Fr;
                Kn = !1, Fr = null
            } else throw Error(u(198));
            Tr || (Tr = !0, to = x)
        }
    }

    function tn(e) {
        var t = e,
            n = e;
        if (e.alternate)
            for (; t.return;) t = t.return;
        else {
            e = t;
            do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
        }
        return t.tag === 3 ? n : null
    }

    function ds(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
        }
        return null
    }

    function fs(e) {
        if (tn(e) !== e) throw Error(u(188))
    }

    function Sc(e) {
        var t = e.alternate;
        if (!t) {
            if (t = tn(e), t === null) throw Error(u(188));
            return t !== e ? null : e
        }
        for (var n = e, r = t;;) {
            var l = n.return;
            if (l === null) break;
            var o = l.alternate;
            if (o === null) {
                if (r = l.return, r !== null) {
                    n = r;
                    continue
                }
                break
            }
            if (l.child === o.child) {
                for (o = l.child; o;) {
                    if (o === n) return fs(l), e;
                    if (o === r) return fs(l), t;
                    o = o.sibling
                }
                throw Error(u(188))
            }
            if (n.return !== r.return) n = l, r = o;
            else {
                for (var i = !1, c = l.child; c;) {
                    if (c === n) {
                        i = !0, n = l, r = o;
                        break
                    }
                    if (c === r) {
                        i = !0, r = l, n = o;
                        break
                    }
                    c = c.sibling
                }
                if (!i) {
                    for (c = o.child; c;) {
                        if (c === n) {
                            i = !0, n = o, r = l;
                            break
                        }
                        if (c === r) {
                            i = !0, r = o, n = l;
                            break
                        }
                        c = c.sibling
                    }
                    if (!i) throw Error(u(189))
                }
            }
            if (n.alternate !== r) throw Error(u(190))
        }
        if (n.tag !== 3) throw Error(u(188));
        return n.stateNode.current === n ? e : t
    }

    function ps(e) {
        return e = Sc(e), e !== null ? hs(e) : null
    }

    function hs(e) {
        if (e.tag === 5 || e.tag === 6) return e;
        for (e = e.child; e !== null;) {
            var t = hs(e);
            if (t !== null) return t;
            e = e.sibling
        }
        return null
    }
    var ms = p.unstable_scheduleCallback,
        gs = p.unstable_cancelCallback,
        jc = p.unstable_shouldYield,
        Cc = p.unstable_requestPaint,
        Ne = p.unstable_now,
        Ec = p.unstable_getCurrentPriorityLevel,
        no = p.unstable_ImmediatePriority,
        vs = p.unstable_UserBlockingPriority,
        Ir = p.unstable_NormalPriority,
        bc = p.unstable_LowPriority,
        ys = p.unstable_IdlePriority,
        Mr = null,
        xt = null;

    function _c(e) {
        if (xt && typeof xt.onCommitFiberRoot == "function") try {
            xt.onCommitFiberRoot(Mr, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
    }
    var ft = Math.clz32 ? Math.clz32 : Ac,
        Rc = Math.log,
        Pc = Math.LN2;

    function Ac(e) {
        return e >>>= 0, e === 0 ? 32 : 31 - (Rc(e) / Pc | 0) | 0
    }
    var Dr = 64,
        Or = 4194304;

    function Yn(e) {
        switch (e & -e) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return e & 4194240;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                return e & 130023424;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 1073741824;
            default:
                return e
        }
    }

    function Ur(e, t) {
        var n = e.pendingLanes;
        if (n === 0) return 0;
        var r = 0,
            l = e.suspendedLanes,
            o = e.pingedLanes,
            i = n & 268435455;
        if (i !== 0) {
            var c = i & ~l;
            c !== 0 ? r = Yn(c) : (o &= i, o !== 0 && (r = Yn(o)))
        } else i = n & ~l, i !== 0 ? r = Yn(i) : o !== 0 && (r = Yn(o));
        if (r === 0) return 0;
        if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
        if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
            for (e = e.entanglements, t &= r; 0 < t;) n = 31 - ft(t), l = 1 << n, r |= e[n], t &= ~l;
        return r
    }

    function zc(e, t) {
        switch (e) {
            case 1:
            case 2:
            case 4:
                return t + 250;
            case 8:
            case 16:
            case 32:
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                return -1;
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }

    function Lc(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o;) {
            var i = 31 - ft(o),
                c = 1 << i,
                d = l[i];
            d === -1 ? (!(c & n) || c & r) && (l[i] = zc(c, t)) : d <= t && (e.expiredLanes |= c), o &= ~c
        }
    }

    function ro(e) {
        return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    }

    function xs() {
        var e = Dr;
        return Dr <<= 1, !(Dr & 4194240) && (Dr = 64), e
    }

    function lo(e) {
        for (var t = [], n = 0; 31 > n; n++) t.push(e);
        return t
    }

    function Xn(e, t, n) {
        e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ft(t), e[t] = n
    }

    function Fc(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
        var r = e.eventTimes;
        for (e = e.expirationTimes; 0 < n;) {
            var l = 31 - ft(n),
                o = 1 << l;
            t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o
        }
    }

    function oo(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n;) {
            var r = 31 - ft(n),
                l = 1 << r;
            l & t | e[r] & t && (e[r] |= t), n &= ~l
        }
    }
    var ie = 0;

    function ws(e) {
        return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
    }
    var ks, io, Ns, Ss, js, so = !1,
        $r = [],
        Lt = null,
        Ft = null,
        Tt = null,
        Zn = new Map,
        Jn = new Map,
        It = [],
        Tc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

    function Cs(e, t) {
        switch (e) {
            case "focusin":
            case "focusout":
                Lt = null;
                break;
            case "dragenter":
            case "dragleave":
                Ft = null;
                break;
            case "mouseover":
            case "mouseout":
                Tt = null;
                break;
            case "pointerover":
            case "pointerout":
                Zn.delete(t.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                Jn.delete(t.pointerId)
        }
    }

    function qn(e, t, n, r, l, o) {
        return e === null || e.nativeEvent !== o ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: o,
            targetContainers: [l]
        }, t !== null && (t = pr(t), t !== null && io(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e)
    }

    function Ic(e, t, n, r, l) {
        switch (t) {
            case "focusin":
                return Lt = qn(Lt, e, t, n, r, l), !0;
            case "dragenter":
                return Ft = qn(Ft, e, t, n, r, l), !0;
            case "mouseover":
                return Tt = qn(Tt, e, t, n, r, l), !0;
            case "pointerover":
                var o = l.pointerId;
                return Zn.set(o, qn(Zn.get(o) || null, e, t, n, r, l)), !0;
            case "gotpointercapture":
                return o = l.pointerId, Jn.set(o, qn(Jn.get(o) || null, e, t, n, r, l)), !0
        }
        return !1
    }

    function Es(e) {
        var t = nn(e.target);
        if (t !== null) {
            var n = tn(t);
            if (n !== null) {
                if (t = n.tag, t === 13) {
                    if (t = ds(n), t !== null) {
                        e.blockedOn = t, js(e.priority, function () {
                            Ns(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }

    function Hr(e) {
        if (e.blockedOn !== null) return !1;
        for (var t = e.targetContainers; 0 < t.length;) {
            var n = uo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var r = new n.constructor(n.type, n);
                Xl = r, n.target.dispatchEvent(r), Xl = null
            } else return t = pr(n), t !== null && io(t), e.blockedOn = n, !1;
            t.shift()
        }
        return !0
    }

    function bs(e, t, n) {
        Hr(e) && n.delete(t)
    }

    function Mc() {
        so = !1, Lt !== null && Hr(Lt) && (Lt = null), Ft !== null && Hr(Ft) && (Ft = null), Tt !== null && Hr(Tt) && (Tt = null), Zn.forEach(bs), Jn.forEach(bs)
    }

    function er(e, t) {
        e.blockedOn === t && (e.blockedOn = null, so || (so = !0, p.unstable_scheduleCallback(p.unstable_NormalPriority, Mc)))
    }

    function tr(e) {
        function t(l) {
            return er(l, e)
        }
        if (0 < $r.length) {
            er($r[0], e);
            for (var n = 1; n < $r.length; n++) {
                var r = $r[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
        }
        for (Lt !== null && er(Lt, e), Ft !== null && er(Ft, e), Tt !== null && er(Tt, e), Zn.forEach(t), Jn.forEach(t), n = 0; n < It.length; n++) r = It[n], r.blockedOn === e && (r.blockedOn = null);
        for (; 0 < It.length && (n = It[0], n.blockedOn === null);) Es(n), n.blockedOn === null && It.shift()
    }
    var yn = ae.ReactCurrentBatchConfig,
        Br = !0;

    function Dc(e, t, n, r) {
        var l = ie,
            o = yn.transition;
        yn.transition = null;
        try {
            ie = 1, ao(e, t, n, r)
        } finally {
            ie = l, yn.transition = o
        }
    }

    function Oc(e, t, n, r) {
        var l = ie,
            o = yn.transition;
        yn.transition = null;
        try {
            ie = 4, ao(e, t, n, r)
        } finally {
            ie = l, yn.transition = o
        }
    }

    function ao(e, t, n, r) {
        if (Br) {
            var l = uo(e, t, n, r);
            if (l === null) bo(e, t, r, Vr, n), Cs(e, r);
            else if (Ic(l, e, t, n, r)) r.stopPropagation();
            else if (Cs(e, r), t & 4 && -1 < Tc.indexOf(e)) {
                for (; l !== null;) {
                    var o = pr(l);
                    if (o !== null && ks(o), o = uo(e, t, n, r), o === null && bo(e, t, r, Vr, n), o === l) break;
                    l = o
                }
                l !== null && r.stopPropagation()
            } else bo(e, t, r, null, n)
        }
    }
    var Vr = null;

    function uo(e, t, n, r) {
        if (Vr = null, e = Zl(r), e = nn(e), e !== null)
            if (t = tn(e), t === null) e = null;
            else if (n = t.tag, n === 13) {
            if (e = ds(t), e !== null) return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else t !== e && (e = null);
        return Vr = e, null
    }

    function _s(e) {
        switch (e) {
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 1;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "toggle":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 4;
            case "message":
                switch (Ec()) {
                    case no:
                        return 1;
                    case vs:
                        return 4;
                    case Ir:
                    case bc:
                        return 16;
                    case ys:
                        return 536870912;
                    default:
                        return 16
                }
                default:
                    return 16
        }
    }
    var Mt = null,
        co = null,
        Wr = null;

    function Rs() {
        if (Wr) return Wr;
        var e, t = co,
            n = t.length,
            r, l = "value" in Mt ? Mt.value : Mt.textContent,
            o = l.length;
        for (e = 0; e < n && t[e] === l[e]; e++);
        var i = n - e;
        for (r = 1; r <= i && t[n - r] === l[o - r]; r++);
        return Wr = l.slice(e, 1 < r ? 1 - r : void 0)
    }

    function Qr(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
    }

    function Gr() {
        return !0
    }

    function Ps() {
        return !1
    }

    function tt(e) {
        function t(n, r, l, o, i) {
            this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
            for (var c in e) e.hasOwnProperty(c) && (n = e[c], this[c] = n ? n(o) : o[c]);
            return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Gr : Ps, this.isPropagationStopped = Ps, this
        }
        return A(t.prototype, {
            preventDefault: function () {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Gr)
            },
            stopPropagation: function () {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Gr)
            },
            persist: function () {},
            isPersistent: Gr
        }), t
    }
    var xn = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function (e) {
                return e.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        fo = tt(xn),
        nr = A({}, xn, {
            view: 0,
            detail: 0
        }),
        Uc = tt(nr),
        po, ho, rr, Kr = A({}, nr, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: go,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
                return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
            },
            movementX: function (e) {
                return "movementX" in e ? e.movementX : (e !== rr && (rr && e.type === "mousemove" ? (po = e.screenX - rr.screenX, ho = e.screenY - rr.screenY) : ho = po = 0, rr = e), po)
            },
            movementY: function (e) {
                return "movementY" in e ? e.movementY : ho
            }
        }),
        As = tt(Kr),
        $c = A({}, Kr, {
            dataTransfer: 0
        }),
        Hc = tt($c),
        Bc = A({}, nr, {
            relatedTarget: 0
        }),
        mo = tt(Bc),
        Vc = A({}, xn, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        Wc = tt(Vc),
        Qc = A({}, xn, {
            clipboardData: function (e) {
                return "clipboardData" in e ? e.clipboardData : window.clipboardData
            }
        }),
        Gc = tt(Qc),
        Kc = A({}, xn, {
            data: 0
        }),
        zs = tt(Kc),
        Yc = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        },
        Xc = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        },
        Zc = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function Jc(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = Zc[e]) ? !!t[e] : !1
    }

    function go() {
        return Jc
    }
    var qc = A({}, nr, {
            key: function (e) {
                if (e.key) {
                    var t = Yc[e.key] || e.key;
                    if (t !== "Unidentified") return t
                }
                return e.type === "keypress" ? (e = Qr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xc[e.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: go,
            charCode: function (e) {
                return e.type === "keypress" ? Qr(e) : 0
            },
            keyCode: function (e) {
                return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
            },
            which: function (e) {
                return e.type === "keypress" ? Qr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
            }
        }),
        ed = tt(qc),
        td = A({}, Kr, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        }),
        Ls = tt(td),
        nd = A({}, nr, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: go
        }),
        rd = tt(nd),
        ld = A({}, xn, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        od = tt(ld),
        id = A({}, Kr, {
            deltaX: function (e) {
                return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
            },
            deltaY: function (e) {
                return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        sd = tt(id),
        ad = [9, 13, 27, 32],
        vo = k && "CompositionEvent" in window,
        lr = null;
    k && "documentMode" in document && (lr = document.documentMode);
    var ud = k && "TextEvent" in window && !lr,
        Fs = k && (!vo || lr && 8 < lr && 11 >= lr),
        Ts = " ",
        Is = !1;

    function Ms(e, t) {
        switch (e) {
            case "keyup":
                return ad.indexOf(t.keyCode) !== -1;
            case "keydown":
                return t.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function Ds(e) {
        return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
    }
    var wn = !1;

    function cd(e, t) {
        switch (e) {
            case "compositionend":
                return Ds(t);
            case "keypress":
                return t.which !== 32 ? null : (Is = !0, Ts);
            case "textInput":
                return e = t.data, e === Ts && Is ? null : e;
            default:
                return null
        }
    }

    function dd(e, t) {
        if (wn) return e === "compositionend" || !vo && Ms(e, t) ? (e = Rs(), Wr = co = Mt = null, wn = !1, e) : null;
        switch (e) {
            case "paste":
                return null;
            case "keypress":
                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length) return t.char;
                    if (t.which) return String.fromCharCode(t.which)
                }
                return null;
            case "compositionend":
                return Fs && t.locale !== "ko" ? null : t.data;
            default:
                return null
        }
    }
    var fd = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };

    function Os(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!fd[e.type] : t === "textarea"
    }

    function Us(e, t, n, r) {
        is(r), t = qr(t, "onChange"), 0 < t.length && (n = new fo("onChange", "change", null, n, r), e.push({
            event: n,
            listeners: t
        }))
    }
    var or = null,
        ir = null;

    function pd(e) {
        la(e, 0)
    }

    function Yr(e) {
        var t = Cn(e);
        if (Ki(t)) return e
    }

    function hd(e, t) {
        if (e === "change") return t
    }
    var $s = !1;
    if (k) {
        var yo;
        if (k) {
            var xo = "oninput" in document;
            if (!xo) {
                var Hs = document.createElement("div");
                Hs.setAttribute("oninput", "return;"), xo = typeof Hs.oninput == "function"
            }
            yo = xo
        } else yo = !1;
        $s = yo && (!document.documentMode || 9 < document.documentMode)
    }

    function Bs() {
        or && (or.detachEvent("onpropertychange", Vs), ir = or = null)
    }

    function Vs(e) {
        if (e.propertyName === "value" && Yr(ir)) {
            var t = [];
            Us(t, ir, e, Zl(e)), cs(pd, t)
        }
    }

    function md(e, t, n) {
        e === "focusin" ? (Bs(), or = t, ir = n, or.attachEvent("onpropertychange", Vs)) : e === "focusout" && Bs()
    }

    function gd(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown") return Yr(ir)
    }

    function vd(e, t) {
        if (e === "click") return Yr(t)
    }

    function yd(e, t) {
        if (e === "input" || e === "change") return Yr(t)
    }

    function xd(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var pt = typeof Object.is == "function" ? Object.is : xd;

    function sr(e, t) {
        if (pt(e, t)) return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
        var n = Object.keys(e),
            r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
            var l = n[r];
            if (!b.call(t, l) || !pt(e[l], t[l])) return !1
        }
        return !0
    }

    function Ws(e) {
        for (; e && e.firstChild;) e = e.firstChild;
        return e
    }

    function Qs(e, t) {
        var n = Ws(e);
        e = 0;
        for (var r; n;) {
            if (n.nodeType === 3) {
                if (r = e + n.textContent.length, e <= t && r >= t) return {
                    node: n,
                    offset: t - e
                };
                e = r
            }
            e: {
                for (; n;) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Ws(n)
        }
    }

    function Gs(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Gs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function Ks() {
        for (var e = window, t = zr(); t instanceof e.HTMLIFrameElement;) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n) e = t.contentWindow;
            else break;
            t = zr(e.document)
        }
        return t
    }

    function wo(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }

    function wd(e) {
        var t = Ks(),
            n = e.focusedElem,
            r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && Gs(n.ownerDocument.documentElement, n)) {
            if (r !== null && wo(n)) {
                if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
                else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                    e = e.getSelection();
                    var l = n.textContent.length,
                        o = Math.min(r.start, l);
                    r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Qs(n, o);
                    var i = Qs(n, r);
                    l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)))
                }
            }
            for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
            for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
        }
    }
    var kd = k && "documentMode" in document && 11 >= document.documentMode,
        kn = null,
        ko = null,
        ar = null,
        No = !1;

    function Ys(e, t, n) {
        var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        No || kn == null || kn !== zr(r) || (r = kn, "selectionStart" in r && wo(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }), ar && sr(ar, r) || (ar = r, r = qr(ko, "onSelect"), 0 < r.length && (t = new fo("onSelect", "select", null, t, n), e.push({
            event: t,
            listeners: r
        }), t.target = kn)))
    }

    function Xr(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
    }
    var Nn = {
            animationend: Xr("Animation", "AnimationEnd"),
            animationiteration: Xr("Animation", "AnimationIteration"),
            animationstart: Xr("Animation", "AnimationStart"),
            transitionend: Xr("Transition", "TransitionEnd")
        },
        So = {},
        Xs = {};
    k && (Xs = document.createElement("div").style, "AnimationEvent" in window || (delete Nn.animationend.animation, delete Nn.animationiteration.animation, delete Nn.animationstart.animation), "TransitionEvent" in window || delete Nn.transitionend.transition);

    function Zr(e) {
        if (So[e]) return So[e];
        if (!Nn[e]) return e;
        var t = Nn[e],
            n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Xs) return So[e] = t[n];
        return e
    }
    var Zs = Zr("animationend"),
        Js = Zr("animationiteration"),
        qs = Zr("animationstart"),
        ea = Zr("transitionend"),
        ta = new Map,
        na = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

    function Dt(e, t) {
        ta.set(e, t), v(t, [e])
    }
    for (var jo = 0; jo < na.length; jo++) {
        var Co = na[jo],
            Nd = Co.toLowerCase(),
            Sd = Co[0].toUpperCase() + Co.slice(1);
        Dt(Nd, "on" + Sd)
    }
    Dt(Zs, "onAnimationEnd"), Dt(Js, "onAnimationIteration"), Dt(qs, "onAnimationStart"), Dt("dblclick", "onDoubleClick"), Dt("focusin", "onFocus"), Dt("focusout", "onBlur"), Dt(ea, "onTransitionEnd"), N("onMouseEnter", ["mouseout", "mouseover"]), N("onMouseLeave", ["mouseout", "mouseover"]), N("onPointerEnter", ["pointerout", "pointerover"]), N("onPointerLeave", ["pointerout", "pointerover"]), v("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), v("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), v("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), v("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var ur = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        jd = new Set("cancel close invalid load scroll toggle".split(" ").concat(ur));

    function ra(e, t, n) {
        var r = e.type || "unknown-event";
        e.currentTarget = n, Nc(r, t, void 0, e), e.currentTarget = null
    }

    function la(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var r = e[n],
                l = r.event;
            r = r.listeners;
            e: {
                var o = void 0;
                if (t)
                    for (var i = r.length - 1; 0 <= i; i--) {
                        var c = r[i],
                            d = c.instance,
                            x = c.currentTarget;
                        if (c = c.listener, d !== o && l.isPropagationStopped()) break e;
                        ra(l, c, x), o = d
                    } else
                        for (i = 0; i < r.length; i++) {
                            if (c = r[i], d = c.instance, x = c.currentTarget, c = c.listener, d !== o && l.isPropagationStopped()) break e;
                            ra(l, c, x), o = d
                        }
            }
        }
        if (Tr) throw e = to, Tr = !1, to = null, e
    }

    function he(e, t) {
        var n = t[Lo];
        n === void 0 && (n = t[Lo] = new Set);
        var r = e + "__bubble";
        n.has(r) || (oa(t, e, 2, !1), n.add(r))
    }

    function Eo(e, t, n) {
        var r = 0;
        t && (r |= 4), oa(n, e, r, t)
    }
    var Jr = "_reactListening" + Math.random().toString(36).slice(2);

    function cr(e) {
        if (!e[Jr]) {
            e[Jr] = !0, w.forEach(function (n) {
                n !== "selectionchange" && (jd.has(n) || Eo(n, !1, e), Eo(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[Jr] || (t[Jr] = !0, Eo("selectionchange", !1, t))
        }
    }

    function oa(e, t, n, r) {
        switch (_s(t)) {
            case 1:
                var l = Dc;
                break;
            case 4:
                l = Oc;
                break;
            default:
                l = ao
        }
        n = l.bind(null, t, n, e), l = void 0, !eo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: l
        }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
            passive: l
        }) : e.addEventListener(t, n, !1)
    }

    function bo(e, t, n, r, l) {
        var o = r;
        if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
            if (r === null) return;
            var i = r.tag;
            if (i === 3 || i === 4) {
                var c = r.stateNode.containerInfo;
                if (c === l || c.nodeType === 8 && c.parentNode === l) break;
                if (i === 4)
                    for (i = r.return; i !== null;) {
                        var d = i.tag;
                        if ((d === 3 || d === 4) && (d = i.stateNode.containerInfo, d === l || d.nodeType === 8 && d.parentNode === l)) return;
                        i = i.return
                    }
                for (; c !== null;) {
                    if (i = nn(c), i === null) return;
                    if (d = i.tag, d === 5 || d === 6) {
                        r = o = i;
                        continue e
                    }
                    c = c.parentNode
                }
            }
            r = r.return
        }
        cs(function () {
            var x = o,
                C = Zl(n),
                E = [];
            e: {
                var S = ta.get(e);
                if (S !== void 0) {
                    var P = fo,
                        F = e;
                    switch (e) {
                        case "keypress":
                            if (Qr(n) === 0) break e;
                        case "keydown":
                        case "keyup":
                            P = ed;
                            break;
                        case "focusin":
                            F = "focus", P = mo;
                            break;
                        case "focusout":
                            F = "blur", P = mo;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            P = mo;
                            break;
                        case "click":
                            if (n.button === 2) break e;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            P = As;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            P = Hc;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            P = rd;
                            break;
                        case Zs:
                        case Js:
                        case qs:
                            P = Wc;
                            break;
                        case ea:
                            P = od;
                            break;
                        case "scroll":
                            P = Uc;
                            break;
                        case "wheel":
                            P = sd;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            P = Gc;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            P = Ls
                    }
                    var T = (t & 4) !== 0,
                        Se = !T && e === "scroll",
                        m = T ? S !== null ? S + "Capture" : null : S;
                    T = [];
                    for (var f = x, g; f !== null;) {
                        g = f;
                        var _ = g.stateNode;
                        if (g.tag === 5 && _ !== null && (g = _, m !== null && (_ = Qn(f, m), _ != null && T.push(dr(f, _, g)))), Se) break;
                        f = f.return
                    }
                    0 < T.length && (S = new P(S, F, null, n, C), E.push({
                        event: S,
                        listeners: T
                    }))
                }
            }
            if (!(t & 7)) {
                e: {
                    if (S = e === "mouseover" || e === "pointerover", P = e === "mouseout" || e === "pointerout", S && n !== Xl && (F = n.relatedTarget || n.fromElement) && (nn(F) || F[jt])) break e;
                    if ((P || S) && (S = C.window === C ? C : (S = C.ownerDocument) ? S.defaultView || S.parentWindow : window, P ? (F = n.relatedTarget || n.toElement, P = x, F = F ? nn(F) : null, F !== null && (Se = tn(F), F !== Se || F.tag !== 5 && F.tag !== 6) && (F = null)) : (P = null, F = x), P !== F)) {
                        if (T = As, _ = "onMouseLeave", m = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (T = Ls, _ = "onPointerLeave", m = "onPointerEnter", f = "pointer"), Se = P == null ? S : Cn(P), g = F == null ? S : Cn(F), S = new T(_, f + "leave", P, n, C), S.target = Se, S.relatedTarget = g, _ = null, nn(C) === x && (T = new T(m, f + "enter", F, n, C), T.target = g, T.relatedTarget = Se, _ = T), Se = _, P && F) t: {
                            for (T = P, m = F, f = 0, g = T; g; g = Sn(g)) f++;
                            for (g = 0, _ = m; _; _ = Sn(_)) g++;
                            for (; 0 < f - g;) T = Sn(T),
                            f--;
                            for (; 0 < g - f;) m = Sn(m),
                            g--;
                            for (; f--;) {
                                if (T === m || m !== null && T === m.alternate) break t;
                                T = Sn(T), m = Sn(m)
                            }
                            T = null
                        }
                        else T = null;
                        P !== null && ia(E, S, P, T, !1), F !== null && Se !== null && ia(E, Se, F, T, !0)
                    }
                }
                e: {
                    if (S = x ? Cn(x) : window, P = S.nodeName && S.nodeName.toLowerCase(), P === "select" || P === "input" && S.type === "file") var I = hd;
                    else if (Os(S))
                        if ($s) I = yd;
                        else {
                            I = gd;
                            var B = md
                        }
                    else(P = S.nodeName) && P.toLowerCase() === "input" && (S.type === "checkbox" || S.type === "radio") && (I = vd);
                    if (I && (I = I(e, x))) {
                        Us(E, I, n, C);
                        break e
                    }
                    B && B(e, S, x),
                    e === "focusout" && (B = S._wrapperState) && B.controlled && S.type === "number" && Wl(S, "number", S.value)
                }
                switch (B = x ? Cn(x) : window, e) {
                    case "focusin":
                        (Os(B) || B.contentEditable === "true") && (kn = B, ko = x, ar = null);
                        break;
                    case "focusout":
                        ar = ko = kn = null;
                        break;
                    case "mousedown":
                        No = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        No = !1, Ys(E, n, C);
                        break;
                    case "selectionchange":
                        if (kd) break;
                    case "keydown":
                    case "keyup":
                        Ys(E, n, C)
                }
                var V;
                if (vo) e: {
                    switch (e) {
                        case "compositionstart":
                            var Q = "onCompositionStart";
                            break e;
                        case "compositionend":
                            Q = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            Q = "onCompositionUpdate";
                            break e
                    }
                    Q = void 0
                }
                else wn ? Ms(e, n) && (Q = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Q = "onCompositionStart");Q && (Fs && n.locale !== "ko" && (wn || Q !== "onCompositionStart" ? Q === "onCompositionEnd" && wn && (V = Rs()) : (Mt = C, co = "value" in Mt ? Mt.value : Mt.textContent, wn = !0)), B = qr(x, Q), 0 < B.length && (Q = new zs(Q, e, null, n, C), E.push({
                    event: Q,
                    listeners: B
                }), V ? Q.data = V : (V = Ds(n), V !== null && (Q.data = V)))),
                (V = ud ? cd(e, n) : dd(e, n)) && (x = qr(x, "onBeforeInput"), 0 < x.length && (C = new zs("onBeforeInput", "beforeinput", null, n, C), E.push({
                    event: C,
                    listeners: x
                }), C.data = V))
            }
            la(E, t)
        })
    }

    function dr(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }

    function qr(e, t) {
        for (var n = t + "Capture", r = []; e !== null;) {
            var l = e,
                o = l.stateNode;
            l.tag === 5 && o !== null && (l = o, o = Qn(e, n), o != null && r.unshift(dr(e, o, l)), o = Qn(e, t), o != null && r.push(dr(e, o, l))), e = e.return
        }
        return r
    }

    function Sn(e) {
        if (e === null) return null;
        do e = e.return; while (e && e.tag !== 5);
        return e || null
    }

    function ia(e, t, n, r, l) {
        for (var o = t._reactName, i = []; n !== null && n !== r;) {
            var c = n,
                d = c.alternate,
                x = c.stateNode;
            if (d !== null && d === r) break;
            c.tag === 5 && x !== null && (c = x, l ? (d = Qn(n, o), d != null && i.unshift(dr(n, d, c))) : l || (d = Qn(n, o), d != null && i.push(dr(n, d, c)))), n = n.return
        }
        i.length !== 0 && e.push({
            event: t,
            listeners: i
        })
    }
    var Cd = /\r\n?/g,
        Ed = /\u0000|\uFFFD/g;

    function sa(e) {
        return (typeof e == "string" ? e : "" + e).replace(Cd, `
`).replace(Ed, "")
    }

    function el(e, t, n) {
        if (t = sa(t), sa(e) !== t && n) throw Error(u(425))
    }

    function tl() {}
    var _o = null,
        Ro = null;

    function Po(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Ao = typeof setTimeout == "function" ? setTimeout : void 0,
        bd = typeof clearTimeout == "function" ? clearTimeout : void 0,
        aa = typeof Promise == "function" ? Promise : void 0,
        _d = typeof queueMicrotask == "function" ? queueMicrotask : typeof aa < "u" ? function (e) {
            return aa.resolve(null).then(e).catch(Rd)
        } : Ao;

    function Rd(e) {
        setTimeout(function () {
            throw e
        })
    }

    function zo(e, t) {
        var n = t,
            r = 0;
        do {
            var l = n.nextSibling;
            if (e.removeChild(n), l && l.nodeType === 8)
                if (n = l.data, n === "/$") {
                    if (r === 0) {
                        e.removeChild(l), tr(t);
                        return
                    }
                    r--
                } else n !== "$" && n !== "$?" && n !== "$!" || r++;
            n = l
        } while (n);
        tr(t)
    }

    function Ot(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3) break;
            if (t === 8) {
                if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
                if (t === "/$") return null
            }
        }
        return e
    }

    function ua(e) {
        e = e.previousSibling;
        for (var t = 0; e;) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?") {
                    if (t === 0) return e;
                    t--
                } else n === "/$" && t++
            }
            e = e.previousSibling
        }
        return null
    }
    var jn = Math.random().toString(36).slice(2),
        wt = "__reactFiber$" + jn,
        fr = "__reactProps$" + jn,
        jt = "__reactContainer$" + jn,
        Lo = "__reactEvents$" + jn,
        Pd = "__reactListeners$" + jn,
        Ad = "__reactHandles$" + jn;

    function nn(e) {
        var t = e[wt];
        if (t) return t;
        for (var n = e.parentNode; n;) {
            if (t = n[jt] || n[wt]) {
                if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                    for (e = ua(e); e !== null;) {
                        if (n = e[wt]) return n;
                        e = ua(e)
                    }
                return t
            }
            e = n, n = e.parentNode
        }
        return null
    }

    function pr(e) {
        return e = e[wt] || e[jt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }

    function Cn(e) {
        if (e.tag === 5 || e.tag === 6) return e.stateNode;
        throw Error(u(33))
    }

    function nl(e) {
        return e[fr] || null
    }
    var Fo = [],
        En = -1;

    function Ut(e) {
        return {
            current: e
        }
    }

    function me(e) {
        0 > En || (e.current = Fo[En], Fo[En] = null, En--)
    }

    function de(e, t) {
        En++, Fo[En] = e.current, e.current = t
    }
    var $t = {},
        Oe = Ut($t),
        Qe = Ut(!1),
        rn = $t;

    function bn(e, t) {
        var n = e.type.contextTypes;
        if (!n) return $t;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
        var l = {},
            o;
        for (o in n) l[o] = t[o];
        return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l
    }

    function Ge(e) {
        return e = e.childContextTypes, e != null
    }

    function rl() {
        me(Qe), me(Oe)
    }

    function ca(e, t, n) {
        if (Oe.current !== $t) throw Error(u(168));
        de(Oe, t), de(Qe, n)
    }

    function da(e, t, n) {
        var r = e.stateNode;
        if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
        r = r.getChildContext();
        for (var l in r)
            if (!(l in t)) throw Error(u(108, ce(e) || "Unknown", l));
        return A({}, n, r)
    }

    function ll(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || $t, rn = Oe.current, de(Oe, e), de(Qe, Qe.current), !0
    }

    function fa(e, t, n) {
        var r = e.stateNode;
        if (!r) throw Error(u(169));
        n ? (e = da(e, t, rn), r.__reactInternalMemoizedMergedChildContext = e, me(Qe), me(Oe), de(Oe, e)) : me(Qe), de(Qe, n)
    }
    var Ct = null,
        ol = !1,
        To = !1;

    function pa(e) {
        Ct === null ? Ct = [e] : Ct.push(e)
    }

    function zd(e) {
        ol = !0, pa(e)
    }

    function Ht() {
        if (!To && Ct !== null) {
            To = !0;
            var e = 0,
                t = ie;
            try {
                var n = Ct;
                for (ie = 1; e < n.length; e++) {
                    var r = n[e];
                    do r = r(!0); while (r !== null)
                }
                Ct = null, ol = !1
            } catch (l) {
                throw Ct !== null && (Ct = Ct.slice(e + 1)), ms(no, Ht), l
            } finally {
                ie = t, To = !1
            }
        }
        return null
    }
    var _n = [],
        Rn = 0,
        il = null,
        sl = 0,
        ot = [],
        it = 0,
        ln = null,
        Et = 1,
        bt = "";

    function on(e, t) {
        _n[Rn++] = sl, _n[Rn++] = il, il = e, sl = t
    }

    function ha(e, t, n) {
        ot[it++] = Et, ot[it++] = bt, ot[it++] = ln, ln = e;
        var r = Et;
        e = bt;
        var l = 32 - ft(r) - 1;
        r &= ~(1 << l), n += 1;
        var o = 32 - ft(t) + l;
        if (30 < o) {
            var i = l - l % 5;
            o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Et = 1 << 32 - ft(t) + l | n << l | r, bt = o + e
        } else Et = 1 << o | n << l | r, bt = e
    }

    function Io(e) {
        e.return !== null && (on(e, 1), ha(e, 1, 0))
    }

    function Mo(e) {
        for (; e === il;) il = _n[--Rn], _n[Rn] = null, sl = _n[--Rn], _n[Rn] = null;
        for (; e === ln;) ln = ot[--it], ot[it] = null, bt = ot[--it], ot[it] = null, Et = ot[--it], ot[it] = null
    }
    var nt = null,
        rt = null,
        ye = !1,
        ht = null;

    function ma(e, t) {
        var n = ct(5, null, null, 0);
        n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
    }

    function ga(e, t) {
        switch (e.tag) {
            case 5:
                var n = e.type;
                return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = Ot(t.firstChild), !0) : !1;
            case 6:
                return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = null, !0) : !1;
            case 13:
                return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ln !== null ? {
                    id: Et,
                    overflow: bt
                } : null, e.memoizedState = {
                    dehydrated: t,
                    treeContext: n,
                    retryLane: 1073741824
                }, n = ct(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, nt = e, rt = null, !0) : !1;
            default:
                return !1
        }
    }

    function Do(e) {
        return (e.mode & 1) !== 0 && (e.flags & 128) === 0
    }

    function Oo(e) {
        if (ye) {
            var t = rt;
            if (t) {
                var n = t;
                if (!ga(e, t)) {
                    if (Do(e)) throw Error(u(418));
                    t = Ot(n.nextSibling);
                    var r = nt;
                    t && ga(e, t) ? ma(r, n) : (e.flags = e.flags & -4097 | 2, ye = !1, nt = e)
                }
            } else {
                if (Do(e)) throw Error(u(418));
                e.flags = e.flags & -4097 | 2, ye = !1, nt = e
            }
        }
    }

    function va(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
        nt = e
    }

    function al(e) {
        if (e !== nt) return !1;
        if (!ye) return va(e), ye = !0, !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Po(e.type, e.memoizedProps)), t && (t = rt)) {
            if (Do(e)) throw ya(), Error(u(418));
            for (; t;) ma(e, t), t = Ot(t.nextSibling)
        }
        if (va(e), e.tag === 13) {
            if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
            e: {
                for (e = e.nextSibling, t = 0; e;) {
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === "/$") {
                            if (t === 0) {
                                rt = Ot(e.nextSibling);
                                break e
                            }
                            t--
                        } else n !== "$" && n !== "$!" && n !== "$?" || t++
                    }
                    e = e.nextSibling
                }
                rt = null
            }
        } else rt = nt ? Ot(e.stateNode.nextSibling) : null;
        return !0
    }

    function ya() {
        for (var e = rt; e;) e = Ot(e.nextSibling)
    }

    function Pn() {
        rt = nt = null, ye = !1
    }

    function Uo(e) {
        ht === null ? ht = [e] : ht.push(e)
    }
    var Ld = ae.ReactCurrentBatchConfig;

    function hr(e, t, n) {
        if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
            if (n._owner) {
                if (n = n._owner, n) {
                    if (n.tag !== 1) throw Error(u(309));
                    var r = n.stateNode
                }
                if (!r) throw Error(u(147, e));
                var l = r,
                    o = "" + e;
                return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function (i) {
                    var c = l.refs;
                    i === null ? delete c[o] : c[o] = i
                }, t._stringRef = o, t)
            }
            if (typeof e != "string") throw Error(u(284));
            if (!n._owner) throw Error(u(290, e))
        }
        return e
    }

    function ul(e, t) {
        throw e = Object.prototype.toString.call(t), Error(u(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
    }

    function xa(e) {
        var t = e._init;
        return t(e._payload)
    }

    function wa(e) {
        function t(m, f) {
            if (e) {
                var g = m.deletions;
                g === null ? (m.deletions = [f], m.flags |= 16) : g.push(f)
            }
        }

        function n(m, f) {
            if (!e) return null;
            for (; f !== null;) t(m, f), f = f.sibling;
            return null
        }

        function r(m, f) {
            for (m = new Map; f !== null;) f.key !== null ? m.set(f.key, f) : m.set(f.index, f), f = f.sibling;
            return m
        }

        function l(m, f) {
            return m = Xt(m, f), m.index = 0, m.sibling = null, m
        }

        function o(m, f, g) {
            return m.index = g, e ? (g = m.alternate, g !== null ? (g = g.index, g < f ? (m.flags |= 2, f) : g) : (m.flags |= 2, f)) : (m.flags |= 1048576, f)
        }

        function i(m) {
            return e && m.alternate === null && (m.flags |= 2), m
        }

        function c(m, f, g, _) {
            return f === null || f.tag !== 6 ? (f = Ai(g, m.mode, _), f.return = m, f) : (f = l(f, g), f.return = m, f)
        }

        function d(m, f, g, _) {
            var I = g.type;
            return I === G ? C(m, f, g.props.children, _, g.key) : f !== null && (f.elementType === I || typeof I == "object" && I !== null && I.$$typeof === be && xa(I) === f.type) ? (_ = l(f, g.props), _.ref = hr(m, f, g), _.return = m, _) : (_ = Ll(g.type, g.key, g.props, null, m.mode, _), _.ref = hr(m, f, g), _.return = m, _)
        }

        function x(m, f, g, _) {
            return f === null || f.tag !== 4 || f.stateNode.containerInfo !== g.containerInfo || f.stateNode.implementation !== g.implementation ? (f = zi(g, m.mode, _), f.return = m, f) : (f = l(f, g.children || []), f.return = m, f)
        }

        function C(m, f, g, _, I) {
            return f === null || f.tag !== 7 ? (f = hn(g, m.mode, _, I), f.return = m, f) : (f = l(f, g), f.return = m, f)
        }

        function E(m, f, g) {
            if (typeof f == "string" && f !== "" || typeof f == "number") return f = Ai("" + f, m.mode, g), f.return = m, f;
            if (typeof f == "object" && f !== null) {
                switch (f.$$typeof) {
                    case Pe:
                        return g = Ll(f.type, f.key, f.props, null, m.mode, g), g.ref = hr(m, null, f), g.return = m, g;
                    case je:
                        return f = zi(f, m.mode, g), f.return = m, f;
                    case be:
                        var _ = f._init;
                        return E(m, _(f._payload), g)
                }
                if (Bn(f) || U(f)) return f = hn(f, m.mode, g, null), f.return = m, f;
                ul(m, f)
            }
            return null
        }

        function S(m, f, g, _) {
            var I = f !== null ? f.key : null;
            if (typeof g == "string" && g !== "" || typeof g == "number") return I !== null ? null : c(m, f, "" + g, _);
            if (typeof g == "object" && g !== null) {
                switch (g.$$typeof) {
                    case Pe:
                        return g.key === I ? d(m, f, g, _) : null;
                    case je:
                        return g.key === I ? x(m, f, g, _) : null;
                    case be:
                        return I = g._init, S(m, f, I(g._payload), _)
                }
                if (Bn(g) || U(g)) return I !== null ? null : C(m, f, g, _, null);
                ul(m, g)
            }
            return null
        }

        function P(m, f, g, _, I) {
            if (typeof _ == "string" && _ !== "" || typeof _ == "number") return m = m.get(g) || null, c(f, m, "" + _, I);
            if (typeof _ == "object" && _ !== null) {
                switch (_.$$typeof) {
                    case Pe:
                        return m = m.get(_.key === null ? g : _.key) || null, d(f, m, _, I);
                    case je:
                        return m = m.get(_.key === null ? g : _.key) || null, x(f, m, _, I);
                    case be:
                        var B = _._init;
                        return P(m, f, g, B(_._payload), I)
                }
                if (Bn(_) || U(_)) return m = m.get(g) || null, C(f, m, _, I, null);
                ul(f, _)
            }
            return null
        }

        function F(m, f, g, _) {
            for (var I = null, B = null, V = f, Q = f = 0, Le = null; V !== null && Q < g.length; Q++) {
                V.index > Q ? (Le = V, V = null) : Le = V.sibling;
                var re = S(m, V, g[Q], _);
                if (re === null) {
                    V === null && (V = Le);
                    break
                }
                e && V && re.alternate === null && t(m, V), f = o(re, f, Q), B === null ? I = re : B.sibling = re, B = re, V = Le
            }
            if (Q === g.length) return n(m, V), ye && on(m, Q), I;
            if (V === null) {
                for (; Q < g.length; Q++) V = E(m, g[Q], _), V !== null && (f = o(V, f, Q), B === null ? I = V : B.sibling = V, B = V);
                return ye && on(m, Q), I
            }
            for (V = r(m, V); Q < g.length; Q++) Le = P(V, m, Q, g[Q], _), Le !== null && (e && Le.alternate !== null && V.delete(Le.key === null ? Q : Le.key), f = o(Le, f, Q), B === null ? I = Le : B.sibling = Le, B = Le);
            return e && V.forEach(function (Zt) {
                return t(m, Zt)
            }), ye && on(m, Q), I
        }

        function T(m, f, g, _) {
            var I = U(g);
            if (typeof I != "function") throw Error(u(150));
            if (g = I.call(g), g == null) throw Error(u(151));
            for (var B = I = null, V = f, Q = f = 0, Le = null, re = g.next(); V !== null && !re.done; Q++, re = g.next()) {
                V.index > Q ? (Le = V, V = null) : Le = V.sibling;
                var Zt = S(m, V, re.value, _);
                if (Zt === null) {
                    V === null && (V = Le);
                    break
                }
                e && V && Zt.alternate === null && t(m, V), f = o(Zt, f, Q), B === null ? I = Zt : B.sibling = Zt, B = Zt, V = Le
            }
            if (re.done) return n(m, V), ye && on(m, Q), I;
            if (V === null) {
                for (; !re.done; Q++, re = g.next()) re = E(m, re.value, _), re !== null && (f = o(re, f, Q), B === null ? I = re : B.sibling = re, B = re);
                return ye && on(m, Q), I
            }
            for (V = r(m, V); !re.done; Q++, re = g.next()) re = P(V, m, Q, re.value, _), re !== null && (e && re.alternate !== null && V.delete(re.key === null ? Q : re.key), f = o(re, f, Q), B === null ? I = re : B.sibling = re, B = re);
            return e && V.forEach(function (pf) {
                return t(m, pf)
            }), ye && on(m, Q), I
        }

        function Se(m, f, g, _) {
            if (typeof g == "object" && g !== null && g.type === G && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
                switch (g.$$typeof) {
                    case Pe:
                        e: {
                            for (var I = g.key, B = f; B !== null;) {
                                if (B.key === I) {
                                    if (I = g.type, I === G) {
                                        if (B.tag === 7) {
                                            n(m, B.sibling), f = l(B, g.props.children), f.return = m, m = f;
                                            break e
                                        }
                                    } else if (B.elementType === I || typeof I == "object" && I !== null && I.$$typeof === be && xa(I) === B.type) {
                                        n(m, B.sibling), f = l(B, g.props), f.ref = hr(m, B, g), f.return = m, m = f;
                                        break e
                                    }
                                    n(m, B);
                                    break
                                } else t(m, B);
                                B = B.sibling
                            }
                            g.type === G ? (f = hn(g.props.children, m.mode, _, g.key), f.return = m, m = f) : (_ = Ll(g.type, g.key, g.props, null, m.mode, _), _.ref = hr(m, f, g), _.return = m, m = _)
                        }
                        return i(m);
                    case je:
                        e: {
                            for (B = g.key; f !== null;) {
                                if (f.key === B)
                                    if (f.tag === 4 && f.stateNode.containerInfo === g.containerInfo && f.stateNode.implementation === g.implementation) {
                                        n(m, f.sibling), f = l(f, g.children || []), f.return = m, m = f;
                                        break e
                                    } else {
                                        n(m, f);
                                        break
                                    }
                                else t(m, f);
                                f = f.sibling
                            }
                            f = zi(g, m.mode, _),
                            f.return = m,
                            m = f
                        }
                        return i(m);
                    case be:
                        return B = g._init, Se(m, f, B(g._payload), _)
                }
                if (Bn(g)) return F(m, f, g, _);
                if (U(g)) return T(m, f, g, _);
                ul(m, g)
            }
            return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g, f !== null && f.tag === 6 ? (n(m, f.sibling), f = l(f, g), f.return = m, m = f) : (n(m, f), f = Ai(g, m.mode, _), f.return = m, m = f), i(m)) : n(m, f)
        }
        return Se
    }
    var An = wa(!0),
        ka = wa(!1),
        cl = Ut(null),
        dl = null,
        zn = null,
        $o = null;

    function Ho() {
        $o = zn = dl = null
    }

    function Bo(e) {
        var t = cl.current;
        me(cl), e._currentValue = t
    }

    function Vo(e, t, n) {
        for (; e !== null;) {
            var r = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
            e = e.return
        }
    }

    function Ln(e, t) {
        dl = e, $o = zn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ke = !0), e.firstContext = null)
    }

    function st(e) {
        var t = e._currentValue;
        if ($o !== e)
            if (e = {
                    context: e,
                    memoizedValue: t,
                    next: null
                }, zn === null) {
                if (dl === null) throw Error(u(308));
                zn = e, dl.dependencies = {
                    lanes: 0,
                    firstContext: e
                }
            } else zn = zn.next = e;
        return t
    }
    var sn = null;

    function Wo(e) {
        sn === null ? sn = [e] : sn.push(e)
    }

    function Na(e, t, n, r) {
        var l = t.interleaved;
        return l === null ? (n.next = n, Wo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, _t(e, r)
    }

    function _t(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
        return n.tag === 3 ? n.stateNode : null
    }
    var Bt = !1;

    function Qo(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        }
    }

    function Sa(e, t) {
        e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
    }

    function Rt(e, t) {
        return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function Vt(e, t, n) {
        var r = e.updateQueue;
        if (r === null) return null;
        if (r = r.shared, q & 2) {
            var l = r.pending;
            return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, _t(e, n)
        }
        return l = r.interleaved, l === null ? (t.next = t, Wo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, _t(e, n)
    }

    function fl(e, t, n) {
        if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, oo(e, n)
        }
    }

    function ja(e, t) {
        var n = e.updateQueue,
            r = e.alternate;
        if (r !== null && (r = r.updateQueue, n === r)) {
            var l = null,
                o = null;
            if (n = n.firstBaseUpdate, n !== null) {
                do {
                    var i = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    o === null ? l = o = i : o = o.next = i, n = n.next
                } while (n !== null);
                o === null ? l = o = t : o = o.next = t
            } else l = o = t;
            n = {
                baseState: r.baseState,
                firstBaseUpdate: l,
                lastBaseUpdate: o,
                shared: r.shared,
                effects: r.effects
            }, e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
    }

    function pl(e, t, n, r) {
        var l = e.updateQueue;
        Bt = !1;
        var o = l.firstBaseUpdate,
            i = l.lastBaseUpdate,
            c = l.shared.pending;
        if (c !== null) {
            l.shared.pending = null;
            var d = c,
                x = d.next;
            d.next = null, i === null ? o = x : i.next = x, i = d;
            var C = e.alternate;
            C !== null && (C = C.updateQueue, c = C.lastBaseUpdate, c !== i && (c === null ? C.firstBaseUpdate = x : c.next = x, C.lastBaseUpdate = d))
        }
        if (o !== null) {
            var E = l.baseState;
            i = 0, C = x = d = null, c = o;
            do {
                var S = c.lane,
                    P = c.eventTime;
                if ((r & S) === S) {
                    C !== null && (C = C.next = {
                        eventTime: P,
                        lane: 0,
                        tag: c.tag,
                        payload: c.payload,
                        callback: c.callback,
                        next: null
                    });
                    e: {
                        var F = e,
                            T = c;
                        switch (S = t, P = n, T.tag) {
                            case 1:
                                if (F = T.payload, typeof F == "function") {
                                    E = F.call(P, E, S);
                                    break e
                                }
                                E = F;
                                break e;
                            case 3:
                                F.flags = F.flags & -65537 | 128;
                            case 0:
                                if (F = T.payload, S = typeof F == "function" ? F.call(P, E, S) : F, S == null) break e;
                                E = A({}, E, S);
                                break e;
                            case 2:
                                Bt = !0
                        }
                    }
                    c.callback !== null && c.lane !== 0 && (e.flags |= 64, S = l.effects, S === null ? l.effects = [c] : S.push(c))
                } else P = {
                    eventTime: P,
                    lane: S,
                    tag: c.tag,
                    payload: c.payload,
                    callback: c.callback,
                    next: null
                }, C === null ? (x = C = P, d = E) : C = C.next = P, i |= S;
                if (c = c.next, c === null) {
                    if (c = l.shared.pending, c === null) break;
                    S = c, c = S.next, S.next = null, l.lastBaseUpdate = S, l.shared.pending = null
                }
            } while (!0);
            if (C === null && (d = E), l.baseState = d, l.firstBaseUpdate = x, l.lastBaseUpdate = C, t = l.shared.interleaved, t !== null) {
                l = t;
                do i |= l.lane, l = l.next; while (l !== t)
            } else o === null && (l.shared.lanes = 0);
            cn |= i, e.lanes = i, e.memoizedState = E
        }
    }

    function Ca(e, t, n) {
        if (e = t.effects, t.effects = null, e !== null)
            for (t = 0; t < e.length; t++) {
                var r = e[t],
                    l = r.callback;
                if (l !== null) {
                    if (r.callback = null, r = n, typeof l != "function") throw Error(u(191, l));
                    l.call(r)
                }
            }
    }
    var mr = {},
        kt = Ut(mr),
        gr = Ut(mr),
        vr = Ut(mr);

    function an(e) {
        if (e === mr) throw Error(u(174));
        return e
    }

    function Go(e, t) {
        switch (de(vr, t), de(gr, e), de(kt, mr), e = t.nodeType, e) {
            case 9:
            case 11:
                t = (t = t.documentElement) ? t.namespaceURI : Gl(null, "");
                break;
            default:
                e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Gl(t, e)
        }
        me(kt), de(kt, t)
    }

    function Fn() {
        me(kt), me(gr), me(vr)
    }

    function Ea(e) {
        an(vr.current);
        var t = an(kt.current),
            n = Gl(t, e.type);
        t !== n && (de(gr, e), de(kt, n))
    }

    function Ko(e) {
        gr.current === e && (me(kt), me(gr))
    }
    var xe = Ut(0);

    function hl(e) {
        for (var t = e; t !== null;) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if (t.flags & 128) return t
            } else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return null;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        return null
    }
    var Yo = [];

    function Xo() {
        for (var e = 0; e < Yo.length; e++) Yo[e]._workInProgressVersionPrimary = null;
        Yo.length = 0
    }
    var ml = ae.ReactCurrentDispatcher,
        Zo = ae.ReactCurrentBatchConfig,
        un = 0,
        we = null,
        _e = null,
        Ae = null,
        gl = !1,
        yr = !1,
        xr = 0,
        Fd = 0;

    function Ue() {
        throw Error(u(321))
    }

    function Jo(e, t) {
        if (t === null) return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!pt(e[n], t[n])) return !1;
        return !0
    }

    function qo(e, t, n, r, l, o) {
        if (un = o, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ml.current = e === null || e.memoizedState === null ? Dd : Od, e = n(r, l), yr) {
            o = 0;
            do {
                if (yr = !1, xr = 0, 25 <= o) throw Error(u(301));
                o += 1, Ae = _e = null, t.updateQueue = null, ml.current = Ud, e = n(r, l)
            } while (yr)
        }
        if (ml.current = xl, t = _e !== null && _e.next !== null, un = 0, Ae = _e = we = null, gl = !1, t) throw Error(u(300));
        return e
    }

    function ei() {
        var e = xr !== 0;
        return xr = 0, e
    }

    function Nt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ae === null ? we.memoizedState = Ae = e : Ae = Ae.next = e, Ae
    }

    function at() {
        if (_e === null) {
            var e = we.alternate;
            e = e !== null ? e.memoizedState : null
        } else e = _e.next;
        var t = Ae === null ? we.memoizedState : Ae.next;
        if (t !== null) Ae = t, _e = e;
        else {
            if (e === null) throw Error(u(310));
            _e = e, e = {
                memoizedState: _e.memoizedState,
                baseState: _e.baseState,
                baseQueue: _e.baseQueue,
                queue: _e.queue,
                next: null
            }, Ae === null ? we.memoizedState = Ae = e : Ae = Ae.next = e
        }
        return Ae
    }

    function wr(e, t) {
        return typeof t == "function" ? t(e) : t
    }

    function ti(e) {
        var t = at(),
            n = t.queue;
        if (n === null) throw Error(u(311));
        n.lastRenderedReducer = e;
        var r = _e,
            l = r.baseQueue,
            o = n.pending;
        if (o !== null) {
            if (l !== null) {
                var i = l.next;
                l.next = o.next, o.next = i
            }
            r.baseQueue = l = o, n.pending = null
        }
        if (l !== null) {
            o = l.next, r = r.baseState;
            var c = i = null,
                d = null,
                x = o;
            do {
                var C = x.lane;
                if ((un & C) === C) d !== null && (d = d.next = {
                    lane: 0,
                    action: x.action,
                    hasEagerState: x.hasEagerState,
                    eagerState: x.eagerState,
                    next: null
                }), r = x.hasEagerState ? x.eagerState : e(r, x.action);
                else {
                    var E = {
                        lane: C,
                        action: x.action,
                        hasEagerState: x.hasEagerState,
                        eagerState: x.eagerState,
                        next: null
                    };
                    d === null ? (c = d = E, i = r) : d = d.next = E, we.lanes |= C, cn |= C
                }
                x = x.next
            } while (x !== null && x !== o);
            d === null ? i = r : d.next = c, pt(r, t.memoizedState) || (Ke = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = d, n.lastRenderedState = r
        }
        if (e = n.interleaved, e !== null) {
            l = e;
            do o = l.lane, we.lanes |= o, cn |= o, l = l.next; while (l !== e)
        } else l === null && (n.lanes = 0);
        return [t.memoizedState, n.dispatch]
    }

    function ni(e) {
        var t = at(),
            n = t.queue;
        if (n === null) throw Error(u(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch,
            l = n.pending,
            o = t.memoizedState;
        if (l !== null) {
            n.pending = null;
            var i = l = l.next;
            do o = e(o, i.action), i = i.next; while (i !== l);
            pt(o, t.memoizedState) || (Ke = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o
        }
        return [o, r]
    }

    function ba() {}

    function _a(e, t) {
        var n = we,
            r = at(),
            l = t(),
            o = !pt(r.memoizedState, l);
        if (o && (r.memoizedState = l, Ke = !0), r = r.queue, ri(Aa.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Ae !== null && Ae.memoizedState.tag & 1) {
            if (n.flags |= 2048, kr(9, Pa.bind(null, n, r, l, t), void 0, null), ze === null) throw Error(u(349));
            un & 30 || Ra(n, t, l)
        }
        return l
    }

    function Ra(e, t, n) {
        e.flags |= 16384, e = {
            getSnapshot: t,
            value: n
        }, t = we.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, we.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
    }

    function Pa(e, t, n, r) {
        t.value = n, t.getSnapshot = r, za(t) && La(e)
    }

    function Aa(e, t, n) {
        return n(function () {
            za(t) && La(e)
        })
    }

    function za(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !pt(e, n)
        } catch {
            return !0
        }
    }

    function La(e) {
        var t = _t(e, 1);
        t !== null && yt(t, e, 1, -1)
    }

    function Fa(e) {
        var t = Nt();
        return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: wr,
            lastRenderedState: e
        }, t.queue = e, e = e.dispatch = Md.bind(null, we, e), [t.memoizedState, e]
    }

    function kr(e, t, n, r) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: r,
            next: null
        }, t = we.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, we.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
    }

    function Ta() {
        return at().memoizedState
    }

    function vl(e, t, n, r) {
        var l = Nt();
        we.flags |= e, l.memoizedState = kr(1 | t, n, void 0, r === void 0 ? null : r)
    }

    function yl(e, t, n, r) {
        var l = at();
        r = r === void 0 ? null : r;
        var o = void 0;
        if (_e !== null) {
            var i = _e.memoizedState;
            if (o = i.destroy, r !== null && Jo(r, i.deps)) {
                l.memoizedState = kr(t, n, o, r);
                return
            }
        }
        we.flags |= e, l.memoizedState = kr(1 | t, n, o, r)
    }

    function Ia(e, t) {
        return vl(8390656, 8, e, t)
    }

    function ri(e, t) {
        return yl(2048, 8, e, t)
    }

    function Ma(e, t) {
        return yl(4, 2, e, t)
    }

    function Da(e, t) {
        return yl(4, 4, e, t)
    }

    function Oa(e, t) {
        if (typeof t == "function") return e = e(), t(e),
            function () {
                t(null)
            };
        if (t != null) return e = e(), t.current = e,
            function () {
                t.current = null
            }
    }

    function Ua(e, t, n) {
        return n = n != null ? n.concat([e]) : null, yl(4, 4, Oa.bind(null, t, e), n)
    }

    function li() {}

    function $a(e, t) {
        var n = at();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Jo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
    }

    function Ha(e, t) {
        var n = at();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Jo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
    }

    function Ba(e, t, n) {
        return un & 21 ? (pt(n, t) || (n = xs(), we.lanes |= n, cn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ke = !0), e.memoizedState = n)
    }

    function Td(e, t) {
        var n = ie;
        ie = n !== 0 && 4 > n ? n : 4, e(!0);
        var r = Zo.transition;
        Zo.transition = {};
        try {
            e(!1), t()
        } finally {
            ie = n, Zo.transition = r
        }
    }

    function Va() {
        return at().memoizedState
    }

    function Id(e, t, n) {
        var r = Kt(e);
        if (n = {
                lane: r,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Wa(e)) Qa(t, n);
        else if (n = Na(e, t, n, r), n !== null) {
            var l = We();
            yt(n, e, r, l), Ga(n, t, r)
        }
    }

    function Md(e, t, n) {
        var r = Kt(e),
            l = {
                lane: r,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            };
        if (Wa(e)) Qa(t, l);
        else {
            var o = e.alternate;
            if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
                var i = t.lastRenderedState,
                    c = o(i, n);
                if (l.hasEagerState = !0, l.eagerState = c, pt(c, i)) {
                    var d = t.interleaved;
                    d === null ? (l.next = l, Wo(t)) : (l.next = d.next, d.next = l), t.interleaved = l;
                    return
                }
            } catch {} finally {}
            n = Na(e, t, l, r), n !== null && (l = We(), yt(n, e, r, l), Ga(n, t, r))
        }
    }

    function Wa(e) {
        var t = e.alternate;
        return e === we || t !== null && t === we
    }

    function Qa(e, t) {
        yr = gl = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function Ga(e, t, n) {
        if (n & 4194240) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, oo(e, n)
        }
    }
    var xl = {
            readContext: st,
            useCallback: Ue,
            useContext: Ue,
            useEffect: Ue,
            useImperativeHandle: Ue,
            useInsertionEffect: Ue,
            useLayoutEffect: Ue,
            useMemo: Ue,
            useReducer: Ue,
            useRef: Ue,
            useState: Ue,
            useDebugValue: Ue,
            useDeferredValue: Ue,
            useTransition: Ue,
            useMutableSource: Ue,
            useSyncExternalStore: Ue,
            useId: Ue,
            unstable_isNewReconciler: !1
        },
        Dd = {
            readContext: st,
            useCallback: function (e, t) {
                return Nt().memoizedState = [e, t === void 0 ? null : t], e
            },
            useContext: st,
            useEffect: Ia,
            useImperativeHandle: function (e, t, n) {
                return n = n != null ? n.concat([e]) : null, vl(4194308, 4, Oa.bind(null, t, e), n)
            },
            useLayoutEffect: function (e, t) {
                return vl(4194308, 4, e, t)
            },
            useInsertionEffect: function (e, t) {
                return vl(4, 2, e, t)
            },
            useMemo: function (e, t) {
                var n = Nt();
                return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
            },
            useReducer: function (e, t, n) {
                var r = Nt();
                return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                    pending: null,
                    interleaved: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: t
                }, r.queue = e, e = e.dispatch = Id.bind(null, we, e), [r.memoizedState, e]
            },
            useRef: function (e) {
                var t = Nt();
                return e = {
                    current: e
                }, t.memoizedState = e
            },
            useState: Fa,
            useDebugValue: li,
            useDeferredValue: function (e) {
                return Nt().memoizedState = e
            },
            useTransition: function () {
                var e = Fa(!1),
                    t = e[0];
                return e = Td.bind(null, e[1]), Nt().memoizedState = e, [t, e]
            },
            useMutableSource: function () {},
            useSyncExternalStore: function (e, t, n) {
                var r = we,
                    l = Nt();
                if (ye) {
                    if (n === void 0) throw Error(u(407));
                    n = n()
                } else {
                    if (n = t(), ze === null) throw Error(u(349));
                    un & 30 || Ra(r, t, n)
                }
                l.memoizedState = n;
                var o = {
                    value: n,
                    getSnapshot: t
                };
                return l.queue = o, Ia(Aa.bind(null, r, o, e), [e]), r.flags |= 2048, kr(9, Pa.bind(null, r, o, n, t), void 0, null), n
            },
            useId: function () {
                var e = Nt(),
                    t = ze.identifierPrefix;
                if (ye) {
                    var n = bt,
                        r = Et;
                    n = (r & ~(1 << 32 - ft(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = xr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
                } else n = Fd++, t = ":" + t + "r" + n.toString(32) + ":";
                return e.memoizedState = t
            },
            unstable_isNewReconciler: !1
        },
        Od = {
            readContext: st,
            useCallback: $a,
            useContext: st,
            useEffect: ri,
            useImperativeHandle: Ua,
            useInsertionEffect: Ma,
            useLayoutEffect: Da,
            useMemo: Ha,
            useReducer: ti,
            useRef: Ta,
            useState: function () {
                return ti(wr)
            },
            useDebugValue: li,
            useDeferredValue: function (e) {
                var t = at();
                return Ba(t, _e.memoizedState, e)
            },
            useTransition: function () {
                var e = ti(wr)[0],
                    t = at().memoizedState;
                return [e, t]
            },
            useMutableSource: ba,
            useSyncExternalStore: _a,
            useId: Va,
            unstable_isNewReconciler: !1
        },
        Ud = {
            readContext: st,
            useCallback: $a,
            useContext: st,
            useEffect: ri,
            useImperativeHandle: Ua,
            useInsertionEffect: Ma,
            useLayoutEffect: Da,
            useMemo: Ha,
            useReducer: ni,
            useRef: Ta,
            useState: function () {
                return ni(wr)
            },
            useDebugValue: li,
            useDeferredValue: function (e) {
                var t = at();
                return _e === null ? t.memoizedState = e : Ba(t, _e.memoizedState, e)
            },
            useTransition: function () {
                var e = ni(wr)[0],
                    t = at().memoizedState;
                return [e, t]
            },
            useMutableSource: ba,
            useSyncExternalStore: _a,
            useId: Va,
            unstable_isNewReconciler: !1
        };

    function mt(e, t) {
        if (e && e.defaultProps) {
            t = A({}, t), e = e.defaultProps;
            for (var n in e) t[n] === void 0 && (t[n] = e[n]);
            return t
        }
        return t
    }

    function oi(e, t, n, r) {
        t = e.memoizedState, n = n(r, t), n = n == null ? t : A({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var wl = {
        isMounted: function (e) {
            return (e = e._reactInternals) ? tn(e) === e : !1
        },
        enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = We(),
                l = Kt(e),
                o = Rt(r, l);
            o.payload = t, n != null && (o.callback = n), t = Vt(e, o, l), t !== null && (yt(t, e, l, r), fl(t, e, l))
        },
        enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = We(),
                l = Kt(e),
                o = Rt(r, l);
            o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Vt(e, o, l), t !== null && (yt(t, e, l, r), fl(t, e, l))
        },
        enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = We(),
                r = Kt(e),
                l = Rt(n, r);
            l.tag = 2, t != null && (l.callback = t), t = Vt(e, l, r), t !== null && (yt(t, e, r, n), fl(t, e, r))
        }
    };

    function Ka(e, t, n, r, l, o, i) {
        return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !sr(n, r) || !sr(l, o) : !0
    }

    function Ya(e, t, n) {
        var r = !1,
            l = $t,
            o = t.contextType;
        return typeof o == "object" && o !== null ? o = st(o) : (l = Ge(t) ? rn : Oe.current, r = t.contextTypes, o = (r = r != null) ? bn(e, l) : $t), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = wl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t
    }

    function Xa(e, t, n, r) {
        e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && wl.enqueueReplaceState(t, t.state, null)
    }

    function ii(e, t, n, r) {
        var l = e.stateNode;
        l.props = n, l.state = e.memoizedState, l.refs = {}, Qo(e);
        var o = t.contextType;
        typeof o == "object" && o !== null ? l.context = st(o) : (o = Ge(t) ? rn : Oe.current, l.context = bn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (oi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && wl.enqueueReplaceState(l, l.state, null), pl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308)
    }

    function Tn(e, t) {
        try {
            var n = "",
                r = t;
            do n += te(r), r = r.return; while (r);
            var l = n
        } catch (o) {
            l = `
Error generating stack: ` + o.message + `
` + o.stack
        }
        return {
            value: e,
            source: t,
            stack: l,
            digest: null
        }
    }

    function si(e, t, n) {
        return {
            value: e,
            source: null,
            stack: n ?? null,
            digest: t ?? null
        }
    }

    function ai(e, t) {
        try {
            console.error(t.value)
        } catch (n) {
            setTimeout(function () {
                throw n
            })
        }
    }
    var $d = typeof WeakMap == "function" ? WeakMap : Map;

    function Za(e, t, n) {
        n = Rt(-1, n), n.tag = 3, n.payload = {
            element: null
        };
        var r = t.value;
        return n.callback = function () {
            bl || (bl = !0, Si = r), ai(e, t)
        }, n
    }

    function Ja(e, t, n) {
        n = Rt(-1, n), n.tag = 3;
        var r = e.type.getDerivedStateFromError;
        if (typeof r == "function") {
            var l = t.value;
            n.payload = function () {
                return r(l)
            }, n.callback = function () {
                ai(e, t)
            }
        }
        var o = e.stateNode;
        return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function () {
            ai(e, t), typeof r != "function" && (Qt === null ? Qt = new Set([this]) : Qt.add(this));
            var i = t.stack;
            this.componentDidCatch(t.value, {
                componentStack: i !== null ? i : ""
            })
        }), n
    }

    function qa(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
            r = e.pingCache = new $d;
            var l = new Set;
            r.set(t, l)
        } else l = r.get(t), l === void 0 && (l = new Set, r.set(t, l));
        l.has(n) || (l.add(n), e = tf.bind(null, e, t, n), t.then(e, e))
    }

    function eu(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
            e = e.return
        } while (e !== null);
        return null
    }

    function tu(e, t, n, r, l) {
        return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rt(-1, 1), t.tag = 2, Vt(n, t, 1))), n.lanes |= 1), e)
    }
    var Hd = ae.ReactCurrentOwner,
        Ke = !1;

    function Ve(e, t, n, r) {
        t.child = e === null ? ka(t, null, n, r) : An(t, e.child, n, r)
    }

    function nu(e, t, n, r, l) {
        n = n.render;
        var o = t.ref;
        return Ln(t, l), r = qo(e, t, n, r, o, l), n = ei(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Pt(e, t, l)) : (ye && n && Io(t), t.flags |= 1, Ve(e, t, r, l), t.child)
    }

    function ru(e, t, n, r, l) {
        if (e === null) {
            var o = n.type;
            return typeof o == "function" && !Pi(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, lu(e, t, o, r, l)) : (e = Ll(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e)
        }
        if (o = e.child, !(e.lanes & l)) {
            var i = o.memoizedProps;
            if (n = n.compare, n = n !== null ? n : sr, n(i, r) && e.ref === t.ref) return Pt(e, t, l)
        }
        return t.flags |= 1, e = Xt(o, r), e.ref = t.ref, e.return = t, t.child = e
    }

    function lu(e, t, n, r, l) {
        if (e !== null) {
            var o = e.memoizedProps;
            if (sr(o, r) && e.ref === t.ref)
                if (Ke = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Ke = !0);
                else return t.lanes = e.lanes, Pt(e, t, l)
        }
        return ui(e, t, n, r, l)
    }

    function ou(e, t, n) {
        var r = t.pendingProps,
            l = r.children,
            o = e !== null ? e.memoizedState : null;
        if (r.mode === "hidden")
            if (!(t.mode & 1)) t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, de(Mn, lt), lt |= n;
            else {
                if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                }, t.updateQueue = null, de(Mn, lt), lt |= e, null;
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                }, r = o !== null ? o.baseLanes : n, de(Mn, lt), lt |= r
            }
        else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, de(Mn, lt), lt |= r;
        return Ve(e, t, l, n), t.child
    }

    function iu(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
    }

    function ui(e, t, n, r, l) {
        var o = Ge(n) ? rn : Oe.current;
        return o = bn(t, o), Ln(t, l), n = qo(e, t, n, r, o, l), r = ei(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Pt(e, t, l)) : (ye && r && Io(t), t.flags |= 1, Ve(e, t, n, l), t.child)
    }

    function su(e, t, n, r, l) {
        if (Ge(n)) {
            var o = !0;
            ll(t)
        } else o = !1;
        if (Ln(t, l), t.stateNode === null) Nl(e, t), Ya(t, n, r), ii(t, n, r, l), r = !0;
        else if (e === null) {
            var i = t.stateNode,
                c = t.memoizedProps;
            i.props = c;
            var d = i.context,
                x = n.contextType;
            typeof x == "object" && x !== null ? x = st(x) : (x = Ge(n) ? rn : Oe.current, x = bn(t, x));
            var C = n.getDerivedStateFromProps,
                E = typeof C == "function" || typeof i.getSnapshotBeforeUpdate == "function";
            E || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== r || d !== x) && Xa(t, i, r, x), Bt = !1;
            var S = t.memoizedState;
            i.state = S, pl(t, r, i, l), d = t.memoizedState, c !== r || S !== d || Qe.current || Bt ? (typeof C == "function" && (oi(t, n, C, r), d = t.memoizedState), (c = Bt || Ka(t, n, c, r, S, d, x)) ? (E || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = d), i.props = r, i.state = d, i.context = x, r = c) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
        } else {
            i = t.stateNode, Sa(e, t), c = t.memoizedProps, x = t.type === t.elementType ? c : mt(t.type, c), i.props = x, E = t.pendingProps, S = i.context, d = n.contextType, typeof d == "object" && d !== null ? d = st(d) : (d = Ge(n) ? rn : Oe.current, d = bn(t, d));
            var P = n.getDerivedStateFromProps;
            (C = typeof P == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== E || S !== d) && Xa(t, i, r, d), Bt = !1, S = t.memoizedState, i.state = S, pl(t, r, i, l);
            var F = t.memoizedState;
            c !== E || S !== F || Qe.current || Bt ? (typeof P == "function" && (oi(t, n, P, r), F = t.memoizedState), (x = Bt || Ka(t, n, x, r, S, F, d) || !1) ? (C || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, F, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, F, d)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = F), i.props = r, i.state = F, i.context = d, r = x) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), r = !1)
        }
        return ci(e, t, n, r, o, l)
    }

    function ci(e, t, n, r, l, o) {
        iu(e, t);
        var i = (t.flags & 128) !== 0;
        if (!r && !i) return l && fa(t, n, !1), Pt(e, t, o);
        r = t.stateNode, Hd.current = t;
        var c = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
        return t.flags |= 1, e !== null && i ? (t.child = An(t, e.child, null, o), t.child = An(t, null, c, o)) : Ve(e, t, c, o), t.memoizedState = r.state, l && fa(t, n, !0), t.child
    }

    function au(e) {
        var t = e.stateNode;
        t.pendingContext ? ca(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ca(e, t.context, !1), Go(e, t.containerInfo)
    }

    function uu(e, t, n, r, l) {
        return Pn(), Uo(l), t.flags |= 256, Ve(e, t, n, r), t.child
    }
    var di = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };

    function fi(e) {
        return {
            baseLanes: e,
            cachePool: null,
            transitions: null
        }
    }

    function cu(e, t, n) {
        var r = t.pendingProps,
            l = xe.current,
            o = !1,
            i = (t.flags & 128) !== 0,
            c;
        if ((c = i) || (c = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), c ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), de(xe, l & 1), e === null) return Oo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = {
            mode: "hidden",
            children: i
        }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Fl(i, r, 0, null), e = hn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = fi(n), t.memoizedState = di, e) : pi(t, i));
        if (l = e.memoizedState, l !== null && (c = l.dehydrated, c !== null)) return Bd(e, t, i, r, c, l, n);
        if (o) {
            o = r.fallback, i = t.mode, l = e.child, c = l.sibling;
            var d = {
                mode: "hidden",
                children: r.children
            };
            return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = d, t.deletions = null) : (r = Xt(l, d), r.subtreeFlags = l.subtreeFlags & 14680064), c !== null ? o = Xt(c, o) : (o = hn(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? fi(n) : {
                baseLanes: i.baseLanes | n,
                cachePool: null,
                transitions: i.transitions
            }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = di, r
        }
        return o = e.child, e = o.sibling, r = Xt(o, {
            mode: "visible",
            children: r.children
        }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
    }

    function pi(e, t) {
        return t = Fl({
            mode: "visible",
            children: t
        }, e.mode, 0, null), t.return = e, e.child = t
    }

    function kl(e, t, n, r) {
        return r !== null && Uo(r), An(t, e.child, null, n), e = pi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function Bd(e, t, n, r, l, o, i) {
        if (n) return t.flags & 256 ? (t.flags &= -257, r = si(Error(u(422))), kl(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Fl({
            mode: "visible",
            children: r.children
        }, l, 0, null), o = hn(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && An(t, e.child, null, i), t.child.memoizedState = fi(i), t.memoizedState = di, o);
        if (!(t.mode & 1)) return kl(e, t, i, null);
        if (l.data === "$!") {
            if (r = l.nextSibling && l.nextSibling.dataset, r) var c = r.dgst;
            return r = c, o = Error(u(419)), r = si(o, r, void 0), kl(e, t, i, r)
        }
        if (c = (i & e.childLanes) !== 0, Ke || c) {
            if (r = ze, r !== null) {
                switch (i & -i) {
                    case 4:
                        l = 2;
                        break;
                    case 16:
                        l = 8;
                        break;
                    case 64:
                    case 128:
                    case 256:
                    case 512:
                    case 1024:
                    case 2048:
                    case 4096:
                    case 8192:
                    case 16384:
                    case 32768:
                    case 65536:
                    case 131072:
                    case 262144:
                    case 524288:
                    case 1048576:
                    case 2097152:
                    case 4194304:
                    case 8388608:
                    case 16777216:
                    case 33554432:
                    case 67108864:
                        l = 32;
                        break;
                    case 536870912:
                        l = 268435456;
                        break;
                    default:
                        l = 0
                }
                l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, _t(e, l), yt(r, e, l, -1))
            }
            return Ri(), r = si(Error(u(421))), kl(e, t, i, r)
        }
        return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = nf.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, rt = Ot(l.nextSibling), nt = t, ye = !0, ht = null, e !== null && (ot[it++] = Et, ot[it++] = bt, ot[it++] = ln, Et = e.id, bt = e.overflow, ln = t), t = pi(t, r.children), t.flags |= 4096, t)
    }

    function du(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        r !== null && (r.lanes |= t), Vo(e.return, t, n)
    }

    function hi(e, t, n, r, l) {
        var o = e.memoizedState;
        o === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: l
        } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l)
    }

    function fu(e, t, n) {
        var r = t.pendingProps,
            l = r.revealOrder,
            o = r.tail;
        if (Ve(e, t, r.children, n), r = xe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
        else {
            if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
                if (e.tag === 13) e.memoizedState !== null && du(e, n, t);
                else if (e.tag === 19) du(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue
                }
                if (e === t) break e;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) break e;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
            r &= 1
        }
        if (de(xe, r), !(t.mode & 1)) t.memoizedState = null;
        else switch (l) {
            case "forwards":
                for (n = t.child, l = null; n !== null;) e = n.alternate, e !== null && hl(e) === null && (l = n), n = n.sibling;
                n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), hi(t, !1, l, n, o);
                break;
            case "backwards":
                for (n = null, l = t.child, t.child = null; l !== null;) {
                    if (e = l.alternate, e !== null && hl(e) === null) {
                        t.child = l;
                        break
                    }
                    e = l.sibling, l.sibling = n, n = l, l = e
                }
                hi(t, !0, n, null, o);
                break;
            case "together":
                hi(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
        }
        return t.child
    }

    function Nl(e, t) {
        !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
    }

    function Pt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies), cn |= t.lanes, !(n & t.childLanes)) return null;
        if (e !== null && t.child !== e.child) throw Error(u(153));
        if (t.child !== null) {
            for (e = t.child, n = Xt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Xt(e, e.pendingProps), n.return = t;
            n.sibling = null
        }
        return t.child
    }

    function Vd(e, t, n) {
        switch (t.tag) {
            case 3:
                au(t), Pn();
                break;
            case 5:
                Ea(t);
                break;
            case 1:
                Ge(t.type) && ll(t);
                break;
            case 4:
                Go(t, t.stateNode.containerInfo);
                break;
            case 10:
                var r = t.type._context,
                    l = t.memoizedProps.value;
                de(cl, r._currentValue), r._currentValue = l;
                break;
            case 13:
                if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (de(xe, xe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? cu(e, t, n) : (de(xe, xe.current & 1), e = Pt(e, t, n), e !== null ? e.sibling : null);
                de(xe, xe.current & 1);
                break;
            case 19:
                if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                    if (r) return fu(e, t, n);
                    t.flags |= 128
                }
                if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), de(xe, xe.current), r) break;
                return null;
            case 22:
            case 23:
                return t.lanes = 0, ou(e, t, n)
        }
        return Pt(e, t, n)
    }
    var pu, mi, hu, mu;
    pu = function (e, t) {
        for (var n = t.child; n !== null;) {
            if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
            else if (n.tag !== 4 && n.child !== null) {
                n.child.return = n, n = n.child;
                continue
            }
            if (n === t) break;
            for (; n.sibling === null;) {
                if (n.return === null || n.return === t) return;
                n = n.return
            }
            n.sibling.return = n.return, n = n.sibling
        }
    }, mi = function () {}, hu = function (e, t, n, r) {
        var l = e.memoizedProps;
        if (l !== r) {
            e = t.stateNode, an(kt.current);
            var o = null;
            switch (n) {
                case "input":
                    l = Bl(e, l), r = Bl(e, r), o = [];
                    break;
                case "select":
                    l = A({}, l, {
                        value: void 0
                    }), r = A({}, r, {
                        value: void 0
                    }), o = [];
                    break;
                case "textarea":
                    l = Ql(e, l), r = Ql(e, r), o = [];
                    break;
                default:
                    typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = tl)
            }
            Kl(n, r);
            var i;
            n = null;
            for (x in l)
                if (!r.hasOwnProperty(x) && l.hasOwnProperty(x) && l[x] != null)
                    if (x === "style") {
                        var c = l[x];
                        for (i in c) c.hasOwnProperty(i) && (n || (n = {}), n[i] = "")
                    } else x !== "dangerouslySetInnerHTML" && x !== "children" && x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && x !== "autoFocus" && (y.hasOwnProperty(x) ? o || (o = []) : (o = o || []).push(x, null));
            for (x in r) {
                var d = r[x];
                if (c = l != null ? l[x] : void 0, r.hasOwnProperty(x) && d !== c && (d != null || c != null))
                    if (x === "style")
                        if (c) {
                            for (i in c) !c.hasOwnProperty(i) || d && d.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
                            for (i in d) d.hasOwnProperty(i) && c[i] !== d[i] && (n || (n = {}), n[i] = d[i])
                        } else n || (o || (o = []), o.push(x, n)), n = d;
                else x === "dangerouslySetInnerHTML" ? (d = d ? d.__html : void 0, c = c ? c.__html : void 0, d != null && c !== d && (o = o || []).push(x, d)) : x === "children" ? typeof d != "string" && typeof d != "number" || (o = o || []).push(x, "" + d) : x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && (y.hasOwnProperty(x) ? (d != null && x === "onScroll" && he("scroll", e), o || c === d || (o = [])) : (o = o || []).push(x, d))
            }
            n && (o = o || []).push("style", n);
            var x = o;
            (t.updateQueue = x) && (t.flags |= 4)
        }
    }, mu = function (e, t, n, r) {
        n !== r && (t.flags |= 4)
    };

    function Nr(e, t) {
        if (!ye) switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
    }

    function $e(e) {
        var t = e.alternate !== null && e.alternate.child === e.child,
            n = 0,
            r = 0;
        if (t)
            for (var l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
        else
            for (l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
        return e.subtreeFlags |= r, e.childLanes = n, t
    }

    function Wd(e, t, n) {
        var r = t.pendingProps;
        switch (Mo(t), t.tag) {
            case 2:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return $e(t), null;
            case 1:
                return Ge(t.type) && rl(), $e(t), null;
            case 3:
                return r = t.stateNode, Fn(), me(Qe), me(Oe), Xo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (al(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ht !== null && (Ei(ht), ht = null))), mi(e, t), $e(t), null;
            case 5:
                Ko(t);
                var l = an(vr.current);
                if (n = t.type, e !== null && t.stateNode != null) hu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
                else {
                    if (!r) {
                        if (t.stateNode === null) throw Error(u(166));
                        return $e(t), null
                    }
                    if (e = an(kt.current), al(t)) {
                        r = t.stateNode, n = t.type;
                        var o = t.memoizedProps;
                        switch (r[wt] = t, r[fr] = o, e = (t.mode & 1) !== 0, n) {
                            case "dialog":
                                he("cancel", r), he("close", r);
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                he("load", r);
                                break;
                            case "video":
                            case "audio":
                                for (l = 0; l < ur.length; l++) he(ur[l], r);
                                break;
                            case "source":
                                he("error", r);
                                break;
                            case "img":
                            case "image":
                            case "link":
                                he("error", r), he("load", r);
                                break;
                            case "details":
                                he("toggle", r);
                                break;
                            case "input":
                                Yi(r, o), he("invalid", r);
                                break;
                            case "select":
                                r._wrapperState = {
                                    wasMultiple: !!o.multiple
                                }, he("invalid", r);
                                break;
                            case "textarea":
                                Ji(r, o), he("invalid", r)
                        }
                        Kl(n, o), l = null;
                        for (var i in o)
                            if (o.hasOwnProperty(i)) {
                                var c = o[i];
                                i === "children" ? typeof c == "string" ? r.textContent !== c && (o.suppressHydrationWarning !== !0 && el(r.textContent, c, e), l = ["children", c]) : typeof c == "number" && r.textContent !== "" + c && (o.suppressHydrationWarning !== !0 && el(r.textContent, c, e), l = ["children", "" + c]) : y.hasOwnProperty(i) && c != null && i === "onScroll" && he("scroll", r)
                            } switch (n) {
                            case "input":
                                Ar(r), Zi(r, o, !0);
                                break;
                            case "textarea":
                                Ar(r), es(r);
                                break;
                            case "select":
                            case "option":
                                break;
                            default:
                                typeof o.onClick == "function" && (r.onclick = tl)
                        }
                        r = l, t.updateQueue = r, r !== null && (t.flags |= 4)
                    } else {
                        i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ts(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, {
                            is: r.is
                        }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[wt] = t, e[fr] = r, pu(e, t, !1, !1), t.stateNode = e;
                        e: {
                            switch (i = Yl(n, r), n) {
                                case "dialog":
                                    he("cancel", e), he("close", e), l = r;
                                    break;
                                case "iframe":
                                case "object":
                                case "embed":
                                    he("load", e), l = r;
                                    break;
                                case "video":
                                case "audio":
                                    for (l = 0; l < ur.length; l++) he(ur[l], e);
                                    l = r;
                                    break;
                                case "source":
                                    he("error", e), l = r;
                                    break;
                                case "img":
                                case "image":
                                case "link":
                                    he("error", e), he("load", e), l = r;
                                    break;
                                case "details":
                                    he("toggle", e), l = r;
                                    break;
                                case "input":
                                    Yi(e, r), l = Bl(e, r), he("invalid", e);
                                    break;
                                case "option":
                                    l = r;
                                    break;
                                case "select":
                                    e._wrapperState = {
                                        wasMultiple: !!r.multiple
                                    }, l = A({}, r, {
                                        value: void 0
                                    }), he("invalid", e);
                                    break;
                                case "textarea":
                                    Ji(e, r), l = Ql(e, r), he("invalid", e);
                                    break;
                                default:
                                    l = r
                            }
                            Kl(n, l),
                            c = l;
                            for (o in c)
                                if (c.hasOwnProperty(o)) {
                                    var d = c[o];
                                    o === "style" ? ls(e, d) : o === "dangerouslySetInnerHTML" ? (d = d ? d.__html : void 0, d != null && ns(e, d)) : o === "children" ? typeof d == "string" ? (n !== "textarea" || d !== "") && Vn(e, d) : typeof d == "number" && Vn(e, "" + d) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (y.hasOwnProperty(o) ? d != null && o === "onScroll" && he("scroll", e) : d != null && Ee(e, o, d, i))
                                } switch (n) {
                                case "input":
                                    Ar(e), Zi(e, r, !1);
                                    break;
                                case "textarea":
                                    Ar(e), es(e);
                                    break;
                                case "option":
                                    r.value != null && e.setAttribute("value", "" + oe(r.value));
                                    break;
                                case "select":
                                    e.multiple = !!r.multiple, o = r.value, o != null ? mn(e, !!r.multiple, o, !1) : r.defaultValue != null && mn(e, !!r.multiple, r.defaultValue, !0);
                                    break;
                                default:
                                    typeof l.onClick == "function" && (e.onclick = tl)
                            }
                            switch (n) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    r = !!r.autoFocus;
                                    break e;
                                case "img":
                                    r = !0;
                                    break e;
                                default:
                                    r = !1
                            }
                        }
                        r && (t.flags |= 4)
                    }
                    t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
                }
                return $e(t), null;
            case 6:
                if (e && t.stateNode != null) mu(e, t, e.memoizedProps, r);
                else {
                    if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
                    if (n = an(vr.current), an(kt.current), al(t)) {
                        if (r = t.stateNode, n = t.memoizedProps, r[wt] = t, (o = r.nodeValue !== n) && (e = nt, e !== null)) switch (e.tag) {
                            case 3:
                                el(r.nodeValue, n, (e.mode & 1) !== 0);
                                break;
                            case 5:
                                e.memoizedProps.suppressHydrationWarning !== !0 && el(r.nodeValue, n, (e.mode & 1) !== 0)
                        }
                        o && (t.flags |= 4)
                    } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[wt] = t, t.stateNode = r
                }
                return $e(t), null;
            case 13:
                if (me(xe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                    if (ye && rt !== null && t.mode & 1 && !(t.flags & 128)) ya(), Pn(), t.flags |= 98560, o = !1;
                    else if (o = al(t), r !== null && r.dehydrated !== null) {
                        if (e === null) {
                            if (!o) throw Error(u(318));
                            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(u(317));
                            o[wt] = t
                        } else Pn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                        $e(t), o = !1
                    } else ht !== null && (Ei(ht), ht = null), o = !0;
                    if (!o) return t.flags & 65536 ? t : null
                }
                return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || xe.current & 1 ? Re === 0 && (Re = 3) : Ri())), t.updateQueue !== null && (t.flags |= 4), $e(t), null);
            case 4:
                return Fn(), mi(e, t), e === null && cr(t.stateNode.containerInfo), $e(t), null;
            case 10:
                return Bo(t.type._context), $e(t), null;
            case 17:
                return Ge(t.type) && rl(), $e(t), null;
            case 19:
                if (me(xe), o = t.memoizedState, o === null) return $e(t), null;
                if (r = (t.flags & 128) !== 0, i = o.rendering, i === null)
                    if (r) Nr(o, !1);
                    else {
                        if (Re !== 0 || e !== null && e.flags & 128)
                            for (e = t.child; e !== null;) {
                                if (i = hl(e), i !== null) {
                                    for (t.flags |= 128, Nr(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : {
                                        lanes: e.lanes,
                                        firstContext: e.firstContext
                                    }), n = n.sibling;
                                    return de(xe, xe.current & 1 | 2), t.child
                                }
                                e = e.sibling
                            }
                        o.tail !== null && Ne() > Dn && (t.flags |= 128, r = !0, Nr(o, !1), t.lanes = 4194304)
                    }
                else {
                    if (!r)
                        if (e = hl(i), e !== null) {
                            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Nr(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ye) return $e(t), null
                        } else 2 * Ne() - o.renderingStartTime > Dn && n !== 1073741824 && (t.flags |= 128, r = !0, Nr(o, !1), t.lanes = 4194304);
                    o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i)
                }
                return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ne(), t.sibling = null, n = xe.current, de(xe, r ? n & 1 | 2 : n & 1), t) : ($e(t), null);
            case 22:
            case 23:
                return _i(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? lt & 1073741824 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), null;
            case 24:
                return null;
            case 25:
                return null
        }
        throw Error(u(156, t.tag))
    }

    function Qd(e, t) {
        switch (Mo(t), t.tag) {
            case 1:
                return Ge(t.type) && rl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 3:
                return Fn(), me(Qe), me(Oe), Xo(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
            case 5:
                return Ko(t), null;
            case 13:
                if (me(xe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                    if (t.alternate === null) throw Error(u(340));
                    Pn()
                }
                return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 19:
                return me(xe), null;
            case 4:
                return Fn(), null;
            case 10:
                return Bo(t.type._context), null;
            case 22:
            case 23:
                return _i(), null;
            case 24:
                return null;
            default:
                return null
        }
    }
    var Sl = !1,
        He = !1,
        Gd = typeof WeakSet == "function" ? WeakSet : Set,
        z = null;

    function In(e, t) {
        var n = e.ref;
        if (n !== null)
            if (typeof n == "function") try {
                n(null)
            } catch (r) {
                ke(e, t, r)
            } else n.current = null
    }

    function gi(e, t, n) {
        try {
            n()
        } catch (r) {
            ke(e, t, r)
        }
    }
    var gu = !1;

    function Kd(e, t) {
        if (_o = Br, e = Ks(), wo(e)) {
            if ("selectionStart" in e) var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
            else e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var l = r.anchorOffset,
                        o = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType, o.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var i = 0,
                        c = -1,
                        d = -1,
                        x = 0,
                        C = 0,
                        E = e,
                        S = null;
                    t: for (;;) {
                        for (var P; E !== n || l !== 0 && E.nodeType !== 3 || (c = i + l), E !== o || r !== 0 && E.nodeType !== 3 || (d = i + r), E.nodeType === 3 && (i += E.nodeValue.length), (P = E.firstChild) !== null;) S = E, E = P;
                        for (;;) {
                            if (E === e) break t;
                            if (S === n && ++x === l && (c = i), S === o && ++C === r && (d = i), (P = E.nextSibling) !== null) break;
                            E = S, S = E.parentNode
                        }
                        E = P
                    }
                    n = c === -1 || d === -1 ? null : {
                        start: c,
                        end: d
                    }
                } else n = null
            }
            n = n || {
                start: 0,
                end: 0
            }
        } else n = null;
        for (Ro = {
                focusedElem: e,
                selectionRange: n
            }, Br = !1, z = t; z !== null;)
            if (t = z, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, z = e;
            else
                for (; z !== null;) {
                    t = z;
                    try {
                        var F = t.alternate;
                        if (t.flags & 1024) switch (t.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (F !== null) {
                                    var T = F.memoizedProps,
                                        Se = F.memoizedState,
                                        m = t.stateNode,
                                        f = m.getSnapshotBeforeUpdate(t.elementType === t.type ? T : mt(t.type, T), Se);
                                    m.__reactInternalSnapshotBeforeUpdate = f
                                }
                                break;
                            case 3:
                                var g = t.stateNode.containerInfo;
                                g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error(u(163))
                        }
                    } catch (_) {
                        ke(t, t.return, _)
                    }
                    if (e = t.sibling, e !== null) {
                        e.return = t.return, z = e;
                        break
                    }
                    z = t.return
                }
        return F = gu, gu = !1, F
    }

    function Sr(e, t, n) {
        var r = t.updateQueue;
        if (r = r !== null ? r.lastEffect : null, r !== null) {
            var l = r = r.next;
            do {
                if ((l.tag & e) === e) {
                    var o = l.destroy;
                    l.destroy = void 0, o !== void 0 && gi(t, n, o)
                }
                l = l.next
            } while (l !== r)
        }
    }

    function jl(e, t) {
        if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
            var n = t = t.next;
            do {
                if ((n.tag & e) === e) {
                    var r = n.create;
                    n.destroy = r()
                }
                n = n.next
            } while (n !== t)
        }
    }

    function vi(e) {
        var t = e.ref;
        if (t !== null) {
            var n = e.stateNode;
            switch (e.tag) {
                case 5:
                    e = n;
                    break;
                default:
                    e = n
            }
            typeof t == "function" ? t(e) : t.current = e
        }
    }

    function vu(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null, vu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[wt], delete t[fr], delete t[Lo], delete t[Pd], delete t[Ad])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
    }

    function yu(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }

    function xu(e) {
        e: for (;;) {
            for (; e.sibling === null;) {
                if (e.return === null || yu(e.return)) return null;
                e = e.return
            }
            for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
                if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
                e.child.return = e, e = e.child
            }
            if (!(e.flags & 2)) return e.stateNode
        }
    }

    function yi(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = tl));
        else if (r !== 4 && (e = e.child, e !== null))
            for (yi(e, t, n), e = e.sibling; e !== null;) yi(e, t, n), e = e.sibling
    }

    function xi(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (r !== 4 && (e = e.child, e !== null))
            for (xi(e, t, n), e = e.sibling; e !== null;) xi(e, t, n), e = e.sibling
    }
    var Te = null,
        gt = !1;

    function Wt(e, t, n) {
        for (n = n.child; n !== null;) wu(e, t, n), n = n.sibling
    }

    function wu(e, t, n) {
        if (xt && typeof xt.onCommitFiberUnmount == "function") try {
            xt.onCommitFiberUnmount(Mr, n)
        } catch {}
        switch (n.tag) {
            case 5:
                He || In(n, t);
            case 6:
                var r = Te,
                    l = gt;
                Te = null, Wt(e, t, n), Te = r, gt = l, Te !== null && (gt ? (e = Te, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Te.removeChild(n.stateNode));
                break;
            case 18:
                Te !== null && (gt ? (e = Te, n = n.stateNode, e.nodeType === 8 ? zo(e.parentNode, n) : e.nodeType === 1 && zo(e, n), tr(e)) : zo(Te, n.stateNode));
                break;
            case 4:
                r = Te, l = gt, Te = n.stateNode.containerInfo, gt = !0, Wt(e, t, n), Te = r, gt = l;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                if (!He && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                    l = r = r.next;
                    do {
                        var o = l,
                            i = o.destroy;
                        o = o.tag, i !== void 0 && (o & 2 || o & 4) && gi(n, t, i), l = l.next
                    } while (l !== r)
                }
                Wt(e, t, n);
                break;
            case 1:
                if (!He && (In(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                    r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
                } catch (c) {
                    ke(n, t, c)
                }
                Wt(e, t, n);
                break;
            case 21:
                Wt(e, t, n);
                break;
            case 22:
                n.mode & 1 ? (He = (r = He) || n.memoizedState !== null, Wt(e, t, n), He = r) : Wt(e, t, n);
                break;
            default:
                Wt(e, t, n)
        }
    }

    function ku(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new Gd), t.forEach(function (r) {
                var l = rf.bind(null, e, r);
                n.has(r) || (n.add(r), r.then(l, l))
            })
        }
    }

    function vt(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var r = 0; r < n.length; r++) {
                var l = n[r];
                try {
                    var o = e,
                        i = t,
                        c = i;
                    e: for (; c !== null;) {
                        switch (c.tag) {
                            case 5:
                                Te = c.stateNode, gt = !1;
                                break e;
                            case 3:
                                Te = c.stateNode.containerInfo, gt = !0;
                                break e;
                            case 4:
                                Te = c.stateNode.containerInfo, gt = !0;
                                break e
                        }
                        c = c.return
                    }
                    if (Te === null) throw Error(u(160));
                    wu(o, i, l), Te = null, gt = !1;
                    var d = l.alternate;
                    d !== null && (d.return = null), l.return = null
                } catch (x) {
                    ke(l, t, x)
                }
            }
        if (t.subtreeFlags & 12854)
            for (t = t.child; t !== null;) Nu(t, e), t = t.sibling
    }

    function Nu(e, t) {
        var n = e.alternate,
            r = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                if (vt(t, e), St(e), r & 4) {
                    try {
                        Sr(3, e, e.return), jl(3, e)
                    } catch (T) {
                        ke(e, e.return, T)
                    }
                    try {
                        Sr(5, e, e.return)
                    } catch (T) {
                        ke(e, e.return, T)
                    }
                }
                break;
            case 1:
                vt(t, e), St(e), r & 512 && n !== null && In(n, n.return);
                break;
            case 5:
                if (vt(t, e), St(e), r & 512 && n !== null && In(n, n.return), e.flags & 32) {
                    var l = e.stateNode;
                    try {
                        Vn(l, "")
                    } catch (T) {
                        ke(e, e.return, T)
                    }
                }
                if (r & 4 && (l = e.stateNode, l != null)) {
                    var o = e.memoizedProps,
                        i = n !== null ? n.memoizedProps : o,
                        c = e.type,
                        d = e.updateQueue;
                    if (e.updateQueue = null, d !== null) try {
                        c === "input" && o.type === "radio" && o.name != null && Xi(l, o), Yl(c, i);
                        var x = Yl(c, o);
                        for (i = 0; i < d.length; i += 2) {
                            var C = d[i],
                                E = d[i + 1];
                            C === "style" ? ls(l, E) : C === "dangerouslySetInnerHTML" ? ns(l, E) : C === "children" ? Vn(l, E) : Ee(l, C, E, x)
                        }
                        switch (c) {
                            case "input":
                                Vl(l, o);
                                break;
                            case "textarea":
                                qi(l, o);
                                break;
                            case "select":
                                var S = l._wrapperState.wasMultiple;
                                l._wrapperState.wasMultiple = !!o.multiple;
                                var P = o.value;
                                P != null ? mn(l, !!o.multiple, P, !1) : S !== !!o.multiple && (o.defaultValue != null ? mn(l, !!o.multiple, o.defaultValue, !0) : mn(l, !!o.multiple, o.multiple ? [] : "", !1))
                        }
                        l[fr] = o
                    } catch (T) {
                        ke(e, e.return, T)
                    }
                }
                break;
            case 6:
                if (vt(t, e), St(e), r & 4) {
                    if (e.stateNode === null) throw Error(u(162));
                    l = e.stateNode, o = e.memoizedProps;
                    try {
                        l.nodeValue = o
                    } catch (T) {
                        ke(e, e.return, T)
                    }
                }
                break;
            case 3:
                if (vt(t, e), St(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                    tr(t.containerInfo)
                } catch (T) {
                    ke(e, e.return, T)
                }
                break;
            case 4:
                vt(t, e), St(e);
                break;
            case 13:
                vt(t, e), St(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Ni = Ne())), r & 4 && ku(e);
                break;
            case 22:
                if (C = n !== null && n.memoizedState !== null, e.mode & 1 ? (He = (x = He) || C, vt(t, e), He = x) : vt(t, e), St(e), r & 8192) {
                    if (x = e.memoizedState !== null, (e.stateNode.isHidden = x) && !C && e.mode & 1)
                        for (z = e, C = e.child; C !== null;) {
                            for (E = z = C; z !== null;) {
                                switch (S = z, P = S.child, S.tag) {
                                    case 0:
                                    case 11:
                                    case 14:
                                    case 15:
                                        Sr(4, S, S.return);
                                        break;
                                    case 1:
                                        In(S, S.return);
                                        var F = S.stateNode;
                                        if (typeof F.componentWillUnmount == "function") {
                                            r = S, n = S.return;
                                            try {
                                                t = r, F.props = t.memoizedProps, F.state = t.memoizedState, F.componentWillUnmount()
                                            } catch (T) {
                                                ke(r, n, T)
                                            }
                                        }
                                        break;
                                    case 5:
                                        In(S, S.return);
                                        break;
                                    case 22:
                                        if (S.memoizedState !== null) {
                                            Cu(E);
                                            continue
                                        }
                                }
                                P !== null ? (P.return = S, z = P) : Cu(E)
                            }
                            C = C.sibling
                        }
                    e: for (C = null, E = e;;) {
                        if (E.tag === 5) {
                            if (C === null) {
                                C = E;
                                try {
                                    l = E.stateNode, x ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (c = E.stateNode, d = E.memoizedProps.style, i = d != null && d.hasOwnProperty("display") ? d.display : null, c.style.display = rs("display", i))
                                } catch (T) {
                                    ke(e, e.return, T)
                                }
                            }
                        } else if (E.tag === 6) {
                            if (C === null) try {
                                E.stateNode.nodeValue = x ? "" : E.memoizedProps
                            } catch (T) {
                                ke(e, e.return, T)
                            }
                        } else if ((E.tag !== 22 && E.tag !== 23 || E.memoizedState === null || E === e) && E.child !== null) {
                            E.child.return = E, E = E.child;
                            continue
                        }
                        if (E === e) break e;
                        for (; E.sibling === null;) {
                            if (E.return === null || E.return === e) break e;
                            C === E && (C = null), E = E.return
                        }
                        C === E && (C = null), E.sibling.return = E.return, E = E.sibling
                    }
                }
                break;
            case 19:
                vt(t, e), St(e), r & 4 && ku(e);
                break;
            case 21:
                break;
            default:
                vt(t, e), St(e)
        }
    }

    function St(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                e: {
                    for (var n = e.return; n !== null;) {
                        if (yu(n)) {
                            var r = n;
                            break e
                        }
                        n = n.return
                    }
                    throw Error(u(160))
                }
                switch (r.tag) {
                    case 5:
                        var l = r.stateNode;
                        r.flags & 32 && (Vn(l, ""), r.flags &= -33);
                        var o = xu(e);
                        xi(e, o, l);
                        break;
                    case 3:
                    case 4:
                        var i = r.stateNode.containerInfo,
                            c = xu(e);
                        yi(e, c, i);
                        break;
                    default:
                        throw Error(u(161))
                }
            }
            catch (d) {
                ke(e, e.return, d)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }

    function Yd(e, t, n) {
        z = e, Su(e)
    }

    function Su(e, t, n) {
        for (var r = (e.mode & 1) !== 0; z !== null;) {
            var l = z,
                o = l.child;
            if (l.tag === 22 && r) {
                var i = l.memoizedState !== null || Sl;
                if (!i) {
                    var c = l.alternate,
                        d = c !== null && c.memoizedState !== null || He;
                    c = Sl;
                    var x = He;
                    if (Sl = i, (He = d) && !x)
                        for (z = l; z !== null;) i = z, d = i.child, i.tag === 22 && i.memoizedState !== null ? Eu(l) : d !== null ? (d.return = i, z = d) : Eu(l);
                    for (; o !== null;) z = o, Su(o), o = o.sibling;
                    z = l, Sl = c, He = x
                }
                ju(e)
            } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, z = o) : ju(e)
        }
    }

    function ju(e) {
        for (; z !== null;) {
            var t = z;
            if (t.flags & 8772) {
                var n = t.alternate;
                try {
                    if (t.flags & 8772) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            He || jl(5, t);
                            break;
                        case 1:
                            var r = t.stateNode;
                            if (t.flags & 4 && !He)
                                if (n === null) r.componentDidMount();
                                else {
                                    var l = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
                                    r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                                } var o = t.updateQueue;
                            o !== null && Ca(t, o, r);
                            break;
                        case 3:
                            var i = t.updateQueue;
                            if (i !== null) {
                                if (n = null, t.child !== null) switch (t.child.tag) {
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode
                                }
                                Ca(t, i, n)
                            }
                            break;
                        case 5:
                            var c = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = c;
                                var d = t.memoizedProps;
                                switch (t.type) {
                                    case "button":
                                    case "input":
                                    case "select":
                                    case "textarea":
                                        d.autoFocus && n.focus();
                                        break;
                                    case "img":
                                        d.src && (n.src = d.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var x = t.alternate;
                                if (x !== null) {
                                    var C = x.memoizedState;
                                    if (C !== null) {
                                        var E = C.dehydrated;
                                        E !== null && tr(E)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(u(163))
                    }
                    He || t.flags & 512 && vi(t)
                } catch (S) {
                    ke(t, t.return, S)
                }
            }
            if (t === e) {
                z = null;
                break
            }
            if (n = t.sibling, n !== null) {
                n.return = t.return, z = n;
                break
            }
            z = t.return
        }
    }

    function Cu(e) {
        for (; z !== null;) {
            var t = z;
            if (t === e) {
                z = null;
                break
            }
            var n = t.sibling;
            if (n !== null) {
                n.return = t.return, z = n;
                break
            }
            z = t.return
        }
    }

    function Eu(e) {
        for (; z !== null;) {
            var t = z;
            try {
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        var n = t.return;
                        try {
                            jl(4, t)
                        } catch (d) {
                            ke(t, n, d)
                        }
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (typeof r.componentDidMount == "function") {
                            var l = t.return;
                            try {
                                r.componentDidMount()
                            } catch (d) {
                                ke(t, l, d)
                            }
                        }
                        var o = t.return;
                        try {
                            vi(t)
                        } catch (d) {
                            ke(t, o, d)
                        }
                        break;
                    case 5:
                        var i = t.return;
                        try {
                            vi(t)
                        } catch (d) {
                            ke(t, i, d)
                        }
                }
            } catch (d) {
                ke(t, t.return, d)
            }
            if (t === e) {
                z = null;
                break
            }
            var c = t.sibling;
            if (c !== null) {
                c.return = t.return, z = c;
                break
            }
            z = t.return
        }
    }
    var Xd = Math.ceil,
        Cl = ae.ReactCurrentDispatcher,
        wi = ae.ReactCurrentOwner,
        ut = ae.ReactCurrentBatchConfig,
        q = 0,
        ze = null,
        Ce = null,
        Ie = 0,
        lt = 0,
        Mn = Ut(0),
        Re = 0,
        jr = null,
        cn = 0,
        El = 0,
        ki = 0,
        Cr = null,
        Ye = null,
        Ni = 0,
        Dn = 1 / 0,
        At = null,
        bl = !1,
        Si = null,
        Qt = null,
        _l = !1,
        Gt = null,
        Rl = 0,
        Er = 0,
        ji = null,
        Pl = -1,
        Al = 0;

    function We() {
        return q & 6 ? Ne() : Pl !== -1 ? Pl : Pl = Ne()
    }

    function Kt(e) {
        return e.mode & 1 ? q & 2 && Ie !== 0 ? Ie & -Ie : Ld.transition !== null ? (Al === 0 && (Al = xs()), Al) : (e = ie, e !== 0 || (e = window.event, e = e === void 0 ? 16 : _s(e.type)), e) : 1
    }

    function yt(e, t, n, r) {
        if (50 < Er) throw Er = 0, ji = null, Error(u(185));
        Xn(e, n, r), (!(q & 2) || e !== ze) && (e === ze && (!(q & 2) && (El |= n), Re === 4 && Yt(e, Ie)), Xe(e, r), n === 1 && q === 0 && !(t.mode & 1) && (Dn = Ne() + 500, ol && Ht()))
    }

    function Xe(e, t) {
        var n = e.callbackNode;
        Lc(e, t);
        var r = Ur(e, e === ze ? Ie : 0);
        if (r === 0) n !== null && gs(n), e.callbackNode = null, e.callbackPriority = 0;
        else if (t = r & -r, e.callbackPriority !== t) {
            if (n != null && gs(n), t === 1) e.tag === 0 ? zd(_u.bind(null, e)) : pa(_u.bind(null, e)), _d(function () {
                !(q & 6) && Ht()
            }), n = null;
            else {
                switch (ws(r)) {
                    case 1:
                        n = no;
                        break;
                    case 4:
                        n = vs;
                        break;
                    case 16:
                        n = Ir;
                        break;
                    case 536870912:
                        n = ys;
                        break;
                    default:
                        n = Ir
                }
                n = Iu(n, bu.bind(null, e))
            }
            e.callbackPriority = t, e.callbackNode = n
        }
    }

    function bu(e, t) {
        if (Pl = -1, Al = 0, q & 6) throw Error(u(327));
        var n = e.callbackNode;
        if (On() && e.callbackNode !== n) return null;
        var r = Ur(e, e === ze ? Ie : 0);
        if (r === 0) return null;
        if (r & 30 || r & e.expiredLanes || t) t = zl(e, r);
        else {
            t = r;
            var l = q;
            q |= 2;
            var o = Pu();
            (ze !== e || Ie !== t) && (At = null, Dn = Ne() + 500, fn(e, t));
            do try {
                qd();
                break
            } catch (c) {
                Ru(e, c)
            }
            while (!0);
            Ho(), Cl.current = o, q = l, Ce !== null ? t = 0 : (ze = null, Ie = 0, t = Re)
        }
        if (t !== 0) {
            if (t === 2 && (l = ro(e), l !== 0 && (r = l, t = Ci(e, l))), t === 1) throw n = jr, fn(e, 0), Yt(e, r), Xe(e, Ne()), n;
            if (t === 6) Yt(e, r);
            else {
                if (l = e.current.alternate, !(r & 30) && !Zd(l) && (t = zl(e, r), t === 2 && (o = ro(e), o !== 0 && (r = o, t = Ci(e, o))), t === 1)) throw n = jr, fn(e, 0), Yt(e, r), Xe(e, Ne()), n;
                switch (e.finishedWork = l, e.finishedLanes = r, t) {
                    case 0:
                    case 1:
                        throw Error(u(345));
                    case 2:
                        pn(e, Ye, At);
                        break;
                    case 3:
                        if (Yt(e, r), (r & 130023424) === r && (t = Ni + 500 - Ne(), 10 < t)) {
                            if (Ur(e, 0) !== 0) break;
                            if (l = e.suspendedLanes, (l & r) !== r) {
                                We(), e.pingedLanes |= e.suspendedLanes & l;
                                break
                            }
                            e.timeoutHandle = Ao(pn.bind(null, e, Ye, At), t);
                            break
                        }
                        pn(e, Ye, At);
                        break;
                    case 4:
                        if (Yt(e, r), (r & 4194240) === r) break;
                        for (t = e.eventTimes, l = -1; 0 < r;) {
                            var i = 31 - ft(r);
                            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o
                        }
                        if (r = l, r = Ne() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Xd(r / 1960)) - r, 10 < r) {
                            e.timeoutHandle = Ao(pn.bind(null, e, Ye, At), r);
                            break
                        }
                        pn(e, Ye, At);
                        break;
                    case 5:
                        pn(e, Ye, At);
                        break;
                    default:
                        throw Error(u(329))
                }
            }
        }
        return Xe(e, Ne()), e.callbackNode === n ? bu.bind(null, e) : null
    }

    function Ci(e, t) {
        var n = Cr;
        return e.current.memoizedState.isDehydrated && (fn(e, t).flags |= 256), e = zl(e, t), e !== 2 && (t = Ye, Ye = n, t !== null && Ei(t)), e
    }

    function Ei(e) {
        Ye === null ? Ye = e : Ye.push.apply(Ye, e)
    }

    function Zd(e) {
        for (var t = e;;) {
            if (t.flags & 16384) {
                var n = t.updateQueue;
                if (n !== null && (n = n.stores, n !== null))
                    for (var r = 0; r < n.length; r++) {
                        var l = n[r],
                            o = l.getSnapshot;
                        l = l.value;
                        try {
                            if (!pt(o(), l)) return !1
                        } catch {
                            return !1
                        }
                    }
            }
            if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
            else {
                if (t === e) break;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === e) return !0;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
        }
        return !0
    }

    function Yt(e, t) {
        for (t &= ~ki, t &= ~El, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
            var n = 31 - ft(t),
                r = 1 << n;
            e[n] = -1, t &= ~r
        }
    }

    function _u(e) {
        if (q & 6) throw Error(u(327));
        On();
        var t = Ur(e, 0);
        if (!(t & 1)) return Xe(e, Ne()), null;
        var n = zl(e, t);
        if (e.tag !== 0 && n === 2) {
            var r = ro(e);
            r !== 0 && (t = r, n = Ci(e, r))
        }
        if (n === 1) throw n = jr, fn(e, 0), Yt(e, t), Xe(e, Ne()), n;
        if (n === 6) throw Error(u(345));
        return e.finishedWork = e.current.alternate, e.finishedLanes = t, pn(e, Ye, At), Xe(e, Ne()), null
    }

    function bi(e, t) {
        var n = q;
        q |= 1;
        try {
            return e(t)
        } finally {
            q = n, q === 0 && (Dn = Ne() + 500, ol && Ht())
        }
    }

    function dn(e) {
        Gt !== null && Gt.tag === 0 && !(q & 6) && On();
        var t = q;
        q |= 1;
        var n = ut.transition,
            r = ie;
        try {
            if (ut.transition = null, ie = 1, e) return e()
        } finally {
            ie = r, ut.transition = n, q = t, !(q & 6) && Ht()
        }
    }

    function _i() {
        lt = Mn.current, me(Mn)
    }

    function fn(e, t) {
        e.finishedWork = null, e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1, bd(n)), Ce !== null)
            for (n = Ce.return; n !== null;) {
                var r = n;
                switch (Mo(r), r.tag) {
                    case 1:
                        r = r.type.childContextTypes, r != null && rl();
                        break;
                    case 3:
                        Fn(), me(Qe), me(Oe), Xo();
                        break;
                    case 5:
                        Ko(r);
                        break;
                    case 4:
                        Fn();
                        break;
                    case 13:
                        me(xe);
                        break;
                    case 19:
                        me(xe);
                        break;
                    case 10:
                        Bo(r.type._context);
                        break;
                    case 22:
                    case 23:
                        _i()
                }
                n = n.return
            }
        if (ze = e, Ce = e = Xt(e.current, null), Ie = lt = t, Re = 0, jr = null, ki = El = cn = 0, Ye = Cr = null, sn !== null) {
            for (t = 0; t < sn.length; t++)
                if (n = sn[t], r = n.interleaved, r !== null) {
                    n.interleaved = null;
                    var l = r.next,
                        o = n.pending;
                    if (o !== null) {
                        var i = o.next;
                        o.next = l, r.next = i
                    }
                    n.pending = r
                } sn = null
        }
        return e
    }

    function Ru(e, t) {
        do {
            var n = Ce;
            try {
                if (Ho(), ml.current = xl, gl) {
                    for (var r = we.memoizedState; r !== null;) {
                        var l = r.queue;
                        l !== null && (l.pending = null), r = r.next
                    }
                    gl = !1
                }
                if (un = 0, Ae = _e = we = null, yr = !1, xr = 0, wi.current = null, n === null || n.return === null) {
                    Re = 1, jr = t, Ce = null;
                    break
                }
                e: {
                    var o = e,
                        i = n.return,
                        c = n,
                        d = t;
                    if (t = Ie, c.flags |= 32768, d !== null && typeof d == "object" && typeof d.then == "function") {
                        var x = d,
                            C = c,
                            E = C.tag;
                        if (!(C.mode & 1) && (E === 0 || E === 11 || E === 15)) {
                            var S = C.alternate;
                            S ? (C.updateQueue = S.updateQueue, C.memoizedState = S.memoizedState, C.lanes = S.lanes) : (C.updateQueue = null, C.memoizedState = null)
                        }
                        var P = eu(i);
                        if (P !== null) {
                            P.flags &= -257, tu(P, i, c, o, t), P.mode & 1 && qa(o, x, t), t = P, d = x;
                            var F = t.updateQueue;
                            if (F === null) {
                                var T = new Set;
                                T.add(d), t.updateQueue = T
                            } else F.add(d);
                            break e
                        } else {
                            if (!(t & 1)) {
                                qa(o, x, t), Ri();
                                break e
                            }
                            d = Error(u(426))
                        }
                    } else if (ye && c.mode & 1) {
                        var Se = eu(i);
                        if (Se !== null) {
                            !(Se.flags & 65536) && (Se.flags |= 256), tu(Se, i, c, o, t), Uo(Tn(d, c));
                            break e
                        }
                    }
                    o = d = Tn(d, c),
                    Re !== 4 && (Re = 2),
                    Cr === null ? Cr = [o] : Cr.push(o),
                    o = i;do {
                        switch (o.tag) {
                            case 3:
                                o.flags |= 65536, t &= -t, o.lanes |= t;
                                var m = Za(o, d, t);
                                ja(o, m);
                                break e;
                            case 1:
                                c = d;
                                var f = o.type,
                                    g = o.stateNode;
                                if (!(o.flags & 128) && (typeof f.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Qt === null || !Qt.has(g)))) {
                                    o.flags |= 65536, t &= -t, o.lanes |= t;
                                    var _ = Ja(o, c, t);
                                    ja(o, _);
                                    break e
                                }
                        }
                        o = o.return
                    } while (o !== null)
                }
                zu(n)
            } catch (I) {
                t = I, Ce === n && n !== null && (Ce = n = n.return);
                continue
            }
            break
        } while (!0)
    }

    function Pu() {
        var e = Cl.current;
        return Cl.current = xl, e === null ? xl : e
    }

    function Ri() {
        (Re === 0 || Re === 3 || Re === 2) && (Re = 4), ze === null || !(cn & 268435455) && !(El & 268435455) || Yt(ze, Ie)
    }

    function zl(e, t) {
        var n = q;
        q |= 2;
        var r = Pu();
        (ze !== e || Ie !== t) && (At = null, fn(e, t));
        do try {
            Jd();
            break
        } catch (l) {
            Ru(e, l)
        }
        while (!0);
        if (Ho(), q = n, Cl.current = r, Ce !== null) throw Error(u(261));
        return ze = null, Ie = 0, Re
    }

    function Jd() {
        for (; Ce !== null;) Au(Ce)
    }

    function qd() {
        for (; Ce !== null && !jc();) Au(Ce)
    }

    function Au(e) {
        var t = Tu(e.alternate, e, lt);
        e.memoizedProps = e.pendingProps, t === null ? zu(e) : Ce = t, wi.current = null
    }

    function zu(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return, t.flags & 32768) {
                if (n = Qd(n, t), n !== null) {
                    n.flags &= 32767, Ce = n;
                    return
                }
                if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
                else {
                    Re = 6, Ce = null;
                    return
                }
            } else if (n = Wd(n, t, lt), n !== null) {
                Ce = n;
                return
            }
            if (t = t.sibling, t !== null) {
                Ce = t;
                return
            }
            Ce = t = e
        } while (t !== null);
        Re === 0 && (Re = 5)
    }

    function pn(e, t, n) {
        var r = ie,
            l = ut.transition;
        try {
            ut.transition = null, ie = 1, ef(e, t, n, r)
        } finally {
            ut.transition = l, ie = r
        }
        return null
    }

    function ef(e, t, n, r) {
        do On(); while (Gt !== null);
        if (q & 6) throw Error(u(327));
        n = e.finishedWork;
        var l = e.finishedLanes;
        if (n === null) return null;
        if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
        e.callbackNode = null, e.callbackPriority = 0;
        var o = n.lanes | n.childLanes;
        if (Fc(e, o), e === ze && (Ce = ze = null, Ie = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || _l || (_l = !0, Iu(Ir, function () {
                return On(), null
            })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
            o = ut.transition, ut.transition = null;
            var i = ie;
            ie = 1;
            var c = q;
            q |= 4, wi.current = null, Kd(e, n), Nu(n, e), wd(Ro), Br = !!_o, Ro = _o = null, e.current = n, Yd(n), Cc(), q = c, ie = i, ut.transition = o
        } else e.current = n;
        if (_l && (_l = !1, Gt = e, Rl = l), o = e.pendingLanes, o === 0 && (Qt = null), _c(n.stateNode), Xe(e, Ne()), t !== null)
            for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, {
                componentStack: l.stack,
                digest: l.digest
            });
        if (bl) throw bl = !1, e = Si, Si = null, e;
        return Rl & 1 && e.tag !== 0 && On(), o = e.pendingLanes, o & 1 ? e === ji ? Er++ : (Er = 0, ji = e) : Er = 0, Ht(), null
    }

    function On() {
        if (Gt !== null) {
            var e = ws(Rl),
                t = ut.transition,
                n = ie;
            try {
                if (ut.transition = null, ie = 16 > e ? 16 : e, Gt === null) var r = !1;
                else {
                    if (e = Gt, Gt = null, Rl = 0, q & 6) throw Error(u(331));
                    var l = q;
                    for (q |= 4, z = e.current; z !== null;) {
                        var o = z,
                            i = o.child;
                        if (z.flags & 16) {
                            var c = o.deletions;
                            if (c !== null) {
                                for (var d = 0; d < c.length; d++) {
                                    var x = c[d];
                                    for (z = x; z !== null;) {
                                        var C = z;
                                        switch (C.tag) {
                                            case 0:
                                            case 11:
                                            case 15:
                                                Sr(8, C, o)
                                        }
                                        var E = C.child;
                                        if (E !== null) E.return = C, z = E;
                                        else
                                            for (; z !== null;) {
                                                C = z;
                                                var S = C.sibling,
                                                    P = C.return;
                                                if (vu(C), C === x) {
                                                    z = null;
                                                    break
                                                }
                                                if (S !== null) {
                                                    S.return = P, z = S;
                                                    break
                                                }
                                                z = P
                                            }
                                    }
                                }
                                var F = o.alternate;
                                if (F !== null) {
                                    var T = F.child;
                                    if (T !== null) {
                                        F.child = null;
                                        do {
                                            var Se = T.sibling;
                                            T.sibling = null, T = Se
                                        } while (T !== null)
                                    }
                                }
                                z = o
                            }
                        }
                        if (o.subtreeFlags & 2064 && i !== null) i.return = o, z = i;
                        else e: for (; z !== null;) {
                            if (o = z, o.flags & 2048) switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Sr(9, o, o.return)
                            }
                            var m = o.sibling;
                            if (m !== null) {
                                m.return = o.return, z = m;
                                break e
                            }
                            z = o.return
                        }
                    }
                    var f = e.current;
                    for (z = f; z !== null;) {
                        i = z;
                        var g = i.child;
                        if (i.subtreeFlags & 2064 && g !== null) g.return = i, z = g;
                        else e: for (i = f; z !== null;) {
                            if (c = z, c.flags & 2048) try {
                                switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        jl(9, c)
                                }
                            } catch (I) {
                                ke(c, c.return, I)
                            }
                            if (c === i) {
                                z = null;
                                break e
                            }
                            var _ = c.sibling;
                            if (_ !== null) {
                                _.return = c.return, z = _;
                                break e
                            }
                            z = c.return
                        }
                    }
                    if (q = l, Ht(), xt && typeof xt.onPostCommitFiberRoot == "function") try {
                        xt.onPostCommitFiberRoot(Mr, e)
                    } catch {}
                    r = !0
                }
                return r
            } finally {
                ie = n, ut.transition = t
            }
        }
        return !1
    }

    function Lu(e, t, n) {
        t = Tn(n, t), t = Za(e, t, 1), e = Vt(e, t, 1), t = We(), e !== null && (Xn(e, 1, t), Xe(e, t))
    }

    function ke(e, t, n) {
        if (e.tag === 3) Lu(e, e, n);
        else
            for (; t !== null;) {
                if (t.tag === 3) {
                    Lu(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var r = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Qt === null || !Qt.has(r))) {
                        e = Tn(n, e), e = Ja(t, e, 1), t = Vt(t, e, 1), e = We(), t !== null && (Xn(t, 1, e), Xe(t, e));
                        break
                    }
                }
                t = t.return
            }
    }

    function tf(e, t, n) {
        var r = e.pingCache;
        r !== null && r.delete(t), t = We(), e.pingedLanes |= e.suspendedLanes & n, ze === e && (Ie & n) === n && (Re === 4 || Re === 3 && (Ie & 130023424) === Ie && 500 > Ne() - Ni ? fn(e, 0) : ki |= n), Xe(e, t)
    }

    function Fu(e, t) {
        t === 0 && (e.mode & 1 ? (t = Or, Or <<= 1, !(Or & 130023424) && (Or = 4194304)) : t = 1);
        var n = We();
        e = _t(e, t), e !== null && (Xn(e, t, n), Xe(e, n))
    }

    function nf(e) {
        var t = e.memoizedState,
            n = 0;
        t !== null && (n = t.retryLane), Fu(e, n)
    }

    function rf(e, t) {
        var n = 0;
        switch (e.tag) {
            case 13:
                var r = e.stateNode,
                    l = e.memoizedState;
                l !== null && (n = l.retryLane);
                break;
            case 19:
                r = e.stateNode;
                break;
            default:
                throw Error(u(314))
        }
        r !== null && r.delete(t), Fu(e, n)
    }
    var Tu;
    Tu = function (e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps || Qe.current) Ke = !0;
            else {
                if (!(e.lanes & n) && !(t.flags & 128)) return Ke = !1, Vd(e, t, n);
                Ke = !!(e.flags & 131072)
            }
        else Ke = !1, ye && t.flags & 1048576 && ha(t, sl, t.index);
        switch (t.lanes = 0, t.tag) {
            case 2:
                var r = t.type;
                Nl(e, t), e = t.pendingProps;
                var l = bn(t, Oe.current);
                Ln(t, n), l = qo(null, t, r, e, l, n);
                var o = ei();
                return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ge(r) ? (o = !0, ll(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Qo(t), l.updater = wl, t.stateNode = l, l._reactInternals = t, ii(t, r, e, n), t = ci(null, t, r, !0, o, n)) : (t.tag = 0, ye && o && Io(t), Ve(null, t, l, n), t = t.child), t;
            case 16:
                r = t.elementType;
                e: {
                    switch (Nl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = of (r), e = mt(r, e), l) {
                        case 0:
                            t = ui(null, t, r, e, n);
                            break e;
                        case 1:
                            t = su(null, t, r, e, n);
                            break e;
                        case 11:
                            t = nu(null, t, r, e, n);
                            break e;
                        case 14:
                            t = ru(null, t, r, mt(r.type, e), n);
                            break e
                    }
                    throw Error(u(306, r, ""))
                }
                return t;
            case 0:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), ui(e, t, r, l, n);
            case 1:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), su(e, t, r, l, n);
            case 3:
                e: {
                    if (au(t), e === null) throw Error(u(387));r = t.pendingProps,
                    o = t.memoizedState,
                    l = o.element,
                    Sa(e, t),
                    pl(t, r, null, n);
                    var i = t.memoizedState;
                    if (r = i.element, o.isDehydrated)
                        if (o = {
                                element: r,
                                isDehydrated: !1,
                                cache: i.cache,
                                pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                                transitions: i.transitions
                            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                            l = Tn(Error(u(423)), t), t = uu(e, t, r, n, l);
                            break e
                        } else if (r !== l) {
                        l = Tn(Error(u(424)), t), t = uu(e, t, r, n, l);
                        break e
                    } else
                        for (rt = Ot(t.stateNode.containerInfo.firstChild), nt = t, ye = !0, ht = null, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                    else {
                        if (Pn(), r === l) {
                            t = Pt(e, t, n);
                            break e
                        }
                        Ve(e, t, r, n)
                    }
                    t = t.child
                }
                return t;
            case 5:
                return Ea(t), e === null && Oo(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Po(r, l) ? i = null : o !== null && Po(r, o) && (t.flags |= 32), iu(e, t), Ve(e, t, i, n), t.child;
            case 6:
                return e === null && Oo(t), null;
            case 13:
                return cu(e, t, n);
            case 4:
                return Go(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = An(t, null, r, n) : Ve(e, t, r, n), t.child;
            case 11:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), nu(e, t, r, l, n);
            case 7:
                return Ve(e, t, t.pendingProps, n), t.child;
            case 8:
                return Ve(e, t, t.pendingProps.children, n), t.child;
            case 12:
                return Ve(e, t, t.pendingProps.children, n), t.child;
            case 10:
                e: {
                    if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, de(cl, r._currentValue), r._currentValue = i, o !== null)
                        if (pt(o.value, i)) {
                            if (o.children === l.children && !Qe.current) {
                                t = Pt(e, t, n);
                                break e
                            }
                        } else
                            for (o = t.child, o !== null && (o.return = t); o !== null;) {
                                var c = o.dependencies;
                                if (c !== null) {
                                    i = o.child;
                                    for (var d = c.firstContext; d !== null;) {
                                        if (d.context === r) {
                                            if (o.tag === 1) {
                                                d = Rt(-1, n & -n), d.tag = 2;
                                                var x = o.updateQueue;
                                                if (x !== null) {
                                                    x = x.shared;
                                                    var C = x.pending;
                                                    C === null ? d.next = d : (d.next = C.next, C.next = d), x.pending = d
                                                }
                                            }
                                            o.lanes |= n, d = o.alternate, d !== null && (d.lanes |= n), Vo(o.return, n, t), c.lanes |= n;
                                            break
                                        }
                                        d = d.next
                                    }
                                } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
                                else if (o.tag === 18) {
                                    if (i = o.return, i === null) throw Error(u(341));
                                    i.lanes |= n, c = i.alternate, c !== null && (c.lanes |= n), Vo(i, n, t), i = o.sibling
                                } else i = o.child;
                                if (i !== null) i.return = o;
                                else
                                    for (i = o; i !== null;) {
                                        if (i === t) {
                                            i = null;
                                            break
                                        }
                                        if (o = i.sibling, o !== null) {
                                            o.return = i.return, i = o;
                                            break
                                        }
                                        i = i.return
                                    }
                                o = i
                            }
                    Ve(e, t, l.children, n),
                    t = t.child
                }
                return t;
            case 9:
                return l = t.type, r = t.pendingProps.children, Ln(t, n), l = st(l), r = r(l), t.flags |= 1, Ve(e, t, r, n), t.child;
            case 14:
                return r = t.type, l = mt(r, t.pendingProps), l = mt(r.type, l), ru(e, t, r, l, n);
            case 15:
                return lu(e, t, t.type, t.pendingProps, n);
            case 17:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Nl(e, t), t.tag = 1, Ge(r) ? (e = !0, ll(t)) : e = !1, Ln(t, n), Ya(t, r, l), ii(t, r, l, n), ci(null, t, r, !0, e, n);
            case 19:
                return fu(e, t, n);
            case 22:
                return ou(e, t, n)
        }
        throw Error(u(156, t.tag))
    };

    function Iu(e, t) {
        return ms(e, t)
    }

    function lf(e, t, n, r) {
        this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function ct(e, t, n, r) {
        return new lf(e, t, n, r)
    }

    function Pi(e) {
        return e = e.prototype, !(!e || !e.isReactComponent)
    }

    function of (e) {
        if (typeof e == "function") return Pi(e) ? 1 : 0;
        if (e != null) {
            if (e = e.$$typeof, e === J) return 11;
            if (e === qe) return 14
        }
        return 2
    }

    function Xt(e, t) {
        var n = e.alternate;
        return n === null ? (n = ct(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
    }

    function Ll(e, t, n, r, l, o) {
        var i = 2;
        if (r = e, typeof e == "function") Pi(e) && (i = 1);
        else if (typeof e == "string") i = 5;
        else e: switch (e) {
            case G:
                return hn(n.children, l, o, t);
            case ue:
                i = 8, l |= 8;
                break;
            case Fe:
                return e = ct(12, n, t, l | 2), e.elementType = Fe, e.lanes = o, e;
            case Me:
                return e = ct(13, n, t, l), e.elementType = Me, e.lanes = o, e;
            case De:
                return e = ct(19, n, t, l), e.elementType = De, e.lanes = o, e;
            case pe:
                return Fl(n, l, o, t);
            default:
                if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                    case Je:
                        i = 10;
                        break e;
                    case dt:
                        i = 9;
                        break e;
                    case J:
                        i = 11;
                        break e;
                    case qe:
                        i = 14;
                        break e;
                    case be:
                        i = 16, r = null;
                        break e
                }
                throw Error(u(130, e == null ? e : typeof e, ""))
        }
        return t = ct(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t
    }

    function hn(e, t, n, r) {
        return e = ct(7, e, r, t), e.lanes = n, e
    }

    function Fl(e, t, n, r) {
        return e = ct(22, e, r, t), e.elementType = pe, e.lanes = n, e.stateNode = {
            isHidden: !1
        }, e
    }

    function Ai(e, t, n) {
        return e = ct(6, e, null, t), e.lanes = n, e
    }

    function zi(e, t, n) {
        return t = ct(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        }, t
    }

    function sf(e, t, n, r, l) {
        this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = lo(0), this.expirationTimes = lo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lo(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null
    }

    function Li(e, t, n, r, l, o, i, c, d) {
        return e = new sf(e, t, n, c, d), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = ct(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        }, Qo(o), e
    }

    function af(e, t, n) {
        var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: je,
            key: r == null ? null : "" + r,
            children: e,
            containerInfo: t,
            implementation: n
        }
    }

    function Mu(e) {
        if (!e) return $t;
        e = e._reactInternals;
        e: {
            if (tn(e) !== e || e.tag !== 1) throw Error(u(170));
            var t = e;do {
                switch (t.tag) {
                    case 3:
                        t = t.stateNode.context;
                        break e;
                    case 1:
                        if (Ge(t.type)) {
                            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                            break e
                        }
                }
                t = t.return
            } while (t !== null);
            throw Error(u(171))
        }
        if (e.tag === 1) {
            var n = e.type;
            if (Ge(n)) return da(e, n, t)
        }
        return t
    }

    function Du(e, t, n, r, l, o, i, c, d) {
        return e = Li(n, r, !0, e, l, o, i, c, d), e.context = Mu(null), n = e.current, r = We(), l = Kt(n), o = Rt(r, l), o.callback = t ?? null, Vt(n, o, l), e.current.lanes = l, Xn(e, l, r), Xe(e, r), e
    }

    function Tl(e, t, n, r) {
        var l = t.current,
            o = We(),
            i = Kt(l);
        return n = Mu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rt(o, i), t.payload = {
            element: e
        }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Vt(l, t, i), e !== null && (yt(e, l, i, o), fl(e, l, i)), i
    }

    function Il(e) {
        if (e = e.current, !e.child) return null;
        switch (e.child.tag) {
            case 5:
                return e.child.stateNode;
            default:
                return e.child.stateNode
        }
    }

    function Ou(e, t) {
        if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }

    function Fi(e, t) {
        Ou(e, t), (e = e.alternate) && Ou(e, t)
    }

    function uf() {
        return null
    }
    var Uu = typeof reportError == "function" ? reportError : function (e) {
        console.error(e)
    };

    function Ti(e) {
        this._internalRoot = e
    }
    Ml.prototype.render = Ti.prototype.render = function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(u(409));
        Tl(e, t, null, null)
    }, Ml.prototype.unmount = Ti.prototype.unmount = function () {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            dn(function () {
                Tl(null, e, null, null)
            }), t[jt] = null
        }
    };

    function Ml(e) {
        this._internalRoot = e
    }
    Ml.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
            var t = Ss();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < It.length && t !== 0 && t < It[n].priority; n++);
            It.splice(n, 0, e), n === 0 && Es(e)
        }
    };

    function Ii(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }

    function Dl(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    }

    function $u() {}

    function cf(e, t, n, r, l) {
        if (l) {
            if (typeof r == "function") {
                var o = r;
                r = function () {
                    var x = Il(i);
                    o.call(x)
                }
            }
            var i = Du(t, r, e, 0, null, !1, !1, "", $u);
            return e._reactRootContainer = i, e[jt] = i.current, cr(e.nodeType === 8 ? e.parentNode : e), dn(), i
        }
        for (; l = e.lastChild;) e.removeChild(l);
        if (typeof r == "function") {
            var c = r;
            r = function () {
                var x = Il(d);
                c.call(x)
            }
        }
        var d = Li(e, 0, !1, null, null, !1, !1, "", $u);
        return e._reactRootContainer = d, e[jt] = d.current, cr(e.nodeType === 8 ? e.parentNode : e), dn(function () {
            Tl(t, d, n, r)
        }), d
    }

    function Ol(e, t, n, r, l) {
        var o = n._reactRootContainer;
        if (o) {
            var i = o;
            if (typeof l == "function") {
                var c = l;
                l = function () {
                    var d = Il(i);
                    c.call(d)
                }
            }
            Tl(t, i, e, l)
        } else i = cf(n, t, e, l, r);
        return Il(i)
    }
    ks = function (e) {
        switch (e.tag) {
            case 3:
                var t = e.stateNode;
                if (t.current.memoizedState.isDehydrated) {
                    var n = Yn(t.pendingLanes);
                    n !== 0 && (oo(t, n | 1), Xe(t, Ne()), !(q & 6) && (Dn = Ne() + 500, Ht()))
                }
                break;
            case 13:
                dn(function () {
                    var r = _t(e, 1);
                    if (r !== null) {
                        var l = We();
                        yt(r, e, 1, l)
                    }
                }), Fi(e, 1)
        }
    }, io = function (e) {
        if (e.tag === 13) {
            var t = _t(e, 134217728);
            if (t !== null) {
                var n = We();
                yt(t, e, 134217728, n)
            }
            Fi(e, 134217728)
        }
    }, Ns = function (e) {
        if (e.tag === 13) {
            var t = Kt(e),
                n = _t(e, t);
            if (n !== null) {
                var r = We();
                yt(n, e, t, r)
            }
            Fi(e, t)
        }
    }, Ss = function () {
        return ie
    }, js = function (e, t) {
        var n = ie;
        try {
            return ie = e, t()
        } finally {
            ie = n
        }
    }, Jl = function (e, t, n) {
        switch (t) {
            case "input":
                if (Vl(e, n), t = n.name, n.type === "radio" && t != null) {
                    for (n = e; n.parentNode;) n = n.parentNode;
                    for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                        var r = n[t];
                        if (r !== e && r.form === e.form) {
                            var l = nl(r);
                            if (!l) throw Error(u(90));
                            Ki(r), Vl(r, l)
                        }
                    }
                }
                break;
            case "textarea":
                qi(e, n);
                break;
            case "select":
                t = n.value, t != null && mn(e, !!n.multiple, t, !1)
        }
    }, as = bi, us = dn;
    var df = {
            usingClientEntryPoint: !1,
            Events: [pr, Cn, nl, is, ss, bi]
        },
        br = {
            findFiberByHostInstance: nn,
            bundleType: 0,
            version: "18.3.1",
            rendererPackageName: "react-dom"
        },
        ff = {
            bundleType: br.bundleType,
            version: br.version,
            rendererPackageName: br.rendererPackageName,
            rendererConfig: br.rendererConfig,
            overrideHookState: null,
            overrideHookStateDeletePath: null,
            overrideHookStateRenamePath: null,
            overrideProps: null,
            overridePropsDeletePath: null,
            overridePropsRenamePath: null,
            setErrorHandler: null,
            setSuspenseHandler: null,
            scheduleUpdate: null,
            currentDispatcherRef: ae.ReactCurrentDispatcher,
            findHostInstanceByFiber: function (e) {
                return e = ps(e), e === null ? null : e.stateNode
            },
            findFiberByHostInstance: br.findFiberByHostInstance || uf,
            findHostInstancesForRefresh: null,
            scheduleRefresh: null,
            scheduleRoot: null,
            setRefreshHandler: null,
            getCurrentFiber: null,
            reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
        };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Ul = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Ul.isDisabled && Ul.supportsFiber) try {
            Mr = Ul.inject(ff), xt = Ul
        } catch {}
    }
    return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = df, Ze.createPortal = function (e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Ii(t)) throw Error(u(200));
        return af(e, t, null, n)
    }, Ze.createRoot = function (e, t) {
        if (!Ii(e)) throw Error(u(299));
        var n = !1,
            r = "",
            l = Uu;
        return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Li(e, 1, !1, null, null, n, !1, r, l), e[jt] = t.current, cr(e.nodeType === 8 ? e.parentNode : e), new Ti(t)
    }, Ze.findDOMNode = function (e) {
        if (e == null) return null;
        if (e.nodeType === 1) return e;
        var t = e._reactInternals;
        if (t === void 0) throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
        return e = ps(t), e = e === null ? null : e.stateNode, e
    }, Ze.flushSync = function (e) {
        return dn(e)
    }, Ze.hydrate = function (e, t, n) {
        if (!Dl(t)) throw Error(u(200));
        return Ol(null, e, t, !0, n)
    }, Ze.hydrateRoot = function (e, t, n) {
        if (!Ii(e)) throw Error(u(405));
        var r = n != null && n.hydratedSources || null,
            l = !1,
            o = "",
            i = Uu;
        if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Du(t, null, e, 1, n ?? null, l, !1, o, i), e[jt] = t.current, cr(e), r)
            for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
        return new Ml(t)
    }, Ze.render = function (e, t, n) {
        if (!Dl(t)) throw Error(u(200));
        return Ol(null, e, t, !1, n)
    }, Ze.unmountComponentAtNode = function (e) {
        if (!Dl(e)) throw Error(u(40));
        return e._reactRootContainer ? (dn(function () {
            Ol(null, null, e, !1, function () {
                e._reactRootContainer = null, e[jt] = null
            })
        }), !0) : !1
    }, Ze.unstable_batchedUpdates = bi, Ze.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
        if (!Dl(n)) throw Error(u(200));
        if (e == null || e._reactInternals === void 0) throw Error(u(38));
        return Ol(e, t, n, !1, r)
    }, Ze.version = "18.3.1-next-f1338f8080-20240426", Ze
}
var Yu;

function rc() {
    if (Yu) return Oi.exports;
    Yu = 1;

    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
        } catch (p) {
            console.error(p)
        }
    }
    return a(), Oi.exports = kf(), Oi.exports
}
var Xu;

function Nf() {
    if (Xu) return $l;
    Xu = 1;
    var a = rc();
    return $l.createRoot = a.createRoot, $l.hydrateRoot = a.hydrateRoot, $l
}
var Sf = Nf();
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jf = a => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    lc = (...a) => a.filter((p, u, w) => !!p && w.indexOf(p) === u).join(" ");
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Cf = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ef = L.forwardRef(({
    color: a = "currentColor",
    size: p = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: w,
    className: y = "",
    children: v,
    iconNode: N,
    ...k
}, b) => L.createElement("svg", {
    ref: b,
    ...Cf,
    width: p,
    height: p,
    stroke: a,
    strokeWidth: w ? Number(u) * 24 / Number(p) : u,
    className: lc("lucide", y),
    ...k
}, [...N.map(([M, $]) => L.createElement(M, $)), ...Array.isArray(v) ? v : [v]]));
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Be = (a, p) => {
    const u = L.forwardRef(({
        className: w,
        ...y
    }, v) => L.createElement(Ef, {
        ref: v,
        iconNode: p,
        className: lc(`lucide-${jf(a)}`, w),
        ...y
    }));
    return u.displayName = `${a}`, u
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hl = Be("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bf = Be("ChevronLeft", [
    ["path", {
        d: "m15 18-6-6 6-6",
        key: "1wnfg3"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _f = Be("ChevronRight", [
    ["path", {
        d: "m9 18 6-6-6-6",
        key: "mthhwq"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rf = Be("CircleAlert", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "8",
        y2: "12",
        key: "1pkeuh"
    }],
    ["line", {
        x1: "12",
        x2: "12.01",
        y1: "16",
        y2: "16",
        key: "4dfq90"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pf = Be("ExternalLink", [
    ["path", {
        d: "M15 3h6v6",
        key: "1q9fwt"
    }],
    ["path", {
        d: "M10 14 21 3",
        key: "gplh6r"
    }],
    ["path", {
        d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        key: "a6xqqp"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Af = Be("Flame", [
    ["path", {
        d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
        key: "96xj49"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zf = Be("Heart", [
    ["path", {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lf = Be("Mail", [
    ["rect", {
        width: "20",
        height: "16",
        x: "2",
        y: "4",
        rx: "2",
        key: "18n3k1"
    }],
    ["path", {
        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        key: "1ocrg3"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ff = Be("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tf = Be("Play", [
    ["polygon", {
        points: "6 3 20 12 6 21 6 3",
        key: "1oa8hb"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const If = Be("RefreshCw", [
    ["path", {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
        key: "v9h5vc"
    }],
    ["path", {
        d: "M21 3v5h-5",
        key: "1q7to0"
    }],
    ["path", {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
        key: "3uifl3"
    }],
    ["path", {
        d: "M8 16H3v5",
        key: "1cv678"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mf = Be("ShoppingBag", [
    ["path", {
        d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",
        key: "hou9p0"
    }],
    ["path", {
        d: "M3 6h18",
        key: "d0wm0j"
    }],
    ["path", {
        d: "M16 10a4 4 0 0 1-8 0",
        key: "1ltviw"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Df = Be("Tv", [
    ["rect", {
        width: "20",
        height: "15",
        x: "2",
        y: "7",
        rx: "2",
        ry: "2",
        key: "10ag99"
    }],
    ["polyline", {
        points: "17 2 12 7 7 2",
        key: "11pgbg"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Of = Be("Wallet", [
    ["path", {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
    }],
    ["path", {
        d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
        key: "xoc0q4"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oc = Be("X", [
    ["path", {
        d: "M18 6 6 18",
        key: "1bl5f8"
    }],
    ["path", {
        d: "m6 6 12 12",
        key: "d8bk6v"
    }]
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uf = Be("ZoomIn", [
    ["circle", {
        cx: "11",
        cy: "11",
        r: "8",
        key: "4ej97u"
    }],
    ["line", {
        x1: "21",
        x2: "16.65",
        y1: "21",
        y2: "16.65",
        key: "13gj7c"
    }],
    ["line", {
        x1: "11",
        x2: "11",
        y1: "8",
        y2: "14",
        key: "1vmskp"
    }],
    ["line", {
        x1: "8",
        x2: "14",
        y1: "11",
        y2: "11",
        key: "durymu"
    }]
]);

function Zu(a, p) {
    if (typeof a == "function") return a(p);
    a != null && (a.current = p)
}

function $f(...a) {
    return p => {
        let u = !1;
        const w = a.map(y => {
            const v = Zu(y, p);
            return !u && typeof v == "function" && (u = !0), v
        });
        if (u) return () => {
            for (let y = 0; y < w.length; y++) {
                const v = w[y];
                typeof v == "function" ? v() : Zu(a[y], null)
            }
        }
    }
}

function ic(a) {
    const p = Bf(a),
        u = L.forwardRef((w, y) => {
            const {
                children: v,
                ...N
            } = w, k = L.Children.toArray(v), b = k.find(Wf);
            if (b) {
                const M = b.props.children,
                    $ = k.map(H => H === b ? L.Children.count(M) > 1 ? L.Children.only(null) : L.isValidElement(M) ? M.props.children : null : H);
                return s.jsx(p, {
                    ...N,
                    ref: y,
                    children: L.isValidElement(M) ? L.cloneElement(M, void 0, $) : null
                })
            }
            return s.jsx(p, {
                ...N,
                ref: y,
                children: v
            })
        });
    return u.displayName = `${a}.Slot`, u
}
var Hf = ic("Slot");

function Bf(a) {
    const p = L.forwardRef((u, w) => {
        const {
            children: y,
            ...v
        } = u;
        if (L.isValidElement(y)) {
            const N = Gf(y),
                k = Qf(v, y.props);
            return y.type !== L.Fragment && (k.ref = w ? $f(w, N) : N), L.cloneElement(y, k)
        }
        return L.Children.count(y) > 1 ? L.Children.only(null) : null
    });
    return p.displayName = `${a}.SlotClone`, p
}
var Vf = Symbol("radix.slottable");

function Wf(a) {
    return L.isValidElement(a) && typeof a.type == "function" && "__radixId" in a.type && a.type.__radixId === Vf
}

function Qf(a, p) {
    const u = {
        ...p
    };
    for (const w in p) {
        const y = a[w],
            v = p[w];
        /^on[A-Z]/.test(w) ? y && v ? u[w] = (...k) => {
            const b = v(...k);
            return y(...k), b
        } : y && (u[w] = y) : w === "style" ? u[w] = {
            ...y,
            ...v
        } : w === "className" && (u[w] = [y, v].filter(Boolean).join(" "))
    }
    return {
        ...a,
        ...u
    }
}

function Gf(a) {
    var w, y;
    let p = (w = Object.getOwnPropertyDescriptor(a.props, "ref")) == null ? void 0 : w.get,
        u = p && "isReactWarning" in p && p.isReactWarning;
    return u ? a.ref : (p = (y = Object.getOwnPropertyDescriptor(a, "ref")) == null ? void 0 : y.get, u = p && "isReactWarning" in p && p.isReactWarning, u ? a.props.ref : a.props.ref || a.ref)
}

function sc(a) {
    var p, u, w = "";
    if (typeof a == "string" || typeof a == "number") w += a;
    else if (typeof a == "object")
        if (Array.isArray(a)) {
            var y = a.length;
            for (p = 0; p < y; p++) a[p] && (u = sc(a[p])) && (w && (w += " "), w += u)
        } else
            for (u in a) a[u] && (w && (w += " "), w += u);
    return w
}

function ac() {
    for (var a, p, u = 0, w = "", y = arguments.length; u < y; u++)(a = arguments[u]) && (p = sc(a)) && (w && (w += " "), w += p);
    return w
}
const Ju = a => typeof a == "boolean" ? `${a}` : a === 0 ? "0" : a,
    qu = ac,
    Kf = (a, p) => u => {
        var w;
        if ((p == null ? void 0 : p.variants) == null) return qu(a, u == null ? void 0 : u.class, u == null ? void 0 : u.className);
        const {
            variants: y,
            defaultVariants: v
        } = p, N = Object.keys(y).map(M => {
            const $ = u == null ? void 0 : u[M],
                H = v == null ? void 0 : v[M];
            if ($ === null) return null;
            const W = Ju($) || Ju(H);
            return y[M][W]
        }), k = u && Object.entries(u).reduce((M, $) => {
            let [H, W] = $;
            return W === void 0 || (M[H] = W), M
        }, {}), b = p == null || (w = p.compoundVariants) === null || w === void 0 ? void 0 : w.reduce((M, $) => {
            let {
                class: H,
                className: W,
                ...ee
            } = $;
            return Object.entries(ee).every(le => {
                let [D, O] = le;
                return Array.isArray(O) ? O.includes({
                    ...v,
                    ...k
                } [D]) : {
                    ...v,
                    ...k
                } [D] === O
            }) ? [...M, H, W] : M
        }, []);
        return qu(a, N, b, u == null ? void 0 : u.class, u == null ? void 0 : u.className)
    },
    Wi = "-",
    Yf = a => {
        const p = Zf(a),
            {
                conflictingClassGroups: u,
                conflictingClassGroupModifiers: w
            } = a;
        return {
            getClassGroupId: N => {
                const k = N.split(Wi);
                return k[0] === "" && k.length !== 1 && k.shift(), uc(k, p) || Xf(N)
            },
            getConflictingClassGroupIds: (N, k) => {
                const b = u[N] || [];
                return k && w[N] ? [...b, ...w[N]] : b
            }
        }
    },
    uc = (a, p) => {
        var N;
        if (a.length === 0) return p.classGroupId;
        const u = a[0],
            w = p.nextPart.get(u),
            y = w ? uc(a.slice(1), w) : void 0;
        if (y) return y;
        if (p.validators.length === 0) return;
        const v = a.join(Wi);
        return (N = p.validators.find(({
            validator: k
        }) => k(v))) == null ? void 0 : N.classGroupId
    },
    ec = /^\[(.+)\]$/,
    Xf = a => {
        if (ec.test(a)) {
            const p = ec.exec(a)[1],
                u = p == null ? void 0 : p.substring(0, p.indexOf(":"));
            if (u) return "arbitrary.." + u
        }
    },
    Zf = a => {
        const {
            theme: p,
            prefix: u
        } = a, w = {
            nextPart: new Map,
            validators: []
        };
        return qf(Object.entries(a.classGroups), u).forEach(([v, N]) => {
            Bi(N, w, v, p)
        }), w
    },
    Bi = (a, p, u, w) => {
        a.forEach(y => {
            if (typeof y == "string") {
                const v = y === "" ? p : tc(p, y);
                v.classGroupId = u;
                return
            }
            if (typeof y == "function") {
                if (Jf(y)) {
                    Bi(y(w), p, u, w);
                    return
                }
                p.validators.push({
                    validator: y,
                    classGroupId: u
                });
                return
            }
            Object.entries(y).forEach(([v, N]) => {
                Bi(N, tc(p, v), u, w)
            })
        })
    },
    tc = (a, p) => {
        let u = a;
        return p.split(Wi).forEach(w => {
            u.nextPart.has(w) || u.nextPart.set(w, {
                nextPart: new Map,
                validators: []
            }), u = u.nextPart.get(w)
        }), u
    },
    Jf = a => a.isThemeGetter,
    qf = (a, p) => p ? a.map(([u, w]) => {
        const y = w.map(v => typeof v == "string" ? p + v : typeof v == "object" ? Object.fromEntries(Object.entries(v).map(([N, k]) => [p + N, k])) : v);
        return [u, y]
    }) : a,
    ep = a => {
        if (a < 1) return {
            get: () => {},
            set: () => {}
        };
        let p = 0,
            u = new Map,
            w = new Map;
        const y = (v, N) => {
            u.set(v, N), p++, p > a && (p = 0, w = u, u = new Map)
        };
        return {
            get(v) {
                let N = u.get(v);
                if (N !== void 0) return N;
                if ((N = w.get(v)) !== void 0) return y(v, N), N
            },
            set(v, N) {
                u.has(v) ? u.set(v, N) : y(v, N)
            }
        }
    },
    cc = "!",
    tp = a => {
        const {
            separator: p,
            experimentalParseClassName: u
        } = a, w = p.length === 1, y = p[0], v = p.length, N = k => {
            const b = [];
            let M = 0,
                $ = 0,
                H;
            for (let O = 0; O < k.length; O++) {
                let se = k[O];
                if (M === 0) {
                    if (se === y && (w || k.slice(O, O + v) === p)) {
                        b.push(k.slice($, O)), $ = O + v;
                        continue
                    }
                    if (se === "/") {
                        H = O;
                        continue
                    }
                }
                se === "[" ? M++ : se === "]" && M--
            }
            const W = b.length === 0 ? k : k.substring($),
                ee = W.startsWith(cc),
                le = ee ? W.substring(1) : W,
                D = H && H > $ ? H - $ : void 0;
            return {
                modifiers: b,
                hasImportantModifier: ee,
                baseClassName: le,
                maybePostfixModifierPosition: D
            }
        };
        return u ? k => u({
            className: k,
            parseClassName: N
        }) : N
    },
    np = a => {
        if (a.length <= 1) return a;
        const p = [];
        let u = [];
        return a.forEach(w => {
            w[0] === "[" ? (p.push(...u.sort(), w), u = []) : u.push(w)
        }), p.push(...u.sort()), p
    },
    rp = a => ({
        cache: ep(a.cacheSize),
        parseClassName: tp(a),
        ...Yf(a)
    }),
    lp = /\s+/,
    op = (a, p) => {
        const {
            parseClassName: u,
            getClassGroupId: w,
            getConflictingClassGroupIds: y
        } = p, v = [], N = a.trim().split(lp);
        let k = "";
        for (let b = N.length - 1; b >= 0; b -= 1) {
            const M = N[b],
                {
                    modifiers: $,
                    hasImportantModifier: H,
                    baseClassName: W,
                    maybePostfixModifierPosition: ee
                } = u(M);
            let le = !!ee,
                D = w(le ? W.substring(0, ee) : W);
            if (!D) {
                if (!le) {
                    k = M + (k.length > 0 ? " " + k : k);
                    continue
                }
                if (D = w(W), !D) {
                    k = M + (k.length > 0 ? " " + k : k);
                    continue
                }
                le = !1
            }
            const O = np($).join(":"),
                se = H ? O + cc : O,
                fe = se + D;
            if (v.includes(fe)) continue;
            v.push(fe);
            const Ee = y(D, le);
            for (let ae = 0; ae < Ee.length; ++ae) {
                const Pe = Ee[ae];
                v.push(se + Pe)
            }
            k = M + (k.length > 0 ? " " + k : k)
        }
        return k
    };

function ip() {
    let a = 0,
        p, u, w = "";
    for (; a < arguments.length;)(p = arguments[a++]) && (u = dc(p)) && (w && (w += " "), w += u);
    return w
}
const dc = a => {
    if (typeof a == "string") return a;
    let p, u = "";
    for (let w = 0; w < a.length; w++) a[w] && (p = dc(a[w])) && (u && (u += " "), u += p);
    return u
};

function sp(a, ...p) {
    let u, w, y, v = N;

    function N(b) {
        const M = p.reduce(($, H) => H($), a());
        return u = rp(M), w = u.cache.get, y = u.cache.set, v = k, k(b)
    }

    function k(b) {
        const M = w(b);
        if (M) return M;
        const $ = op(b, u);
        return y(b, $), $
    }
    return function () {
        return v(ip.apply(null, arguments))
    }
}
const ge = a => {
        const p = u => u[a] || [];
        return p.isThemeGetter = !0, p
    },
    fc = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    ap = /^\d+\/\d+$/,
    up = new Set(["px", "full", "screen"]),
    cp = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    dp = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    fp = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    pp = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    hp = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    zt = a => Un(a) || up.has(a) || ap.test(a),
    Jt = a => Hn(a, "length", Np),
    Un = a => !!a && !Number.isNaN(Number(a)),
    Hi = a => Hn(a, "number", Un),
    Rr = a => !!a && Number.isInteger(Number(a)),
    mp = a => a.endsWith("%") && Un(a.slice(0, -1)),
    K = a => fc.test(a),
    qt = a => cp.test(a),
    gp = new Set(["length", "size", "percentage"]),
    vp = a => Hn(a, gp, pc),
    yp = a => Hn(a, "position", pc),
    xp = new Set(["image", "url"]),
    wp = a => Hn(a, xp, jp),
    kp = a => Hn(a, "", Sp),
    Pr = () => !0,
    Hn = (a, p, u) => {
        const w = fc.exec(a);
        return w ? w[1] ? typeof p == "string" ? w[1] === p : p.has(w[1]) : u(w[2]) : !1
    },
    Np = a => dp.test(a) && !fp.test(a),
    pc = () => !1,
    Sp = a => pp.test(a),
    jp = a => hp.test(a),
    Cp = () => {
        const a = ge("colors"),
            p = ge("spacing"),
            u = ge("blur"),
            w = ge("brightness"),
            y = ge("borderColor"),
            v = ge("borderRadius"),
            N = ge("borderSpacing"),
            k = ge("borderWidth"),
            b = ge("contrast"),
            M = ge("grayscale"),
            $ = ge("hueRotate"),
            H = ge("invert"),
            W = ge("gap"),
            ee = ge("gradientColorStops"),
            le = ge("gradientColorStopPositions"),
            D = ge("inset"),
            O = ge("margin"),
            se = ge("opacity"),
            fe = ge("padding"),
            Ee = ge("saturate"),
            ae = ge("scale"),
            Pe = ge("sepia"),
            je = ge("skew"),
            G = ge("space"),
            ue = ge("translate"),
            Fe = () => ["auto", "contain", "none"],
            Je = () => ["auto", "hidden", "clip", "visible", "scroll"],
            dt = () => ["auto", K, p],
            J = () => [K, p],
            Me = () => ["", zt, Jt],
            De = () => ["auto", Un, K],
            qe = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            be = () => ["solid", "dashed", "dotted", "double", "none"],
            pe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            R = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            U = () => ["", "0", K],
            A = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            h = () => [Un, K];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [Pr],
                spacing: [zt, Jt],
                blur: ["none", "", qt, K],
                brightness: h(),
                borderColor: [a],
                borderRadius: ["none", "", "full", qt, K],
                borderSpacing: J(),
                borderWidth: Me(),
                contrast: h(),
                grayscale: U(),
                hueRotate: h(),
                invert: U(),
                gap: J(),
                gradientColorStops: [a],
                gradientColorStopPositions: [mp, Jt],
                inset: dt(),
                margin: dt(),
                opacity: h(),
                padding: J(),
                saturate: h(),
                scale: h(),
                sepia: U(),
                skew: h(),
                space: J(),
                translate: J()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", K]
                }],
                container: ["container"],
                columns: [{
                    columns: [qt]
                }],
                "break-after": [{
                    "break-after": A()
                }],
                "break-before": [{
                    "break-before": A()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...qe(), K]
                }],
                overflow: [{
                    overflow: Je()
                }],
                "overflow-x": [{
                    "overflow-x": Je()
                }],
                "overflow-y": [{
                    "overflow-y": Je()
                }],
                overscroll: [{
                    overscroll: Fe()
                }],
                "overscroll-x": [{
                    "overscroll-x": Fe()
                }],
                "overscroll-y": [{
                    "overscroll-y": Fe()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [D]
                }],
                "inset-x": [{
                    "inset-x": [D]
                }],
                "inset-y": [{
                    "inset-y": [D]
                }],
                start: [{
                    start: [D]
                }],
                end: [{
                    end: [D]
                }],
                top: [{
                    top: [D]
                }],
                right: [{
                    right: [D]
                }],
                bottom: [{
                    bottom: [D]
                }],
                left: [{
                    left: [D]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", Rr, K]
                }],
                basis: [{
                    basis: dt()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", K]
                }],
                grow: [{
                    grow: U()
                }],
                shrink: [{
                    shrink: U()
                }],
                order: [{
                    order: ["first", "last", "none", Rr, K]
                }],
                "grid-cols": [{
                    "grid-cols": [Pr]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", Rr, K]
                    }, K]
                }],
                "col-start": [{
                    "col-start": De()
                }],
                "col-end": [{
                    "col-end": De()
                }],
                "grid-rows": [{
                    "grid-rows": [Pr]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [Rr, K]
                    }, K]
                }],
                "row-start": [{
                    "row-start": De()
                }],
                "row-end": [{
                    "row-end": De()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", K]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", K]
                }],
                gap: [{
                    gap: [W]
                }],
                "gap-x": [{
                    "gap-x": [W]
                }],
                "gap-y": [{
                    "gap-y": [W]
                }],
                "justify-content": [{
                    justify: ["normal", ...R()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...R(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...R(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [fe]
                }],
                px: [{
                    px: [fe]
                }],
                py: [{
                    py: [fe]
                }],
                ps: [{
                    ps: [fe]
                }],
                pe: [{
                    pe: [fe]
                }],
                pt: [{
                    pt: [fe]
                }],
                pr: [{
                    pr: [fe]
                }],
                pb: [{
                    pb: [fe]
                }],
                pl: [{
                    pl: [fe]
                }],
                m: [{
                    m: [O]
                }],
                mx: [{
                    mx: [O]
                }],
                my: [{
                    my: [O]
                }],
                ms: [{
                    ms: [O]
                }],
                me: [{
                    me: [O]
                }],
                mt: [{
                    mt: [O]
                }],
                mr: [{
                    mr: [O]
                }],
                mb: [{
                    mb: [O]
                }],
                ml: [{
                    ml: [O]
                }],
                "space-x": [{
                    "space-x": [G]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [G]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", K, p]
                }],
                "min-w": [{
                    "min-w": [K, p, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [K, p, "none", "full", "min", "max", "fit", "prose", {
                        screen: [qt]
                    }, qt]
                }],
                h: [{
                    h: [K, p, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [K, p, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [K, p, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [K, p, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", qt, Jt]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Hi]
                }],
                "font-family": [{
                    font: [Pr]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", K]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", Un, Hi]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", zt, K]
                }],
                "list-image": [{
                    "list-image": ["none", K]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", K]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [a]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [se]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [a]
                }],
                "text-opacity": [{
                    "text-opacity": [se]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...be(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", zt, Jt]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", zt, K]
                }],
                "text-decoration-color": [{
                    decoration: [a]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: J()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", K]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", K]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [se]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...qe(), yp]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", vp]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, wp]
                }],
                "bg-color": [{
                    bg: [a]
                }],
                "gradient-from-pos": [{
                    from: [le]
                }],
                "gradient-via-pos": [{
                    via: [le]
                }],
                "gradient-to-pos": [{
                    to: [le]
                }],
                "gradient-from": [{
                    from: [ee]
                }],
                "gradient-via": [{
                    via: [ee]
                }],
                "gradient-to": [{
                    to: [ee]
                }],
                rounded: [{
                    rounded: [v]
                }],
                "rounded-s": [{
                    "rounded-s": [v]
                }],
                "rounded-e": [{
                    "rounded-e": [v]
                }],
                "rounded-t": [{
                    "rounded-t": [v]
                }],
                "rounded-r": [{
                    "rounded-r": [v]
                }],
                "rounded-b": [{
                    "rounded-b": [v]
                }],
                "rounded-l": [{
                    "rounded-l": [v]
                }],
                "rounded-ss": [{
                    "rounded-ss": [v]
                }],
                "rounded-se": [{
                    "rounded-se": [v]
                }],
                "rounded-ee": [{
                    "rounded-ee": [v]
                }],
                "rounded-es": [{
                    "rounded-es": [v]
                }],
                "rounded-tl": [{
                    "rounded-tl": [v]
                }],
                "rounded-tr": [{
                    "rounded-tr": [v]
                }],
                "rounded-br": [{
                    "rounded-br": [v]
                }],
                "rounded-bl": [{
                    "rounded-bl": [v]
                }],
                "border-w": [{
                    border: [k]
                }],
                "border-w-x": [{
                    "border-x": [k]
                }],
                "border-w-y": [{
                    "border-y": [k]
                }],
                "border-w-s": [{
                    "border-s": [k]
                }],
                "border-w-e": [{
                    "border-e": [k]
                }],
                "border-w-t": [{
                    "border-t": [k]
                }],
                "border-w-r": [{
                    "border-r": [k]
                }],
                "border-w-b": [{
                    "border-b": [k]
                }],
                "border-w-l": [{
                    "border-l": [k]
                }],
                "border-opacity": [{
                    "border-opacity": [se]
                }],
                "border-style": [{
                    border: [...be(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [k]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [k]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [se]
                }],
                "divide-style": [{
                    divide: be()
                }],
                "border-color": [{
                    border: [y]
                }],
                "border-color-x": [{
                    "border-x": [y]
                }],
                "border-color-y": [{
                    "border-y": [y]
                }],
                "border-color-s": [{
                    "border-s": [y]
                }],
                "border-color-e": [{
                    "border-e": [y]
                }],
                "border-color-t": [{
                    "border-t": [y]
                }],
                "border-color-r": [{
                    "border-r": [y]
                }],
                "border-color-b": [{
                    "border-b": [y]
                }],
                "border-color-l": [{
                    "border-l": [y]
                }],
                "divide-color": [{
                    divide: [y]
                }],
                "outline-style": [{
                    outline: ["", ...be()]
                }],
                "outline-offset": [{
                    "outline-offset": [zt, K]
                }],
                "outline-w": [{
                    outline: [zt, Jt]
                }],
                "outline-color": [{
                    outline: [a]
                }],
                "ring-w": [{
                    ring: Me()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [a]
                }],
                "ring-opacity": [{
                    "ring-opacity": [se]
                }],
                "ring-offset-w": [{
                    "ring-offset": [zt, Jt]
                }],
                "ring-offset-color": [{
                    "ring-offset": [a]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", qt, kp]
                }],
                "shadow-color": [{
                    shadow: [Pr]
                }],
                opacity: [{
                    opacity: [se]
                }],
                "mix-blend": [{
                    "mix-blend": [...pe(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": pe()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [u]
                }],
                brightness: [{
                    brightness: [w]
                }],
                contrast: [{
                    contrast: [b]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", qt, K]
                }],
                grayscale: [{
                    grayscale: [M]
                }],
                "hue-rotate": [{
                    "hue-rotate": [$]
                }],
                invert: [{
                    invert: [H]
                }],
                saturate: [{
                    saturate: [Ee]
                }],
                sepia: [{
                    sepia: [Pe]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [u]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [w]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [b]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [M]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [$]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [H]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [se]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [Ee]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [Pe]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [N]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [N]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [N]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", K]
                }],
                duration: [{
                    duration: h()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", K]
                }],
                delay: [{
                    delay: h()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", K]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [ae]
                }],
                "scale-x": [{
                    "scale-x": [ae]
                }],
                "scale-y": [{
                    "scale-y": [ae]
                }],
                rotate: [{
                    rotate: [Rr, K]
                }],
                "translate-x": [{
                    "translate-x": [ue]
                }],
                "translate-y": [{
                    "translate-y": [ue]
                }],
                "skew-x": [{
                    "skew-x": [je]
                }],
                "skew-y": [{
                    "skew-y": [je]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", K]
                }],
                accent: [{
                    accent: ["auto", a]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", K]
                }],
                "caret-color": [{
                    caret: [a]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": J()
                }],
                "scroll-mx": [{
                    "scroll-mx": J()
                }],
                "scroll-my": [{
                    "scroll-my": J()
                }],
                "scroll-ms": [{
                    "scroll-ms": J()
                }],
                "scroll-me": [{
                    "scroll-me": J()
                }],
                "scroll-mt": [{
                    "scroll-mt": J()
                }],
                "scroll-mr": [{
                    "scroll-mr": J()
                }],
                "scroll-mb": [{
                    "scroll-mb": J()
                }],
                "scroll-ml": [{
                    "scroll-ml": J()
                }],
                "scroll-p": [{
                    "scroll-p": J()
                }],
                "scroll-px": [{
                    "scroll-px": J()
                }],
                "scroll-py": [{
                    "scroll-py": J()
                }],
                "scroll-ps": [{
                    "scroll-ps": J()
                }],
                "scroll-pe": [{
                    "scroll-pe": J()
                }],
                "scroll-pt": [{
                    "scroll-pt": J()
                }],
                "scroll-pr": [{
                    "scroll-pr": J()
                }],
                "scroll-pb": [{
                    "scroll-pb": J()
                }],
                "scroll-pl": [{
                    "scroll-pl": J()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", K]
                }],
                fill: [{
                    fill: [a, "none"]
                }],
                "stroke-w": [{
                    stroke: [zt, Jt, Hi]
                }],
                stroke: [{
                    stroke: [a, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    Ep = sp(Cp);

function en(...a) {
    return Ep(ac(a))
}
const bp = Kf("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
                destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
                outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline"
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "h-8 rounded-md px-3 text-xs",
                lg: "h-10 rounded-md px-8",
                icon: "h-9 w-9"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }),
    $n = L.forwardRef(({
        className: a,
        variant: p,
        size: u,
        asChild: w = !1,
        ...y
    }, v) => {
        const N = w ? Hf : "button";
        return s.jsx(N, {
            className: en(bp({
                variant: p,
                size: u,
                className: a
            })),
            ref: v,
            ...y
        })
    });
$n.displayName = "Button";
const _p = () => {
        const [a, p] = L.useState({
            balance: "0",
            balanceInEth: 0,
            loading: !0,
            error: null
        }), [u, w] = L.useState(!1), y = L.useRef(null), v = "0x4CAaA5D5292f09468Ec3C0Cc969fa60fBAEB048A", N = b => b === 0 ? "0.0000" : b < 1e-4 ? b.toExponential(2) : b < 1 ? b.toFixed(6) : b.toFixed(4), k = b => `${b.slice(0,6)}...${b.slice(-4)}`;
        return L.useEffect(() => {
            const b = async () => {
                try {
                    p(W => ({
                        ...W,
                        loading: !0,
                        error: null
                    }));
                    const $ = await fetch(`https://api.basescan.org/api?module=account&action=balance&address=${v}&tag=latest&apikey=6QAQM2JPAFNN9Y8U61B63K1T2S1U7X32DB`);
                    if (!$.ok) throw new Error(`HTTP error! status: ${$.status}`);
                    const H = await $.json();
                    if (H.status === "1") {
                        const W = H.result,
                            ee = parseFloat(W) / Math.pow(10, 18);
                        p({
                            balance: W,
                            balanceInEth: ee,
                            loading: !1,
                            error: null
                        })
                    } else throw new Error(H.message || "Failed to fetch balance")
                } catch ($) {
                    console.error("Error fetching wallet balance:", $), p(H => ({
                        ...H,
                        loading: !1,
                        error: $ instanceof Error ? $.message : "Failed to fetch balance"
                    }))
                }
            };
            b();
            const M = setInterval(b, 3e4);
            return () => clearInterval(M)
        }, [v]), L.useEffect(() => {
            const b = new IntersectionObserver(([M]) => {
                M.isIntersecting && w(!0)
            }, {
                threshold: .1,
                rootMargin: "0px 0px -50px 0px"
            });
            return y.current && b.observe(y.current), () => {
                y.current && b.unobserve(y.current)
            }
        }, []), s.jsx
    },
    Qi = L.forwardRef(({
        className: a,
        ...p
    }, u) => s.jsx("div", {
        ref: u,
        className: en("rounded-xl border bg-card text-card-foreground shadow", a),
        ...p
    }));
Qi.displayName = "Card";
const Rp = L.forwardRef(({
    className: a,
    ...p
}, u) => s.jsx("div", {
    ref: u,
    className: en("flex flex-col space-y-1.5 p-6", a),
    ...p
}));
Rp.displayName = "CardHeader";
const Pp = L.forwardRef(({
    className: a,
    ...p
}, u) => s.jsx("div", {
    ref: u,
    className: en("font-semibold leading-none tracking-tight", a),
    ...p
}));
Pp.displayName = "CardTitle";
const Ap = L.forwardRef(({
    className: a,
    ...p
}, u) => s.jsx("div", {
    ref: u,
    className: en("text-sm text-muted-foreground", a),
    ...p
}));
Ap.displayName = "CardDescription";
const Gi = L.forwardRef(({
    className: a,
    ...p
}, u) => s.jsx("div", {
    ref: u,
    className: en("p-6 pt-0", a),
    ...p
}));
Gi.displayName = "CardContent";
const zp = L.forwardRef(({
    className: a,
    ...p
}, u) => s.jsx("div", {
    ref: u,
    className: en("flex items-center p-6 pt-0", a),
    ...p
}));
zp.displayName = "CardFooter";
const Lp = [{
        id: 1,
        image: "charity-collage",
        title: "Community Food Distribution Program",
        categories: ["Charity", "Community"],
        hasIcon: !0,
        iconSrc: "/icon-post-types-1.svg"
    }, {
        id: 2,
        image: "education-collage",
        title: "Educational Support",
        categories: ["Education", "Support"],
        hasIcon: !1
    }],
    Fp = () => {
        const [a, p] = L.useState(!1), [u, w] = L.useState(!1), y = L.useRef(null);
        return L.useEffect(() => {
            const v = new IntersectionObserver(([N]) => {
                N.isIntersecting && !u && (p(!0), w(!0))
            }, {
                threshold: .1,
                rootMargin: "0px 0px -100px 0px"
            });
            return y.current && v.observe(y.current), () => {
                y.current && v.unobserve(y.current)
            }
        }, [u]), s.jsxs("section", {
            ref: y,
            className: `relative w-full py-16 transition-all duration-1000 ease-out ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
            style: {
                backgroundImage: "url('/SuperFrenchie copy copy.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            },
            children: [s.jsx("div", {
                className: "absolute inset-0 bg-gray900-night/75 backdrop-blur-[1px]"
            }), s.jsxs("div", {
                className: "relative z-10 flex flex-col w-full max-w-[1182px] mx-auto gap-[72px] px-6 sm:px-8 lg:px-12",
                children: [s.jsxs("header", {
                    className: `flex flex-col gap-2 text-center transition-all duration-1000 ease-out delay-200 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                    children: [s.jsx("h2", {
                        className: "text-white font-heading-h2-extra-bold text-[length:var(--heading-h2-extra-bold-font-size)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] drop-shadow-lg",
                        children: "Featured Charities and Causes"
                    }), s.jsx("p", {
                        className: "font-text-text-lg text-white text-[length:var(--text-text-lg-font-size)] tracking-[var(--text-text-lg-letter-spacing)] leading-[var(--text-text-lg-line-height)] drop-shadow-md",
                        children: "Real impact through community action and support"
                    })]
                }), s.jsx("div", {
                    className: "flex flex-col gap-8",
                    children: s.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                        children: Lp.map((v, N) => s.jsx(Qi, {
                            className: `bg-gray850-night/80 backdrop-blur-sm border-[#222f42] rounded-2xl hover:bg-gray850-night/90 hover:scale-105 hover:shadow-2xl hover:shadow-[#59A7F1]/20 transition-all duration-500 ease-out ${a?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-20 scale-95"}`,
                            style: {
                                transitionDelay: `${400+N*200}ms`
                            },
                            children: s.jsx(Gi, {
                                className: "p-5 flex flex-col gap-6",
                                children: s.jsxs("div", {
                                    className: "flex flex-col gap-5",
                                    children: [s.jsxs("div", {
                                        className: `relative w-full h-[301px] rounded-2xl overflow-hidden group transition-all duration-800 ease-out ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-10"}`,
                                        style: {
                                            transitionDelay: `${600+N*200}ms`
                                        },
                                        children: [v.image === "charity-collage" ? s.jsxs("div", {
                                            className: "w-full h-full grid grid-cols-2 gap-2",
                                            children: [s.jsxs("div", {
                                                className: "grid grid-cols-2 gap-2 col-span-2",
                                                children: [s.jsx("div", {
                                                    className: `transition-all duration-700 ease-out ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 -translate-x-4 -rotate-2"}`,
                                                    style: {
                                                        transitionDelay: `${800+N*200}ms`
                                                    },
                                                    children: s.jsx("img", {
                                                        src: "/photo_2025-05-03_19-22-38.webp",
                                                        alt: "Community food distribution",
                                                        className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                    })
                                                }), s.jsx("div", {
                                                    className: `transition-all duration-700 ease-out ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 translate-x-4 rotate-2"}`,
                                                    style: {
                                                        transitionDelay: `${900+N*200}ms`
                                                    },
                                                    children: s.jsx("img", {
                                                        src: "/photo_2025-05-03_19-34-41.webp",
                                                        alt: "Meal preparation for community",
                                                        className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                    })
                                                })]
                                            }), s.jsxs("div", {
                                                className: "grid grid-cols-2 gap-2 col-span-2",
                                                children: [s.jsx("div", {
                                                    className: `transition-all duration-700 ease-out ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 -translate-x-4 rotate-2"}`,
                                                    style: {
                                                        transitionDelay: `${1e3+N*200}ms`
                                                    },
                                                    children: s.jsx("img", {
                                                        src: "/photo_2025-05-03_19-22-34.webp",
                                                        alt: "Community gathering and support",
                                                        className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                    })
                                                }), s.jsx("div", {
                                                    className: `transition-all duration-700 ease-out ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 translate-x-4 -rotate-2"}`,
                                                    style: {
                                                        transitionDelay: `${1100+N*200}ms`
                                                    },
                                                    children: s.jsx("img", {
                                                        src: "/photo_2025-05-03_19-22-36.webp",
                                                        alt: "Volunteers helping community",
                                                        className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                    })
                                                })]
                                            })]
                                        }) : v.image === "education-collage" ? s.jsxs("div", {
                                            className: "w-full h-full grid grid-cols-2 gap-2",
                                            children: [s.jsx("div", {
                                                className: `col-span-2 transition-all duration-700 ease-out ${a?"opacity-100 translate-y-0 scale-100":"opacity-0 -translate-y-4 scale-95"}`,
                                                style: {
                                                    transitionDelay: `${800+N*200}ms`
                                                },
                                                children: s.jsx("img", {
                                                    src: "/photo_2025-06-21_19-33-29.webp",
                                                    alt: "Educational support and school supplies",
                                                    className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                })
                                            }), s.jsxs("div", {
                                                className: "grid grid-cols-2 gap-2 col-span-2",
                                                children: [s.jsx("div", {
                                                    className: `transition-all duration-700 ease-out ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 -translate-x-4 -rotate-1"}`,
                                                    style: {
                                                        transitionDelay: `${1e3+N*200}ms`
                                                    },
                                                    children: s.jsx("img", {
                                                        src: "/Gt9N29sXQAAORf4.webp",
                                                        alt: "Community outreach and support",
                                                        className: "w-full h-[145px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                                                    })
                                                }), s.jsx("div", {
                                                    className: `bg-gradient-to-br from-[#59A7F1] to-[#4A96E0] rounded-lg flex items-center justify-center hover:scale-105 transition-all duration-300 ${a?"opacity-100 translate-x-0 rotate-0":"opacity-0 translate-x-4 rotate-1"}`,
                                                    style: {
                                                        transitionDelay: `${1100+N*200}ms`
                                                    },
                                                    children: s.jsxs("div", {
                                                        className: "text-center text-white p-4",
                                                        children: [s.jsx("div", {
                                                            className: "text-2xl font-bold mb-2 animate-bounce",
                                                            children: "+"
                                                        }), s.jsx("div", {
                                                            className: "text-sm font-medium",
                                                            children: "More Impact"
                                                        }), s.jsx("div", {
                                                            className: "text-xs opacity-80",
                                                            children: "Coming Soon"
                                                        })]
                                                    })
                                                })]
                                            })]
                                        }) : v.image.endsWith(".png") ? s.jsx("img", {
                                            src: v.image,
                                            alt: v.title,
                                            className: "w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                        }) : s.jsx("div", {
                                            className: "w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-500",
                                            style: {
                                                backgroundImage: `url(${v.image})`
                                            },
                                            children: v.hasIcon && s.jsx("div", {
                                                className: "relative w-[42px] h-[42px] top-[17px] left-[calc(100%-59px)] bg-gray900-night rounded-[21px] hover:scale-110 transition-transform duration-300",
                                                children: s.jsx("img", {
                                                    className: "absolute w-4 h-4 top-[13px] left-[13px]",
                                                    alt: "Icon post types",
                                                    src: v.iconSrc
                                                })
                                            })
                                        }), s.jsx("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-[#59A7F1]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                                        })]
                                    }), s.jsxs("div", {
                                        className: `flex flex-col gap-2.5 transition-all duration-800 ease-out ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-10"}`,
                                        style: {
                                            transitionDelay: `${800+N*200}ms`
                                        },
                                        children: [s.jsx("div", {
                                            className: "flex items-center justify-start",
                                            children: s.jsx("div", {
                                                className: "flex items-start gap-6",
                                                children: v.categories.map((k, b) => s.jsxs("span", {
                                                    className: `font-text-text-sm text-gray700-night text-[length:var(--text-text-sm-font-size)] tracking-[var(--text-text-sm-letter-spacing)] leading-[var(--text-text-sm-line-height)] hover:text-[#59A7F1] transition-colors duration-300 ${a?"opacity-100 translate-x-0":"opacity-0 -translate-x-2"}`,
                                                    style: {
                                                        transitionDelay: `${1e3+N*200+b*100}ms`
                                                    },
                                                    children: ["# ", k]
                                                }, b))
                                            })
                                        }), s.jsx("h3", {
                                            className: `font-heading-h4-bold text-gray50-night text-[length:var(--heading-h4-bold-font-size)] tracking-[var(--heading-h4-bold-letter-spacing)] leading-[var(--heading-h4-bold-line-height)] hover:text-[#59A7F1] transition-colors duration-300 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`,
                                            style: {
                                                transitionDelay: `${1200+N*200}ms`
                                            },
                                            children: v.title
                                        })]
                                    })]
                                })
                            })
                        }, v.id))
                    })
                })]
            })]
        })
    };
rc();
var Tp = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    Ip = Tp.reduce((a, p) => {
        const u = ic(`Primitive.${p}`),
            w = L.forwardRef((y, v) => {
                const {
                    asChild: N,
                    ...k
                } = y, b = N ? u : p;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), s.jsx(b, {
                    ...k,
                    ref: v
                })
            });
        return w.displayName = `Primitive.${p}`, {
            ...a,
            [p]: w
        }
    }, {}),
    Mp = "Separator",
    nc = "horizontal",
    Dp = ["horizontal", "vertical"],
    hc = L.forwardRef((a, p) => {
        const {
            decorative: u,
            orientation: w = nc,
            ...y
        } = a, v = Op(w) ? w : nc, k = u ? {
            role: "none"
        } : {
            "aria-orientation": v === "vertical" ? v : void 0,
            role: "separator"
        };
        return s.jsx(Ip.div, {
            "data-orientation": v,
            ...k,
            ...y,
            ref: p
        })
    });
hc.displayName = Mp;

function Op(a) {
    return Dp.includes(a)
}
var mc = hc;
const gc = L.forwardRef(({
    className: a,
    orientation: p = "horizontal",
    decorative: u = !0,
    ...w
}, y) => s.jsx(mc, {
    ref: y,
    decorative: u,
    orientation: p,
    className: en("shrink-0 bg-border", p === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", a),
    ...w
}));
gc.displayName = mc.displayName;
const Up = () => s.jsx("footer", {
        className: "relative w-full rounded-[48px] bg-gray850-night border border-solid border-[#222f42] p-8 md:p-12",
        children: s.jsxs("div", {
            className: "flex flex-col gap-8",
            children: [s.jsx("div", {
                className: "flex justify-center",
                children: s.jsxs("div", {
                    className: "flex flex-col gap-4 max-w-md text-center",
                    children: [s.jsx("div", {
                        className: "flex justify-center items-center",
                        children: s.jsx("img", {
                            className: "h-[60px] w-auto object-contain",
                            alt: "Frenchie logo",
                            src: "/Transparent PNG (1) copy copy copy.webp"
                        })
                    }), s.jsx("p", {
                        className: "text-gray500-night text-sm",
                        children: "FRENCHIE aims to be more than just a meme. We have a cause. We are a content token. The bigger we get, the more good we can do."
                    }), ]
                })
            }), s.jsx(gc, {
                className: "bg-gray800-night h-px my-4"
            }), s.jsx("div", {
                className: "flex justify-center items-center",
                children: s.jsxs("div", {
                    className: "text-gray50-night flex items-center gap-2",
                    children: [s.jsx("span", {
                        children: "©"
                    }), s.jsx("span", {
                        children: "All rights reserved FRENCHIE 2025"
                    })]
                })
            })]
        })
    }),
    $p = () => s.jsx("div", {
        className: "rounded-2xl overflow-hidden hidden md:block",
        children: s.jsx("gecko-coin-price-chart-widget", {
            locale: "en",
            outlined: "true",
            "coin-id": "frenchie-2",
            "initial-currency": "usd",
            width: "320",
            height: "80"
        })
    }),
    Hp = () => s.jsxs("section", {
        className: "relative w-full min-h-screen flex flex-col bg-cover bg-center bg-no-repeat pt-32 md:pt-40",
        style: {
            backgroundImage: "url('/Frenchie and Ancient City B (1).webp')",
            zIndex: 1
        },
        children: [s.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-r from-gray900-night/80 via-gray900-night/60 to-transparent"
        }), s.jsx("div", {
            className: "relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex-1 flex items-center",
            children: s.jsx("div", {
                className: "w-full",
                children: s.jsxs("div", {
                    className: "flex flex-col justify-center space-y-8 max-w-[700px] lg:max-w-[650px] mx-auto lg:mx-0 text-center lg:text-left",
                    children: [s.jsxs("div", {
                        className: "space-y-6",
                        children: [s.jsx("h1", {
                            className: "font-['SCRUBLAND',Helvetica] font-normal text-white text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl leading-tight animate-fade-in-up mt-[25px] lg:whitespace-nowrap",
                            children: "Welcome to FRENCHIE"
                        }), s.jsx("p", {
                            className: "font-text-text-lg text-white leading-relaxed animate-fade-in-up delay-200 max-w-2xl mx-auto lg:mx-0",
                            children: "Join the movement on Base! FRENCHIE combines memes with purpose. With a story driven approach and doing good for the world around it, FRENCHIE is looking to change the space."
                        })]
                    }), s.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400 justify-center lg:justify-start",
                        children: [s.jsxs($n, {
                            className: "px-8 py-4 rounded-xl bg-[#59A7F1] hover:bg-[#4A96E0] hover:shadow-lg hover:shadow-[#59A7F1]/25 hover:scale-105 transition-all duration-300 border-0 text-lg font-normal",
                            onClick: () => window.open("https://app.uniswap.org/", "_blank"),
                            children: [s.jsx("span", {
                                className: "font-['SCRUBLAND',Helvetica] text-white",
                                children: "Buy Frenchie"
                            }), s.jsx(Hl, {
                                className: "ml-2 h-5 w-5"
                            })]
                        }), s.jsx($n, {
                            variant: "outline",
                            className: "px-8 py-4 rounded-xl bg-gray800-night/40 backdrop-blur-sm border-white hover:bg-gray700-night/40 hover:scale-105 transition-all duration-300 text-lg font-normal",
                            onClick: () => window.open("https://www.coingecko.com/en/coins/frenchie-2", "_blank"),
                            children: s.jsx("span", {
                                className: "font-['SCRUBLAND',Helvetica] text-white",
                                children: "View on Dextools"
                            })
                        })]
                    }), s.jsxs("div", {
                        className: "flex flex-wrap gap-6 animate-fade-in-up delay-500 justify-center lg:justify-start",
                        children: [s.jsxs("div", {
                            className: "flex flex-col items-center lg:items-start",
                            children: [s.jsx("div", {
                                className: "text-4xl font-normal text-white font-['SCRUBLAND',Helvetica]",
                                children: "$FREN"
                            }), s.jsx("div", {
                                className: "text-sm text-gray500-night",
                                children: "Token Symbol"
                            })]
                        }), s.jsxs("div", {
                            className: "text-center",
                            children: [s.jsx("img", {
                                src: "/base-logo-in-blue.png",
                                alt: "Base Chain",
                                className: "w-[38px] h-[38px] mx-auto object-contain"
                            }), s.jsx("div", {
                                className: "text-sm text-gray500-night",
                                children: "Network"
                            })]
                        }), s.jsxs("div", {
                            className: "text-center",
                            children: [s.jsx("div", {
                                className: "text-4xl font-normal text-white font-['SCRUBLAND',Helvetica]",
                                children: "COMMUNITY"
                            }), s.jsx("div", {
                                className: "text-sm text-gray500-night",
                                children: "First"
                            })]
                        })]
                    })]
                })
            })
        }), s.jsx("div", {
            className: "relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-8",
            children: s.jsx("div", {
                className: "flex justify-center lg:justify-end",
                children: s.jsx("div", {
                    className: "relative flex-shrink-0 animate-float",
                    children: s.jsxs("div", {
                        className: "relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[300px] lg:h-[300px]",
                        children: [s.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-r from-[#59A7F1]/20 to-[#59A7F1]/20 rounded-full blur-3xl animate-pulse"
                        }), s.jsx("img", {
                            className: "relative z-10 w-full h-full object-contain drop-shadow-2xl",
                            alt: "Frenchie logo",
                            src: "/Transparent PNG (1).webp"
                        })]
                    })
                })
            })
        })]
    }),
    Bp = () => {
        const [a, p] = L.useState(0), [u, w] = L.useState(!1), [y, v] = L.useState(!1), [N, k] = L.useState(!1), [b, M] = L.useState(""), [$, H] = L.useState(""), W = L.useRef(null), ee = L.useRef(null), le = L.useRef(null), D = [{
            id: 1,
            title: "Meme Master",
            subtitle: "Pepe vibes",
            articles: 42,
            image: "/Frenchie hitting a pepe face.webp",
            category: "memes",
            featured: !0,
            description: "When Frenchie meets Pepe - the ultimate meme crossover"
        }, {
            id: 2,
            title: "Friendship Goals",
            subtitle: "Heartwarming bonds",
            articles: 28,
            image: "/D.Frenchie & Mew Hugging eachother.webp",
            category: "friendship",
            featured: !0,
            description: "Frenchie and Mew sharing a beautiful moment of friendship"
        }, {
            id: 3,
            title: "Zen Master",
            subtitle: "Ancient wisdom",
            articles: 35,
            image: "/China temple.webp",
            category: "spiritual",
            featured: !0,
            description: "Finding inner peace in the tranquil temple gardens"
        }, {
            id: 4,
            title: "Spartan Warrior",
            subtitle: "Epic battles",
            articles: 67,
            image: "/C.Frenchie vs 300 Spartan warrior.webp",
            category: "action",
            featured: !0,
            description: "Frenchie takes on 300 Spartan warriors in an epic showdown"
        }, {
            id: 5,
            title: "Luxury Life",
            subtitle: "Living large",
            articles: 23,
            image: "/B.Frenchie on the Limousine (1).webp",
            category: "lifestyle",
            featured: !0,
            description: "Cruising in style with the ultimate luxury experience"
        }, {
            id: 6,
            title: "Presidential Honor",
            subtitle: "Medal ceremony",
            articles: 89,
            image: "/E.Frenchie receives medal from president.webp",
            category: "achievement",
            featured: !0,
            description: "Frenchie receives the highest honor from the President in a prestigious ceremony"
        }, {
            id: 7,
            title: "Pack Leader",
            subtitle: "Community spirit",
            articles: 45,
            image: "/dogs walk.webp",
            category: "community",
            featured: !0,
            description: "Leading the pack through the vibrant city streets with fellow crypto companions"
        }, {
            id: 8,
            title: "Gem Hunter",
            subtitle: "Treasure seeker",
            articles: 51,
            image: "/Frenchie with green Gem.webp",
            category: "treasure",
            featured: !0,
            description: "Discovering rare gems and precious treasures with Frenchie"
        }, {
            id: 9,
            title: "Victory Master",
            subtitle: "100 wins achieved",
            articles: 100,
            image: "/100 wins possibility.png",
            category: "achievement",
            featured: !0,
            description: "Celebrating the incredible milestone of 100 victories with Frenchie"
        }, {
            id: 10,
            title: "Arena Champion",
            subtitle: "Gladiator king",
            articles: 78,
            image: "/King of arena.webp",
            category: "action",
            featured: !0,
            description: "Frenchie reigns supreme as the undisputed King of the Arena"
        }, {
            id: 11,
            title: "Hip-Hop Legends",
            subtitle: "Cruising with Snoop",
            articles: 56,
            image: "/K.Frenchie_&_snoopdog_riding.webp",
            category: "lifestyle",
            featured: !0,
            description: "Frenchie and Snoop Dogg cruising through the streets in style"
        }, {
            id: 12,
            title: "Wild West Hero",
            subtitle: "Cowboy adventures",
            articles: 43,
            image: "/J.Frenchie_cowboy_boots_&_hat.webp",
            category: "adventure",
            featured: !0,
            description: "Frenchie saddles up for an epic Wild West adventure"
        }, {
            id: 13,
            title: "News Reader",
            subtitle: "Staying informed",
            articles: 32,
            image: "/I.Frenchie_reading_newspaper.webp",
            category: "lifestyle",
            featured: !0,
            description: "Frenchie keeps up with the latest crypto news and market trends"
        }, {
            id: 14,
            title: "Monk Wisdom",
            subtitle: "Spiritual journey",
            articles: 47,
            image: "/Monk suits.webp",
            category: "spiritual",
            featured: !0,
            description: "Frenchie embraces the monk lifestyle, seeking enlightenment and inner peace"
        }, {
            id: 15,
            title: "MMA Champion",
            subtitle: "Ultimate fighter",
            articles: 83,
            image: "/MMA fight.webp",
            category: "action",
            featured: !0,
            description: "Frenchie steps into the octagon for the ultimate MMA showdown"
        }, {
            id: 16,
            title: "Mansion Life",
            subtitle: "Living the dream",
            articles: 65,
            image: "/Mansion on Hill.webp",
            category: "lifestyle",
            featured: !0,
            description: "Frenchie enjoys the luxurious mansion life high up on the hill"
        }, {
            id: 17,
            title: "Mysterious Silhouette",
            subtitle: "Behind the scenes",
            articles: 29,
            image: "/M.Frenchie_from_behind.webp",
            category: "mystery",
            featured: !0,
            description: "A mysterious view of Frenchie from behind, contemplating the future"
        }, {
            id: 18,
            title: "Arena King Returns",
            subtitle: "Royal comeback",
            articles: 91,
            image: "/King of arena copy.webp",
            category: "action",
            featured: !0,
            description: "The legendary King of the Arena makes his triumphant return to glory"
        }, {
            id: 19,
            title: "Space Explorer",
            subtitle: "Watching from Earth",
            articles: 73,
            image: "/watching from earth.webp",
            category: "space",
            featured: !0,
            description: "Frenchie observes the cosmos from Earth, dreaming of interstellar adventures"
        }, {
            id: 20,
            title: "Shopping Spree",
            subtitle: "Walmart adventures",
            articles: 38,
            image: "/Wallmart.webp",
            category: "lifestyle",
            featured: !0,
            description: "Frenchie leads an army of mini-Frenchies on an epic shopping expedition"
        }, {
            id: 21,
            title: "Super Frenchie",
            subtitle: "Hero rises",
            articles: 95,
            image: "/SuperFrenchie.webp",
            category: "superhero",
            featured: !0,
            description: "With cape flowing and determination strong, Super Frenchie soars above the city"
        }, {
            id: 22,
            title: "Soccer Star",
            subtitle: "Goal machine",
            articles: 62,
            image: "/Soccer goal.webp",
            category: "sports",
            featured: !0,
            description: "Frenchie dominates the soccer field, scoring goals and winning hearts"
        }], O = () => {
            p(G => (G + 1) % D.length)
        }, se = () => {
            p(G => (G - 1 + D.length) % D.length)
        }, fe = G => {
            p(G), v(!0), setTimeout(() => v(!1), 1e4)
        }, Ee = (G, ue, Fe) => {
            G.preventDefault(), G.stopPropagation(), console.log("Image clicked:", Fe), M(ue), H(Fe), k(!0), v(!0), document.body.style.overflow = "hidden"
        }, ae = () => {
            console.log("Closing popup"), k(!1), M(""), H(""), v(!1), document.body.style.overflow = "unset"
        };
        L.useEffect(() => {
            const G = ue => {
                ue.key === "Escape" && N && ae()
            };
            return N && document.addEventListener("keydown", G), () => {
                document.removeEventListener("keydown", G)
            }
        }, [N]), L.useEffect(() => (!y && u && !N && (le.current = setInterval(() => {
            p(G => (G + 1) % D.length)
        }, 5e3)), () => {
            le.current && clearInterval(le.current)
        }), [D.length, y, u, N]), L.useEffect(() => {
            const G = new IntersectionObserver(([ue]) => {
                ue.isIntersecting ? w(!0) : w(!1)
            }, {
                threshold: .1,
                rootMargin: "0px 0px -100px 0px"
            });
            return ee.current && G.observe(ee.current), () => {
                ee.current && G.unobserve(ee.current)
            }
        }, []);
        const Pe = () => {
                se(), v(!0), setTimeout(() => v(!1), 1e4)
            },
            je = () => {
                O(), v(!0), setTimeout(() => v(!1), 1e4)
            };
        return s.jsxs(s.Fragment, {
            children: [s.jsxs("section", {
                ref: ee,
                className: `relative w-full py-16 transition-all duration-1000 ease-out ${u?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                style: {
                    backgroundImage: "url('/Frenchie vs Poodle A.webp')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundAttachment: "fixed"
                },
                onMouseEnter: () => v(!0),
                onMouseLeave: () => v(!1),
                children: [s.jsx("div", {
                    className: "absolute inset-0 bg-gray900-night/60 backdrop-blur-[1px]"
                }), s.jsxs("div", {
                    className: "relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12",
                    children: [s.jsx("div", {
                        className: `flex flex-col items-center text-center gap-6 mb-12 transition-all duration-1000 ease-out delay-200 ${u?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: s.jsxs("div", {
                            className: "flex flex-col gap-4",
                            children: [s.jsx("h2", {
                                className: "font-heading-h2-extra-bold font-[number:var(--heading-h2-extra-bold-font-weight)] text-gray50-night text-[length:var(--heading-h2-extra-bold-font-size)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)] drop-shadow-lg",
                                children: "FRENCHIE Gallery"
                            }), s.jsx("p", {
                                className: "font-text-text-lg font-[number:var(--text-text-lg-font-weight)] text-white text-[length:var(--text-text-lg-font-size)] tracking-[var(--text-text-lg-letter-spacing)] leading-[var(--text-text-lg-line-height)] [font-style:var(--text-text-lg-font-style)] max-w-2xl drop-shadow-md",
                                children: "Explore Frenchie's adventures across different worlds and scenarios"
                            })]
                        })
                    }), s.jsx("div", {
                        className: `flex items-center justify-center mb-4 transition-all duration-1000 ease-out delay-300 ${u?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: s.jsxs("div", {
                            className: "flex items-center gap-2 bg-gray850-night/70 backdrop-blur-sm rounded-full px-4 py-2 border border-gray800-night/50",
                            children: [s.jsx("div", {
                                className: `w-2 h-2 rounded-full transition-colors duration-300 ${y?"bg-yellow-400":"bg-green-400 animate-pulse"}`
                            }), s.jsx("span", {
                                className: "text-xs text-gray300-night font-['SCRUBLAND',Helvetica]",
                                children: y ? "AUTO-SCROLL PAUSED" : "AUTO-SCROLL ACTIVE"
                            })]
                        })
                    }), s.jsxs("div", {
                        className: `relative transition-all duration-1000 ease-out delay-400 ${u?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: [s.jsx("div", {
                            className: "relative overflow-hidden rounded-3xl bg-gray850-night/40 backdrop-blur-sm border border-gray800-night/50",
                            children: s.jsx("div", {
                                ref: W,
                                className: "flex transition-transform duration-500 ease-in-out",
                                style: {
                                    transform: `translateX(-${a*100}%)`
                                },
                                children: D.map((G, ue) => s.jsx("div", {
                                    className: "w-full flex-shrink-0 relative",
                                    children: s.jsxs("div", {
                                        className: "relative h-[500px] md:h-[600px] lg:h-[700px]",
                                        children: [s.jsxs("div", {
                                            className: "w-full h-full relative cursor-pointer lg:cursor-default",
                                            onClick: Fe => {
                                                window.innerWidth < 1024 && Ee(Fe, G.image, G.title)
                                            },
                                            children: [s.jsx("img", {
                                                src: G.image,
                                                alt: G.title,
                                                className: "w-full h-full object-cover object-center",
                                                style: {
                                                    imageRendering: "crisp-edges",
                                                    WebkitImageRendering: "crisp-edges",
                                                    msImageRendering: "crisp-edges"
                                                },
                                                loading: "eager",
                                                decoding: "sync"
                                            }), s.jsx("div", {
                                                className: "lg:hidden absolute top-4 right-4 bg-gray900-night/80 backdrop-blur-sm rounded-full p-2 border border-gray700-night/50 pointer-events-none",
                                                children: s.jsx(Uf, {
                                                    className: "w-4 h-4 text-gray300-night"
                                                })
                                            })]
                                        }), s.jsx("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-gray900-night/95 via-gray900-night/50 to-transparent pointer-events-none"
                                        }), s.jsxs("div", {
                                            className: "absolute inset-0 p-4 sm:p-8 md:p-12 lg:p-16 pointer-events-none",
                                            children: [s.jsxs("div", {
                                                className: "lg:hidden",
                                                children: [s.jsx("div", {
                                                    className: "absolute bottom-4 left-4",
                                                    children: s.jsx("h3", {
                                                        className: "text-3xl sm:text-4xl font-heading-h2-extra-bold text-white font-[number:var(--heading-h2-extra-bold-font-weight)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)] drop-shadow-lg",
                                                        children: G.title
                                                    })
                                                }), s.jsx("div", {
                                                    className: "absolute bottom-4 right-4",
                                                    children: s.jsx("div", {
                                                        className: "bg-gray900-night/80 backdrop-blur-sm rounded-xl p-3 border border-gray700-night/50",
                                                        children: s.jsxs("div", {
                                                            className: "text-center space-y-2",
                                                            children: [s.jsx("div", {
                                                                className: "text-xl font-bold text-[#59A7F1] font-['SCRUBLAND',Helvetica]",
                                                                children: String(a + 1).padStart(2, "0")
                                                            }), s.jsxs("div", {
                                                                className: "text-gray500-night text-xs",
                                                                children: ["of ", String(D.length).padStart(2, "0")]
                                                            }), s.jsx("div", {
                                                                className: "w-12 h-1 bg-gray700-night rounded-full overflow-hidden mx-auto",
                                                                children: s.jsx("div", {
                                                                    className: `h-full bg-[#59A7F1] rounded-full transition-all duration-100 ease-linear ${y?"animate-none":"animate-progress-bar"}`,
                                                                    style: {
                                                                        animationDuration: "5s",
                                                                        animationIterationCount: "infinite"
                                                                    }
                                                                })
                                                            })]
                                                        })
                                                    })
                                                })]
                                            }), s.jsx("div", {
                                                className: "hidden lg:flex items-end h-full",
                                                children: s.jsx("div", {
                                                    className: "w-full max-w-4xl mx-auto",
                                                    children: s.jsxs("div", {
                                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-8 items-end",
                                                        children: [s.jsx("div", {
                                                            className: "space-y-6",
                                                            children: s.jsxs("div", {
                                                                className: "space-y-2",
                                                                children: [s.jsx("p", {
                                                                    className: "text-[#59A7F1] text-lg font-medium",
                                                                    children: G.subtitle
                                                                }), s.jsx("h3", {
                                                                    className: "text-4xl md:text-5xl lg:text-6xl font-heading-h2-extra-bold text-gray50-night font-[number:var(--heading-h2-extra-bold-font-weight)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)]",
                                                                    children: G.title
                                                                }), s.jsx("p", {
                                                                    className: "text-gray300-night text-lg md:text-xl leading-relaxed max-w-2xl",
                                                                    children: G.description
                                                                })]
                                                            })
                                                        }), s.jsx("div", {
                                                            className: "flex justify-end",
                                                            children: s.jsx("div", {
                                                                className: "bg-gray900-night/80 backdrop-blur-sm rounded-2xl p-6 border border-gray700-night/50",
                                                                children: s.jsxs("div", {
                                                                    className: "text-center space-y-4",
                                                                    children: [s.jsx("div", {
                                                                        className: "text-3xl font-bold text-[#59A7F1] font-['SCRUBLAND',Helvetica]",
                                                                        children: String(a + 1).padStart(2, "0")
                                                                    }), s.jsxs("div", {
                                                                        className: "text-gray500-night text-sm",
                                                                        children: ["of ", String(D.length).padStart(2, "0")]
                                                                    }), s.jsx("div", {
                                                                        className: "w-16 h-1 bg-gray700-night rounded-full overflow-hidden mx-auto",
                                                                        children: s.jsx("div", {
                                                                            className: `h-full bg-[#59A7F1] rounded-full transition-all duration-100 ease-linear ${y?"animate-none":"animate-progress-bar"}`,
                                                                            style: {
                                                                                animationDuration: "5s",
                                                                                animationIterationCount: "infinite"
                                                                            }
                                                                        })
                                                                    })]
                                                                })
                                                            })
                                                        })]
                                                    })
                                                })
                                            })]
                                        })]
                                    })
                                }, G.id))
                            })
                        }), s.jsx($n, {
                            onClick: Pe,
                            variant: "outline",
                            size: "icon",
                            className: "hidden lg:flex absolute left-4 top-1/2 transform -translate-y-1/2 w-14 h-14 rounded-full bg-gray900-night/80 backdrop-blur-sm border-gray700-night/50 hover:bg-gray800-night/80 hover:border-[#59A7F1]/30 transition-all duration-200 z-10",
                            children: s.jsx(bf, {
                                className: "h-6 w-6 text-gray300-night"
                            })
                        }), s.jsx($n, {
                            onClick: je,
                            variant: "outline",
                            size: "icon",
                            className: "hidden lg:flex absolute right-4 top-1/2 transform -translate-y-1/2 w-14 h-14 rounded-full bg-gray900-night/80 backdrop-blur-sm border-gray700-night/50 hover:bg-gray800-night/80 hover:border-[#59A7F1]/30 transition-all duration-200 z-10",
                            children: s.jsx(_f, {
                                className: "h-6 w-6 text-gray300-night"
                            })
                        })]
                    }), s.jsx("div", {
                        className: `flex items-center justify-center gap-3 mt-8 transition-all duration-1000 ease-out delay-600 ${u?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: s.jsx("div", {
                            className: "flex items-center gap-2 bg-gray850-night/70 backdrop-blur-sm rounded-full px-6 py-3 border border-gray800-night/50",
                            children: D.map((G, ue) => s.jsx("button", {
                                onClick: () => fe(ue),
                                className: `relative w-3 h-3 rounded-full transition-all duration-300 overflow-hidden ${a===ue?"bg-[#59A7F1] scale-125":"bg-gray700-night hover:bg-gray600-night"}`,
                                children: a === ue && !y && s.jsx("div", {
                                    className: "absolute inset-0 bg-white/30 rounded-full animate-progress-ring",
                                    style: {
                                        animationDuration: "5s",
                                        animationIterationCount: "infinite"
                                    }
                                })
                            }, ue))
                        })
                    })]
                })]
            }), N && s.jsxs("div", {
                className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm",
                style: {
                    animation: "fade-in 0.3s ease-out forwards"
                },
                children: [s.jsx("div", {
                    className: "absolute inset-0 cursor-pointer",
                    onClick: ae
                }), s.jsxs("div", {
                    className: "relative max-w-[95vw] max-h-[95vh] z-10",
                    style: {
                        animation: "fade-in-up 0.4s ease-out forwards"
                    },
                    children: [s.jsx("button", {
                        onClick: ae,
                        className: "absolute -top-12 right-0 z-20 w-10 h-10 bg-gray900-night/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray800-night/80 transition-all duration-200 hover:scale-110",
                        children: s.jsx(oc, {
                            className: "w-5 h-5 text-white"
                        })
                    }), s.jsxs("div", {
                        className: "relative bg-gray900-night/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray700-night/50 shadow-2xl",
                        children: [s.jsx("img", {
                            src: b,
                            alt: $,
                            className: "max-w-full max-h-[85vh] object-contain block",
                            style: {
                                imageRendering: "crisp-edges",
                                WebkitImageRendering: "crisp-edges",
                                msImageRendering: "crisp-edges"
                            },
                            onLoad: () => console.log("Popup image loaded"),
                            onError: () => console.error("Popup image failed to load")
                        }), s.jsx("div", {
                            className: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray900-night/95 to-transparent p-6",
                            children: s.jsx("h3", {
                                className: "text-2xl sm:text-3xl font-heading-h2-extra-bold text-white font-[number:var(--heading-h2-extra-bold-font-weight)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)] text-center",
                                children: $
                            })
                        })]
                    }), s.jsx("div", {
                        className: "absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center",
                        children: s.jsx("p", {
                            className: "text-gray400 text-sm",
                            children: "Click outside or press ESC to close"
                        })
                    })]
                })]
            })]
        })
    },
    Vp = () => {
        const [a, p] = L.useState(!1), [u, w] = L.useState(!1), y = L.useRef(null), v = [{
            name: "Victus Global",
            iconSrc: "/victusglobal_logo.jpeg",
            description: "Strategic Partner",
            url: "https://victusglobal.com"
        }, {
            name: "Crypto for Impact",
            iconSrc: "/fSHxPg75_400x400.webp",
            description: "Impact Partner",
            url: "https://cryptoforimpact.com"
        }, {
            name: "ChainFundMe",
            iconSrc: "/Capture (2) (1).webp",
            description: "Platform Partner",
            url: "https://www.chainfundme.com"
        }]; 
        L.useEffect(() => {
            const k = new IntersectionObserver(([b]) => {
                b.isIntersecting && !u && (p(!0), w(!0))
            }, {
                threshold: .1,
                rootMargin: "0px 0px -100px 0px"
            });
            return y.current && k.observe(y.current), () => {
                y.current && k.unobserve(y.current)
            }
        }, [u]);
        const N = k => {
            window.open(k, "_blank", "noopener,noreferrer")
        };
        return s.jsxs("section", {
            ref: y,
            className: `flex flex-col w-full max-w-[1180px] mx-auto gap-[72px] py-12 transition-all duration-1000 ease-out ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
            children: [s.jsxs("header", {
                className: `flex flex-col gap-2 text-center transition-all duration-1000 ease-out delay-200 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                children: [s.jsx("h2", {
                    className: "text-white font-heading-h2-extra-bold font-[number:var(--heading-h2-extra-bold-font-weight)] text-[length:var(--heading-h2-extra-bold-font-size)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)]",
                    children: "PARTNERS"
                }), s.jsx("p", {
                    className: "font-text-text-lg font-[number:var(--text-text-lg-font-weight)] text-gray500-night text-[length:var(--text-text-lg-font-size)] tracking-[var(--text-text-lg-letter-spacing)] leading-[var(--text-text-lg-line-height)] [font-style:var(--text-text-lg-font-style)]",
                    children: "Our trusted collaborators and allies"
                })]
            }), s.jsx("div", {
                className: "flex flex-wrap justify-center gap-8",
                children: v.map((k, b) => s.jsx(Qi, {
                    className: `w-[300px] h-[120px] bg-gray850-night rounded-2xl border border-solid border-[#222f42] hover:border-gray700-night hover:shadow-lg hover:shadow-[#59A7F1]/10 transition-all duration-500 cursor-pointer group ${a?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-20 scale-95"}`,
                    style: {
                        transitionDelay: `${400+b*200}ms`
                    },
                    onClick: () => N(k.url),
                    children: s.jsx(Gi, {
                        className: "p-0 h-full",
                        children: s.jsxs("div", {
                            className: "flex items-center justify-center gap-4 h-full px-6",
                            children: [s.jsx("div", {
                                className: `w-16 h-16 rounded-xl overflow-hidden bg-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-500 ${a?"opacity-100 scale-100 rotate-0":"opacity-0 scale-75 rotate-12"}`,
                                style: {
                                    transitionDelay: `${600+b*200}ms`
                                },
                                children: s.jsx("img", {
                                    className: "w-full h-full object-contain",
                                    alt: `${k.name} logo`,
                                    src: k.iconSrc
                                })
                            }), s.jsxs("div", {
                                className: `flex flex-col transition-all duration-800 ease-out ${a?"opacity-100 translate-x-0":"opacity-0 -translate-x-4"}`,
                                style: {
                                    transitionDelay: `${700+b*200}ms`
                                },
                                children: [s.jsx("span", {
                                    className: "font-text-text-xl font-[number:var(--text-text-xl-font-weight)] text-gray50-night text-[length:var(--text-text-xl-font-size)] text-center tracking-[var(--text-text-xl-letter-spacing)] leading-[var(--text-text-xl-line-height)] whitespace-nowrap [font-style:var(--text-text-xl-font-style)] group-hover:text-[#59A7F1] transition-colors duration-300",
                                    children: k.name
                                }), s.jsx("span", {
                                    className: "text-sm text-gray500-night group-hover:text-gray300-night transition-colors duration-300",
                                    children: k.description
                                })]
                            })]
                        })
                    })
                }, k.name))
            })]
        })
    },
    Wp = () => {
        const a = ["WE. DO. GOOD.", "COMMUNITY FIRST.", "IMPACT.", "BRING BACK VALUE."];
        return s.jsx("div", {
            className: "w-full bg-[#59A7F1]/10 border-y border-[#59A7F1]/20 py-4 overflow-hidden relative",
            children: s.jsx("div", {
                className: "flex animate-scroll whitespace-nowrap",
                children: Array.from({
                    length: 15
                }).map((p, u) => s.jsx(yf.Fragment, {
                    children: a.map((w, y) => s.jsx("span", {
                        className: "inline-flex items-center text-2xl sm:text-3xl lg:text-4xl font-['SCRUBLAND',Helvetica] font-normal text-[#59A7F1] mx-8 tracking-wider",
                        children: w
                    }, `${u}-${y}`))
                }, u))
            })
        })
    },
    Qp = () => {
        const [a, p] = L.useState(!1), [u, w] = L.useState(0), y = L.useRef(null);
        return L.useEffect(() => {
            const v = new IntersectionObserver(([N]) => {
                N.isIntersecting && p(!0)
            }, {
                threshold: .1,
                rootMargin: "0px 0px -100px 0px"
            });
            return y.current && v.observe(y.current), () => {
                y.current && v.unobserve(y.current)
            }
        }, []), L.useEffect(() => {
            if (a) {
                const v = setInterval(() => {
                    w(N => (N + 1) % 4)
                }, 3e3);
                return () => clearInterval(v)
            }
        }, [a]), s.jsxs("section", {
            ref: y,
            className: `relative w-full py-20 bg-gradient-to-br from-gray900-night via-gray850-night to-gray900-night overflow-hidden transition-all duration-1000 ease-out ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
            style: {
                backgroundImage: "url('/Monk suits.png')",
                backgroundSize: "contain",
                backgroundPosition: "center top",
                backgroundRepeat: "no-repeat"
            },
            children: [s.jsx("div", {
                className: "absolute inset-0 bg-gray900-night/80 backdrop-blur-[1px]"
            }), s.jsxs("div", {
                className: "absolute inset-0 overflow-hidden opacity-30",
                children: [s.jsx("div", {
                    className: "w-[600px] h-[600px] absolute -top-48 -left-48 rounded-full blur-3xl bg-[#59A7F1]/5 animate-float"
                }), s.jsx("div", {
                    className: "w-[400px] h-[400px] absolute -bottom-32 -right-32 rounded-full blur-3xl bg-[#59A7F1]/8 animate-float delay-1000"
                })]
            }), s.jsxs("div", {
                className: "relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12",
                children: [s.jsxs("div", {
                    className: `text-center mb-16 transition-all duration-1000 ease-out delay-200 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                    children: [s.jsx("h2", {
                        className: "font-heading-h2-extra-bold font-[number:var(--heading-h2-extra-bold-font-weight)] text-gray50-night text-[length:var(--heading-h2-extra-bold-font-size)] tracking-[var(--heading-h2-extra-bold-letter-spacing)] leading-[var(--heading-h2-extra-bold-line-height)] [font-style:var(--heading-h2-extra-bold-font-style)] mb-4",
                        children: "Toknomics"
                    }), s.jsx("p", {
                        className: "font-text-text-lg font-[number:var(--text-text-lg-font-weight)] text-gray500-night text-[length:var(--text-text-lg-font-size)] tracking-[var(--text-text-lg-letter-spacing)] leading-[var(--text-text-lg-line-height)] [font-style:var(--text-text-lg-font-style)] max-w-3xl mx-auto",
                        children: ""
                    })]
                }), s.jsxs("div", {
                    className: `relative transition-all duration-1000 ease-out delay-400 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                    children: [s.jsx("div", {
                        className: "flex justify-center mb-12",
                        children: s.jsxs("div", {
                            className: "relative",
                            children: [s.jsx("div", {
                                className: "absolute inset-0 w-32 h-32 border-4 border-[#59A7F1]/30 rounded-full animate-ping"
                            }), s.jsx("div", {
                                className: "absolute inset-2 w-28 h-28 border-3 border-[#59A7F1]/50 rounded-full animate-ping",
                                style: {
                                    animationDelay: "0.5s"
                                }
                            }), s.jsx("div", {
                                className: "relative w-32 h-32 bg-gradient-to-br from-[#59A7F1] to-[#4A96E0] rounded-full flex items-center justify-center shadow-2xl shadow-[#59A7F1]/25",
                                children: s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "text-white font-['SCRUBLAND',Helvetica] text-lg font-bold",
                                        children: "$FREN"
                                    }), s.jsx("div", {
                                        className: "text-white/80 font-['SCRUBLAND',Helvetica] text-xs",
                                        children: "TRANSACTION"
                                    })]
                                })
                            }), s.jsx("div", {
                                className: "absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray850-night/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-[#59A7F1]/30 shadow-lg",
                                children: s.jsx("span", {
                                    className: "text-[#59A7F1] font-['SCRUBLAND',Helvetica] text-sm font-bold",
                                    children: "0% TAX"
                                })
                            })]
                        })
                    }), s.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16",
                        children: [s.jsx("div", {
                            className: `relative transition-all duration-800 ease-out delay-600 ${a?"opacity-100 translate-x-0":"opacity-0 -translate-x-20"}`,
                            children: s.jsxs("div", {
                                className: "bg-gray850-night/50 backdrop-blur-sm rounded-2xl p-8 border border-gray800-night/50 hover:border-[#59A7F1]/30 transition-all duration-300",
                                children: [s.jsxs("div", {
                                    className: "absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full flex flex-col items-center",
                                    children: [s.jsx("div", {
                                        className: `w-1 h-16 bg-gradient-to-b from-[#59A7F1] to-green-400 transition-all duration-1000 ${u===0||u===2?"opacity-100 animate-pulse":"opacity-50"}`
                                    }), s.jsx(Hl, {
                                        className: `w-6 h-6 text-green-400 transform rotate-90 transition-all duration-500 ${u===0||u===2?"scale-125 text-green-300":"scale-100"}`
                                    })]
                                }), s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-4",
                                        children: s.jsx(zf, {
                                            className: "w-8 h-8 text-green-400"
                                        })
                                    }), s.jsx("h3", {
                                        className: "text-2xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-2",
                                        children: "total Supply"
                                    }),  s.jsxs("div", {
                                        className: "bg-green-400/10 rounded-lg p-4",
                                        children: [s.jsx("div", {
                                            className: "text-green-400 font-['SCRUBLAND',Helvetica] text-2xl font-bold",
                                            children: "1,000,000,000"
                                        }),]
                                    })]
                                })]
                            })
                        }), s.jsx("div", {
                            className: `relative transition-all duration-800 ease-out delay-700 ${a?"opacity-100 translate-x-0":"opacity-0 translate-x-20"}`,
                            children: s.jsxs("div", {
                                className: "bg-gray850-night/50 backdrop-blur-sm rounded-2xl p-8 border border-gray800-night/50 hover:border-[#59A7F1]/30 transition-all duration-300",
                                children: [s.jsxs("div", {
                                    className: "absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full flex flex-col items-center",
                                    children: [s.jsx("div", {
                                        className: `w-1 h-16 bg-gradient-to-b from-[#59A7F1] to-orange-400 transition-all duration-1000 ${u===1||u===3?"opacity-100 animate-pulse":"opacity-50"}`
                                    }), s.jsx(Hl, {
                                        className: `w-6 h-6 text-orange-400 transform rotate-90 transition-all duration-500 ${u===1||u===3?"scale-125 text-orange-300":"scale-100"}`
                                    })]
                                }), s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center mx-auto mb-4",
                                        children: s.jsx(Af, {
                                            className: "w-8 h-8 text-orange-400"
                                        })
                                    }), s.jsx("h3", {
                                        className: "text-2xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-2",
                                        children: "0% BUY and SELL Tax fees"
                                    }),
                                    //  s.jsx("p", {
                                    //     className: "text-gray500-night font-['SCRUBLAND',Helvetica] mb-4",
                                    //     children: "Token Deflation"
                                    // }),
                                     s.jsxs("div", {
                                        className: "bg-orange-400/10 rounded-lg p-4",
                                        children: [s.jsx("div", {
                                            className: "text-orange-400 font-['SCRUBLAND',Helvetica] text-2xl font-bold",
                                            children: "LP 100% Burned"
                                        }),
                                        //  s.jsx("div", {
                                        //     className: "text-orange-300 text-sm mt-1",
                                        //     children: "Increasing token value"
                                        // })
                                    ]
                                    })]
                                })]
                            })
                        })]
                    }), s.jsxs("div", {
                        className: `transition-all duration-1000 ease-out delay-800 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: [s.jsxs("div", {
                            className: "text-center mb-8",
                            children: [s.jsx("h3", {
                                className: "text-3xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-4",
                                children: "ROADMAP"
                            }), s.jsx("p", {
                                className: "text-gray500-night font-['SCRUBLAND',Helvetica]",
                                children: "Expanding through innovative ventures"
                            })]
                        }), s.jsxs("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                            children: [s.jsx("div", {
                                className: `bg-gray850-night/50 backdrop-blur-sm rounded-2xl p-6 border border-gray800-night/50 hover:border-[#59A7F1]/30 transition-all duration-500 hover:scale-105 group transition-all duration-800 ease-out delay-900 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                                children: s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "w-14 h-14 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300",
                                        children: s.jsx(Mf, {
                                            className: "w-7 h-7 text-purple-400"
                                        })
                                    }), s.jsx("h4", {
                                        className: "text-xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-2",
                                        children: "MERCH"
                                    }), s.jsx("p", {
                                        className: "text-gray500-night text-sm",
                                        children: "Exclusive Frenchie merchandise and collectibles"
                                    }), s.jsx("div", {
                                        className: "mt-4 bg-purple-400/10 rounded-lg p-3",
                                        children: s.jsx("div", {
                                            className: "text-purple-400 font-['SCRUBLAND',Helvetica] text-sm font-bold",
                                            children: "PLANNING PHASE"
                                        })
                                    })]
                                })
                            }), s.jsx("div", {
                                className: `bg-gray850-night/50 backdrop-blur-sm rounded-2xl p-6 border border-gray800-night/50 hover:border-[#59A7F1]/30 transition-all duration-500 hover:scale-105 group transition-all duration-800 ease-out delay-1000 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                                children: s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "w-14 h-14 bg-pink-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300",
                                        children: s.jsx(Df, {
                                            className: "w-7 h-7 text-pink-400"
                                        })
                                    }), s.jsx("h4", {
                                        className: "text-xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-2",
                                        children: "ANIME"
                                    }), s.jsx("p", {
                                        className: "text-gray500-night text-sm",
                                        children: "Animated series featuring Legends of CHI"
                                    }), s.jsx("div", {
                                        className: "mt-4 bg-pink-400/10 rounded-lg p-3",
                                        children: s.jsx("div", {
                                            className: "text-pink-400 font-['SCRUBLAND',Helvetica] text-sm font-bold",
                                            children: "ON ROADMAP"
                                        })
                                    })]
                                })
                            }), s.jsx("div", {
                                className: `bg-gray850-night/50 backdrop-blur-sm rounded-2xl p-6 border border-gray800-night/50 hover:border-[#59A7F1]/30 transition-all duration-500 hover:scale-105 group transition-all duration-800 ease-out delay-1100 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                                children: s.jsxs("div", {
                                    className: "text-center",
                                    children: [s.jsx("div", {
                                        className: "w-14 h-14 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300",
                                        children: s.jsx(Tf, {
                                            className: "w-7 h-7 text-cyan-400"
                                        })
                                    }), s.jsx("h4", {
                                        className: "text-xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-2",
                                        children: "GAMES"
                                    }), s.jsx("p", {
                                        className: "text-gray500-night text-sm",
                                        children: "Interactive gaming experiences with Frenchie"
                                    }), s.jsx("div", {
                                        className: "mt-4 bg-cyan-400/10 rounded-lg p-3",
                                        children: s.jsx("div", {
                                            className: "text-cyan-400 font-['SCRUBLAND',Helvetica] text-sm font-bold",
                                            children: "ON ROADMAP"
                                        })
                                    })]
                                })
                            })]
                        })]
                    }), s.jsx("div", {
                        className: `text-center mt-16 transition-all duration-1000 ease-out delay-1200 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-20"}`,
                        children: s.jsxs("div", {
                            className: "bg-gradient-to-r from-[#59A7F1]/10 to-[#4A96E0]/10 rounded-2xl p-8 border border-[#59A7F1]/20",
                            children: [s.jsx("h4", {
                                className: "text-2xl font-['SCRUBLAND',Helvetica] text-gray50-night mb-4",
                                children: "JOIN THE FRENCHIE"
                            }), s.jsx("p", {
                                className: "text-gray500-night font-['SCRUBLAND',Helvetica] mb-6 max-w-2xl mx-auto",
                                children: "Every transaction contributes to charity, reduces token supply, and funds ecosystem growth. Be part of a community that does good while building value."
                            }), s.jsxs("button", {
                                onClick: () => window.open("https://app.uniswap.org", "_blank"),
                                className: "px-8 py-4 bg-gradient-to-r from-[#59A7F1] to-[#4A96E0] rounded-xl text-white font-['SCRUBLAND',Helvetica] font-bold hover:scale-105 hover:shadow-lg hover:shadow-[#59A7F1]/25 transition-all duration-300",
                                children: ["GET $FREN NOW", s.jsx(Hl, {
                                    className: "inline-block ml-2 w-5 h-5"
                                })]
                            })]
                        })
                    })]
                })]
            })]
        })
    },
    Gp = () => {
        const [a, p] = L.useState(!1), u = [{
            name: "Telegram",
            icon: s.jsx("svg", {
                className: "w-6 h-6",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                children: s.jsx("path", {
                    d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                })
            }),
            url: "https://t.me/frenchiethebulldog"
        }, {
            name: "X",
            icon: s.jsx("svg", {
                className: "w-6 h-6",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                children: s.jsx("path", {
                    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                })
            }),
            url: "https://x.com/frenchiethebull"
        }, {
            name: "TikTok",
            icon: s.jsx("svg", {
                className: "w-6 h-6",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                children: s.jsx("path", {
                    d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                })
            }),
            url: "https://www.tiktok.com/@frenchie.official"
        },
        {
            name: "Dextools",
            icon: s.jsx("img", {
                className: "w-6 h-6",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                src:"icon/dextools.svg",
            }),
            url: "https://www.dextools.io/app/en/ether/pool-explorer/0xTBA"
        }], w = [{
            name: "About",
            targetId: "hot-topics-section"
        }, {
            name: "Tokenomics",
            targetId: "partners-section"
        }, {
            name: "Roadmap",
            targetId: "roadmap-section"
        }, {
            name: "Charities",
            targetId: "charities-section"
        }], y = k => {
            const b = document.getElementById(k);
            b && b.scrollIntoView({
                behavior: "smooth",
                block: "start"
            }), p(!1)
        }, v = () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        }, N = () => {
            p(!a)
        };
        return s.jsx("div", {
            className: "bg-slate-900 flex flex-row justify-center w-full",
            children: s.jsxs("div", {
                className: "bg-gray900-night overflow-hidden w-full relative",
                children: [s.jsx("div", {
                    className: "fixed inset-0 w-full h-full bg-cover bg-no-repeat",
                    style: {
                        backgroundImage: "url('/background-illustration.png')",
                        backgroundPosition: "center -250px",
                        zIndex: -2
                    }
                }), s.jsx("div", {
                    className: "fixed inset-0 w-full h-full bg-gray900-night/85 backdrop-blur-sm",
                    style: {
                        zIndex: -1
                    }
                }), s.jsxs("div", {
                    className: "relative w-full",
                    children: [s.jsxs("div", {
                        className: "relative w-full",
                        children: [s.jsx("div", {
                            className: "w-[324px] h-[311px] absolute top-[356px] left-[1222px] rounded-[162px/155.5px] blur-[125px] bg-[linear-gradient(43deg,rgba(89,167,241,0.15)_0%,rgba(89,167,241,0.15)_100%)]"
                        }), s.jsx("div", {
                            className: "w-[513px] h-[493px] absolute top-[74px] left-[-215px] rounded-[256.5px/246.5px] blur-[125px] bg-[linear-gradient(43deg,rgba(89,167,241,0.08)_0%,rgba(89,167,241,0.08)_100%)]"
                        }), s.jsx("div", {
                            className: "w-[513px] h-[493px] absolute top-[1617px] left-[1629px] rounded-[256.5px/246.5px] blur-[125px] bg-[linear-gradient(43deg,rgba(89,167,241,0.08)_0%,rgba(89,167,241,0.08)_100%)]"
                        })]
                    }), s.jsxs("header", {
                        className: "fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-[1400px] px-4 sm:px-6",
                        children: [s.jsxs("div", {
                            className: "flex items-center justify-between bg-gray900-night/20 backdrop-blur-xl border border-gray800-night/30 rounded-2xl px-4 sm:px-8 py-4 shadow-2xl",
                            children: [s.jsx("div", {
                                className: "flex items-center",
                                children: s.jsx("img", {
                                    src: "/cropped_circle_image.webp",
                                    alt: "Logo",
                                    className: "w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-[#59A7F1]/20"
                                })
                            }), s.jsx("div", {
                                className: "hidden lg:flex items-center justify-center gap-8",
                                children: s.jsx("nav", {
                                    className: "flex items-center gap-6",
                                    children: w.map(k => s.jsx("button", {
                                        onClick: () => y(k.targetId),
                                        className: "text-white hover:text-white font-['SCRUBLAND',Helvetica] text-xl font-bold transition-all duration-200 cursor-pointer px-4 py-2 hover:bg-[#4A96E0] rounded-lg border border-[#59A7F1]/50 hover:border-[#4A96E0] bg-[#59A7F1] backdrop-blur-sm shadow-lg hover:scale-105 hover:shadow-lg hover:shadow-[#59A7F1]/25",
                                        style: {
                                            textShadow: "0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)"
                                        },
                                        children: k.name
                                    }, k.name))
                                })
                            }), s.jsxs("div", {
                                className: "hidden md:flex items-center justify-end gap-4",
                                children: [s.jsx("div", {
                                    className: "flex items-center gap-3",
                                    children: u.map(k => s.jsx("a", {
                                        href: k.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "p-3 rounded-lg bg-gray800-night/40 backdrop-blur-sm hover:bg-gray700-night/40 hover:scale-110 transition-all duration-200 cursor-pointer group",
                                        title: k.name,
                                        children: s.jsx("div", {
                                            className: "text-gray300-night group-hover:text-[#59A7F1] transition-colors duration-200",
                                            children: k.icon
                                        })
                                    }, k.name))
                                }), s.jsx("button", {
                                    onClick: () => window.open("https://app.uniswap.org/", "_blank"),
                                    className: "text-white hover:text-white font-['SCRUBLAND',Helvetica] text-xl font-bold transition-all duration-200 cursor-pointer px-4 py-2 hover:bg-[#4A96E0] rounded-lg border border-[#59A7F1]/50 hover:border-[#4A96E0] bg-[#59A7F1] backdrop-blur-sm shadow-lg hover:scale-105 hover:shadow-lg hover:shadow-[#59A7F1]/25",
                                    style: {
                                        textShadow: "0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)"
                                    },
                                    children: "Buy Now"
                                })]
                            }), s.jsxs("div", {
                                className: "md:hidden flex items-center gap-2",
                                children: [s.jsx("button", {
                                    onClick: () => window.open("https://app.uniswap.org/", "_blank"),
                                    className: "text-white hover:text-white font-['SCRUBLAND',Helvetica] text-lg font-bold transition-all duration-200 cursor-pointer px-3 py-2 hover:bg-[#4A96E0] rounded-lg border border-[#59A7F1]/50 hover:border-[#4A96E0] bg-[#59A7F1] backdrop-blur-sm shadow-lg hover:scale-105",
                                    style: {
                                        textShadow: "0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)"
                                    },
                                    children: "Buy"
                                }), s.jsx("button", {
                                    onClick: N,
                                    className: "p-2 rounded-lg bg-gray800-night/40 backdrop-blur-sm hover:bg-gray700-night/40 transition-all duration-200",
                                    children: a ? s.jsx(oc, {
                                        className: "w-5 h-5 text-gray300-night"
                                    }) : s.jsx(Ff, {
                                        className: "w-5 h-5 text-gray300-night"
                                    })
                                })]
                            })]
                        }), a && s.jsx("div", {
                            className: "md:hidden mt-2 bg-gray900-night/95 backdrop-blur-xl border border-gray800-night/30 rounded-2xl p-4 shadow-2xl",
                            children: s.jsxs("div", {
                                className: "flex flex-col gap-4",
                                children: [s.jsx("nav", {
                                    className: "flex flex-col gap-3 border-b border-gray800-night/50 pb-4",
                                    children: w.map(k => s.jsx("button", {
                                        onClick: () => y(k.targetId),
                                        className: "text-white hover:text-white font-['SCRUBLAND',Helvetica] text-xl font-bold transition-all duration-200 cursor-pointer text-left py-3 px-4 hover:bg-[#4A96E0] rounded-lg border border-[#59A7F1]/50 hover:border-[#4A96E0] bg-[#59A7F1] backdrop-blur-sm shadow-lg hover:scale-105",
                                        style: {
                                            textShadow: "0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)"
                                        },
                                        children: k.name
                                    }, k.name))
                                }), s.jsx("div", {
                                    className: "flex items-center justify-center gap-4",
                                    children: u.map(k => s.jsx("a", {
                                        href: k.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "p-3 rounded-lg bg-gray800-night/40 backdrop-blur-sm hover:bg-gray700-night/40 hover:scale-110 transition-all duration-200 cursor-pointer group",
                                        title: k.name,
                                        onClick: () => p(!1),
                                        children: s.jsx("div", {
                                            className: "text-gray300-night group-hover:text-[#59A7F1] transition-colors duration-200",
                                            children: k.icon
                                        })
                                    }, k.name))
                                })]
                            })
                        })]
                    }), s.jsxs("div", {
                        className: "w-full flex flex-col",
                        children: [s.jsx(Hp, {}), s.jsx(_p, {}), s.jsx(Wp, {}), s.jsx("div", {
                            id: "hot-topics-section",
                            children: s.jsx(Bp, {})
                        }), s.jsx("div", {
                            id: "partners-section",
                            children: s.jsx(Vp, {})
                        }), s.jsx("div", {
                            id: "roadmap-section",
                            children: s.jsx(Qp, {})
                        }), s.jsx("div", {
                            id: "charities-section",
                            children: s.jsx(Fp, {})
                        }), s.jsx(Up, {})]
                    }), s.jsx($n, {
                        variant: "outline",
                        className: "w-14 h-14 rounded-full fixed bottom-8 right-8 p-2 hover:scale-110 transition-transform duration-200 bg-[#59A7F1] hover:bg-[#4A96E0] border-[#59A7F1] hover:border-[#4A96E0]",
                        onClick: v,
                        children: s.jsx("span", {
                            className: "font-['SCRUBLAND',Helvetica] font-bold text-white text-xs",
                            children: "TOP"
                        })
                    })]
                })]
            })
        })
    },
    Kp = () => s.jsxs("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-gray900-night",
        children: [s.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-br from-gray900-night via-gray850-night to-gray900-night animate-pulse"
        }), s.jsxs("div", {
            className: "absolute inset-0 overflow-hidden",
            children: [s.jsx("div", {
                className: "w-[400px] h-[400px] absolute top-1/4 left-1/4 rounded-full blur-3xl bg-[#59A7F1]/10 animate-float"
            }), s.jsx("div", {
                className: "w-[300px] h-[300px] absolute bottom-1/4 right-1/4 rounded-full blur-3xl bg-[#59A7F1]/5 animate-float delay-1000"
            })]
        }), s.jsxs("div", {
            className: "relative z-10 flex flex-col items-center justify-center space-y-8",
            children: [s.jsxs("div", {
                className: "relative flex items-center justify-center",
                children: [s.jsx("div", {
                    className: "absolute inset-0 bg-gradient-to-r from-[#59A7F1]/30 to-[#59A7F1]/30 rounded-full blur-2xl animate-pulse scale-150"
                }), s.jsxs("div", {
                    className: "relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center",
                    children: [s.jsx("div", {
                        className: "absolute inset-0 border-4 border-[#59A7F1]/30 rounded-full animate-ping"
                    }), s.jsx("div", {
                        className: "absolute inset-8 border-3 border-[#59A7F1]/50 rounded-full animate-ping",
                        style: {
                            animationDelay: "0.5s"
                        }
                    }), s.jsx("div", {
                        className: "absolute inset-16 border-2 border-[#59A7F1]/70 rounded-full animate-ping",
                        style: {
                            animationDelay: "1s"
                        }
                    }), s.jsx("div", {
                        className: "relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 flex items-center justify-center",
                        children: s.jsx("img", {
                            className: "w-full h-full object-contain drop-shadow-2xl animate-pulse",
                            alt: "Frenchie Loading",
                            src: "/Transparent PNG (1) copy.webp",
                            style: {
                                animationDuration: "2s",
                                animationTimingFunction: "ease-in-out"
                            }
                        })
                    })]
                })]
            }), s.jsx("div", {
                className: "text-center space-y-4",
                children: s.jsx("div", {
                    className: "text-[#59A7F1] font-['SCRUBLAND',Helvetica] text-lg animate-fade-in-up delay-200",
                    children: "LOADING"
                })
            }), s.jsx("div", {
                className: "w-64 sm:w-80 h-2 bg-gray800-night rounded-full overflow-hidden animate-fade-in-up delay-300",
                children: s.jsx("div", {
                    className: "h-full bg-gradient-to-r from-[#59A7F1] to-[#4A96E0] rounded-full animate-loading-bar"
                })
            }), s.jsx("p", {
                className: "text-gray500-night text-sm sm:text-base font-['SCRUBLAND',Helvetica] animate-fade-in-up delay-400 text-center max-w-md",
                children: "Preparing your Frenchie experience..."
            })]
        })]
    }),
    Yp = () => {
        const [a, p] = L.useState(!0), [u, w] = L.useState(!0), [y, v] = L.useState(!1);
        return L.useEffect(() => {
            const N = setTimeout(() => {
                    p(!1), setTimeout(() => {
                        w(!1), v(!0)
                    }, 500)
                }, 4e3),
                k = () => {
                    setTimeout(() => {
                        p(!1), setTimeout(() => {
                            w(!1), v(!0)
                        }, 500)
                    }, 2e3)
                };
            return document.readyState === "complete" ? k() : window.addEventListener("load", k), () => {
                clearTimeout(N), window.removeEventListener("load", k)
            }
        }, []), s.jsxs(L.StrictMode, {
            children: [u && s.jsx("div", {
                className: `transition-opacity duration-500 ease-in-out ${a?"opacity-100":"opacity-0"}`,
                children: s.jsx(Kp, {})
            }), y && s.jsx("div", {
                className: `transition-opacity duration-500 ease-in-out ${y?"opacity-100":"opacity-0"}`,
                children: s.jsx(Gp, {})
            })]
        })
    };
Sf.createRoot(document.getElementById("app")).render(s.jsx(Yp, {}));