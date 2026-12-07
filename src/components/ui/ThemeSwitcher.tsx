"use client"

import { useState, useRef, useEffect } from "react"
import { useTheme } from "@/context/ThemeContext"
import { THEMES, ThemeId } from "@/lib/themes"

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <div ref={ref} style={{ position: "relative" }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen((p) => !p)}
        style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "6px 12px",
          border: `1px solid ${theme.accent}40`,
          borderRadius: "4px",
          background: `${theme.accent}10`,
          color: theme.accent,
          fontSize: "12px",
          fontFamily: "'Courier New', monospace",
          letterSpacing: "2px",
          cursor: "pointer",
          transition: "all .2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = theme.accent)}
        onMouseLeave={e => (e.currentTarget.style.borderColor = `${theme.accent}40`)}
        aria-label="Switch theme"
        aria-expanded={open}
      >
        <span>{theme.icon}</span>
        <span style={{ display: "none", fontSize: "10px" }} className="md-show">{theme.name}</span>
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="none"
          style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute", top: "calc(100% + 8px)", right: 0,
            minWidth: "160px",
            background: "#0d0d0f",
            border: `1px solid ${theme.accent}30`,
            borderRadius: "6px",
            overflow: "hidden",
            zIndex: 100,
            boxShadow: `0 8px 32px rgba(0,0,0,.6), 0 0 20px ${theme.accent}10`,
          }}
        >
          <div style={{ padding: "8px 12px 6px", fontSize: "9px", letterSpacing: "3px", color: "#444", fontFamily: "Courier New" }}>
            THEME
          </div>
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTheme(t.id as ThemeId); setOpen(false) }}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: "10px",
                padding: "10px 14px",
                background: t.id === theme.id ? `${t.accent}18` : "transparent",
                border: "none",
                borderLeft: t.id === theme.id ? `2px solid ${t.accent}` : "2px solid transparent",
                color: t.id === theme.id ? t.accent : "#666",
                fontSize: "12px", fontFamily: "'Courier New', monospace",
                letterSpacing: "1px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all .15s",
              }}
              onMouseEnter={e => { if (t.id !== theme.id) e.currentTarget.style.color = "#aaa" }}
              onMouseLeave={e => { if (t.id !== theme.id) e.currentTarget.style.color = "#666" }}
            >
              <span style={{ fontSize: "14px" }}>{t.icon}</span>
              <span>
                <div style={{ fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontSize: "10px", opacity: .6, marginTop: "1px" }}>{t.description}</div>
              </span>
              {t.id === theme.id && (
                <span style={{ marginLeft: "auto", width: "6px", height: "6px", borderRadius: "50%", background: t.accent, flexShrink: 0 }} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
