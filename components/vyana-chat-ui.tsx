"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { VyanaTitle } from "../Vyana-chat/components/vyana-intro"
import "./vyana-chat.css"
import {
  ArrowUp, AudioLines, Blocks, Bot, ChevronDown, CircleHelp, Compass,
  Download, History, Menu, MessageSquarePlus, Mic, Paperclip, Plus, Search,
  Settings, Sparkles, X,
} from "lucide-react"

type ModelId = "vyana1" | "vyana2" | "vyana3"

const MODEL_OPTIONS: { id: ModelId; label: string; badge: string; description: string }[] = [
  { id: "vyana1", label: "Vyana [ H ]", badge: "Hydrogen", description: "Generate a full landing page" },
  { id: "vyana2", label: "Vyana [ He ]", badge: "Helium", description: "Design an AI workflow funnel" },
  { id: "vyana3", label: "Vyana [ C ]", badge: "Carbon", description: "Extract info from docs/images" },
]

const appIcons = [
  ["gmail", "Gmail"], ["youtube", "YouTube"], ["google-calendar", "Google Calendar"],
  ["google-photos", "Google Photos"], ["google-maps", "Google Maps"], ["google-docs", "Google Docs"],
]

const navigation = [
  { label: "New chat", icon: MessageSquarePlus },
  { label: "Search conversations", icon: Search },
  { label: "AI agents", icon: Bot },
  { label: "Connected apps", icon: Blocks },
  { label: "Explore tools", icon: Compass },
  { label: "Settings", icon: Settings },
]

interface VyanaChatUIProps {
  onGenerate: (prompt: string) => void
  onExitVibeCoding?: () => void
}

