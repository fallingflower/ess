import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Panel({ title, children }) {
    return (_jsxs("section", { style: {
            border: "1px solid rgba(148, 163, 184, 0.18)",
            borderRadius: "20px",
            padding: "22px",
            background: "rgba(15, 23, 42, 0.72)",
            boxShadow: "0 18px 60px rgba(15, 23, 42, 0.35)",
            backdropFilter: "blur(12px)"
        }, children: [_jsx("h2", { style: {
                    margin: "0 0 16px",
                    fontSize: "18px",
                    color: "#f8fafc"
                }, children: title }), children] }));
}