export default function VyanaChatUI({ onGenerate, onExitVibeCoding }: VyanaChatUIProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mode, setMode] = useState<"Chat" | "Task">("Chat")
  const [prompt, setPrompt] = useState("")
  const [panel, setPanel] = useState<string | null>(null)
  const [modelOpen, setModelOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelId>("vyana1")
  const [file, setFile] = useState<{ name: string; base64: string; mimeType: string } | null>(null)
  const [notice, setNotice] = useState("")
  const menuButton = useRef<HTMLButtonElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const activeModel = MODEL_OPTIONS.find((m) => m.id === selectedModel)!

  useEffect(() => {
    document.body.setAttribute("data-vibe-coding", "true")
    return () => {
      document.body.removeAttribute("data-vibe-coding")
    }
  }, [])

  const closeSidebar = () => {
    setSidebarOpen(false)
    menuButton.current?.focus()
  }

  const openNavigation = (label: string) => {
    if (label === "New chat") {
      setPrompt("")
      setNotice("")
      setPanel(null)
      closeSidebar()
      return
    }
    setPanel(label)
    closeSidebar()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result?.toString().split(",")[1] || ""
      setFile({ name: selectedFile.name, base64, mimeType: selectedFile.type })
      setNotice(`Attached: ${selectedFile.name}`)
    }
    reader.readAsDataURL(selectedFile)
  }

  const submitPrompt = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!prompt.trim() && !file) return

    if (selectedModel === "vyana2") {
      router.push(`/workflow?goal=${encodeURIComponent(prompt.trim())}`)
      return
    }

    if (selectedModel === "vyana3") {
      const storageKey = `vyana3_upload_${Date.now()}`
      if (file && typeof window !== "undefined") {
        sessionStorage.setItem(storageKey, JSON.stringify(file))
      }
      router.push(`/extract?prompt=${encodeURIComponent(prompt.trim())}${file ? `&fileKey=${storageKey}` : ""}`)
      return
    }

    // Vyana 1.0: use the exact same main website generation functionality
    onGenerate(prompt.trim())
  }

  return (
    <main className={`workspace font-sans${sidebarOpen ? " sidebar-open" : ""}`}>
      <header className="topbar">
        <button ref={menuButton} className="icon-button menu-button" aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"} aria-expanded={sidebarOpen} aria-controls="main-sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="top-actions">
          {onExitVibeCoding && (
            <button
              type="button"
              onClick={onExitVibeCoding}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 14px",
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 600,
                background: "rgba(16, 185, 129, 0.12)",
                border: "1px solid rgba(52, 211, 153, 0.45)",
                color: "#ecfdf5",
                backdropFilter: "blur(12px)",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.18)",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
              <span>Vibe Coding</span>
              <span style={{ padding: "1px 6px", borderRadius: 9999, fontSize: 10, background: "rgba(52, 211, 153, 0.2)", color: "#6ee7b7" }}>ON</span>
            </button>
          )}
          <button className="top-pill" onClick={() => setPanel("Get app")}><Download size={16} /> Get app</button>
          <button className="icon-button top-help" aria-label="Help" onClick={() => setPanel("Help & updates")}><CircleHelp size={18} /></button>
        </div>
      </header>

      <button className="sidebar-backdrop" aria-label="Close sidebar" aria-hidden={!sidebarOpen} tabIndex={sidebarOpen ? 0 : -1} onClick={closeSidebar} />
      <aside id="main-sidebar" className="sidebar" aria-label="Main navigation" aria-hidden={!sidebarOpen} inert={!sidebarOpen}>
        <div className="sidebar-heading"><span className="brand-mark"><img src="/Glossy Emerald Molecular Orbit Emblem.png" alt="Vyana" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} /></span><span>Vyana</span><button className="icon-button sidebar-close" aria-label="Close sidebar" onClick={closeSidebar}><X size={18} /></button></div>
        <div className="sidebar-nav">
          {navigation.slice(0, 2).map(({ label, icon: Icon }) => <button key={label} className={label === "New chat" ? "nav-item nav-new" : "nav-item"} onClick={() => openNavigation(label)}><Icon size={18} />{label}</button>)}
          <div className="recent-label"><History size={16} /> Recent chats</div>
          <p className="empty-recent">Your conversations will appear here.</p>
          {navigation.slice(2).map(({ label, icon: Icon }) => <button key={label} className="nav-item" onClick={() => openNavigation(label)}><Icon size={18} />{label}</button>)}
        </div>
        <div className="sidebar-footer"><span className="footer-icon"><img src="/Glossy Emerald Molecular Orbit Emblem.png" alt="Vyana" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} /></span><div><strong>Vyana</strong><span>by Vybex Studio</span></div></div>
      </aside>

      <section className="hero" aria-label="Vyana assistant">
        <div className="app-icons" aria-label="App integrations">
          {appIcons.map(([slug, name]) => <img key={slug} src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${slug}/default.svg`} alt={name} width={22} height={22} />)}
        </div>
        <VyanaTitle />
        <p className="subtitle">Your intelligent workspace, powered by Vybex Studio.</p>
        <button className="get-started" onClick={() => setPanel("Connected apps")}>Get started</button>

        <form className="composer" onSubmit={submitPrompt}>
          <input ref={fileInputRef} type="file" accept="image/*,.pdf,.txt,.md,.doc,.docx" className="sr-only" onChange={handleFileChange} />
          <button type="button" className="composer-icon add-button" aria-label="Add attachment" onClick={() => fileInputRef.current?.click()}><Plus size={24} /><span /></button>
          <label className="sr-only" htmlFor="prompt">Ask Vyana</label>
          <input id="prompt" value={prompt} onChange={(event) => { setPrompt(event.target.value); setNotice("") }} placeholder="Ask Vyana" autoComplete="off" />
          <div className="composer-actions">
            <div className="model-wrap">
              <button type="button" className="model-button" aria-expanded={modelOpen} onClick={() => setModelOpen(!modelOpen)}>{activeModel.label} <ChevronDown size={15} /></button>
              {modelOpen && (
                <div className="model-menu">
                  <strong>Model</strong>
                  {MODEL_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedModel(option.id)
                        setModelOpen(false)
                        setNotice("")
                      }}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: 2,
                        padding: "8px 10px",
                        borderRadius: 8,
                        border: "1px solid",
                        borderColor: selectedModel === option.id ? "#80aaff" : "transparent",
                        background: selectedModel === option.id ? "rgba(128,170,255,0.12)" : "transparent",
                        color: "#f1f1f2",
                        cursor: "pointer",
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{option.label} ({option.badge})</span>
                      <small>{option.description}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {(prompt.trim() || file) ? <button className="composer-icon send-button" type="submit" aria-label="Send message"><ArrowUp size={19} /></button> : <button className="composer-icon" type="button" aria-label="Voice input" onClick={() => setNotice("Voice input is not connected yet.")}><Mic size={19} /></button>}
          </div>
        </form>
        <div className="mode-switch" role="group" aria-label="Assistant mode">
          <button className={mode === "Chat" ? "mode active" : "mode"} aria-pressed={mode === "Chat"} onClick={() => { setMode("Chat"); setNotice("") }}>Chat</button>
          <button className={mode === "Task" ? "mode active" : "mode"} aria-pressed={mode === "Task"} onClick={() => { setMode("Task"); setNotice("Task execution requires connected tools and an account.") }}>Task</button>
        </div>
        {notice && <p className="notice" role="status">{notice}</p>}
      </section>

      {panel && <div className="dialog-backdrop" onClick={() => setPanel(null)}><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()}><div className="dialog-heading"><span className="dialog-icon">{panel === "Connected apps" ? <Blocks size={20} /> : panel === "Prompts" ? <img src="/Glossy Emerald Molecular Orbit Emblem.png" alt="Vyana" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} /> : <AudioLines size={20} />}</span><button className="icon-button" aria-label="Close" onClick={() => setPanel(null)}><X size={19} /></button></div><h2 id="dialog-title">{panel}</h2><p>{panel === "Connected apps" ? "Bring your apps and your work together in Vyana. App connections are not configured yet." : panel === "Search conversations" || panel === "Recent chats" ? "Conversation history will be available once an account and database are connected." : panel === "AI agents" || panel === "Explore tools" ? "Agents and tools will be available once the required services are connected." : panel === "Prompts" ? "Start with an idea, a question, or a task. Your prompt library will appear here when available." : panel === "Get app" ? "Vyana is currently available in your browser." : "This feature will be available after Vyana is configured."}</p><button className="dialog-done" onClick={() => setPanel(null)}>Got it</button></section></div>}
      <span className="sr-only"><Paperclip /> Attachments and tools require configuration.</span>
    </main>
  )
}
