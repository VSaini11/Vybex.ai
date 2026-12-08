"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { VyanaTitle } from "@/components/vyana-intro"
import {
  ArrowUp, AudioLines, Blocks, Bot, ChevronDown, CircleHelp, Compass,
  Download, History, Loader2, Menu, MessageSquarePlus, Mic, Paperclip, Plus, Search,
  Settings, Sparkles, X,
} from "lucide-react"

type ModelId = "vyana1" | "vyana2" | "vyana3"

const MODEL_OPTIONS: { id: ModelId; label: string; badge: string; description: string }[] = [
  { id: "vyana1", label: "Vyana 1.0", badge: "Builder", description: "Generate a full landing page" },
  { id: "vyana2", label: "Vyana 2.0", badge: "Architect", description: "Design an AI workflow funnel" },
  { id: "vyana3", label: "Vyana 3.0", badge: "Extractor", description: "Extract info from docs/images" },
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

export function VyanaWorkspace() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [vibeCoding, setVibeCoding] = useState(true)
  const [mode, setMode] = useState<"Chat" | "Task">("Chat")
  const [prompt, setPrompt] = useState("")
  const [panel, setPanel] = useState<string | null>(null)
  const [modelOpen, setModelOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelId>("vyana1")
  const [file, setFile] = useState<{ name: string; base64: string; mimeType: string } | null>(null)
  const [generating, setGenerating] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null)
  const [notice, setNotice] = useState("")
  const menuButton = useRef<HTMLButtonElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const activeModel = MODEL_OPTIONS.find((m) => m.id === selectedModel)!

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

  const submitPrompt = async (event: React.FormEvent<HTMLFormElement>) => {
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

    // Vyana 1.0: Generate full landing page
    setGenerating(true)
    setNotice("")
    setGeneratedHtml(null)
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate landing page.")
      }
      const html =
        data.html ||
        data.files?.["index.html"] ||
        data.project?.files?.["index.html"] ||
        null
      if (html) {
        setGeneratedHtml(html)
      } else {
        setNotice("Landing page generated successfully.")
      }
    } catch (err: any) {
      setNotice(err.message || "Unable to connect to /api/generate.")
    } finally {
      setGenerating(false)
    }
  }

  return (
    <main className={`workspace font-sans${sidebarOpen ? " sidebar-open" : ""}`}>
      <header className="topbar">
        <button ref={menuButton} className="icon-button menu-button" aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"} aria-expanded={sidebarOpen} aria-controls="main-sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="top-actions">
          <button
            type="button"
            className="top-pill"
            aria-pressed={vibeCoding}
            onClick={() => setVibeCoding(!vibeCoding)}
            style={{
              border: vibeCoding ? "1px solid #00ff41" : "1px solid transparent",
              background: vibeCoding ? "rgba(0,255,65,0.12)" : undefined,
              color: vibeCoding ? "#00ff41" : undefined,
            }}
          >
            <Sparkles size={15} /> Vibe Coding: {vibeCoding ? "ON" : "OFF"}
          </button>
          <button className="top-pill" onClick={() => setPanel("Get app")}><Download size={16} /> Get app</button>
          <button className="icon-button top-help" aria-label="Help" onClick={() => setPanel("Help & updates")}><CircleHelp size={18} /></button>
        </div>
      </header>

      <button className="sidebar-backdrop" aria-label="Close sidebar" aria-hidden={!sidebarOpen} tabIndex={sidebarOpen ? 0 : -1} onClick={closeSidebar} />
        <aside id="main-sidebar" className="sidebar" aria-label="Main navigation" aria-hidden={!sidebarOpen} inert={!sidebarOpen}>
          <div className="sidebar-heading"><span className="brand-mark"><Sparkles size={19} /></span><span>Vyana</span><button className="icon-button sidebar-close" aria-label="Close sidebar" onClick={closeSidebar}><X size={18} /></button></div>
          <div className="sidebar-nav">
            {navigation.slice(0, 2).map(({ label, icon: Icon }) => <button key={label} className={label === "New chat" ? "nav-item nav-new" : "nav-item"} onClick={() => openNavigation(label)}><Icon size={18} />{label}</button>)}
            <div className="recent-label"><History size={16} /> Recent chats</div>
            <p className="empty-recent">Your conversations will appear here.</p>
            {navigation.slice(2).map(({ label, icon: Icon }) => <button key={label} className="nav-item" onClick={() => openNavigation(label)}><Icon size={18} />{label}</button>)}
          </div>
          <div className="sidebar-footer"><span className="footer-icon"><Sparkles size={17} /></span><div><strong>Vyana</strong><span>by Vybex Studio</span></div></div>
        </aside>

      {vibeCoding ? (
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
          <input id="prompt" value={prompt} onChange={(event) => { setPrompt(event.target.value); setNotice("") }} placeholder={selectedModel === "vyana2" ? "Describe your AI workflow goal..." : selectedModel === "vyana3" ? "Ask Vyana 3.0 to extract from docs/images..." : "Ask Vyana to build a landing page..."} autoComplete="off" />
          <div className="composer-actions">
            <div className="model-wrap">
              <button type="button" className="model-button" aria-expanded={modelOpen} onClick={() => setModelOpen(!modelOpen)}>
                {activeModel.label} <ChevronDown size={15} />
              </button>
              {modelOpen && (
                <div className="model-menu">
                  <strong>Select Model</strong>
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
                        borderColor: selectedModel === option.id ? "#00ff41" : "transparent",
                        background: selectedModel === option.id ? "rgba(0,255,65,0.1)" : "transparent",
                        color: "#f1f1f2",
                        cursor: "pointer",
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: 13 }}>
                        {option.label} <small style={{ opacity: 0.7 }}>({option.badge})</small>
                      </span>
                      <small>{option.description}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {(prompt.trim() || file) ? (
              <button className="composer-icon send-button" type="submit" disabled={generating} aria-label="Send message">
                {generating ? <Loader2 size={18} className="animate-spin" /> : <ArrowUp size={19} />}
              </button>
            ) : (
              <button className="composer-icon" type="button" aria-label="Voice input" onClick={() => setNotice("Voice input is not connected yet.")}><Mic size={19} /></button>
            )}
          </div>
        </form>
        <div className="mode-switch" role="group" aria-label="Assistant mode">
          <button className={mode === "Chat" ? "mode active" : "mode"} aria-pressed={mode === "Chat"} onClick={() => { setMode("Chat"); setNotice("") }}>Chat</button>
          <button className={mode === "Task" ? "mode active" : "mode"} aria-pressed={mode === "Task"} onClick={() => { setMode("Task"); setNotice("Task execution requires connected tools and an account.") }}>Task</button>
        </div>
        {notice && <p className="notice" role="status">{notice}</p>}
        {generatedHtml && (
          <div style={{ width: "100%", maxWidth: 960, marginTop: 24, borderRadius: 14, overflow: "hidden", border: "1px solid #41444b" }}>
            <iframe title="Generated Landing Page" srcDoc={generatedHtml} style={{ width: "100%", height: 520, border: 0, background: "#fff" }} />
          </div>
        )}
      </section>
      ) : (
        <section className="hero" aria-label="Standard view">
          <VyanaTitle />
          <p className="subtitle">Enable Vibe Coding Environment above to launch the Vyana 1.0, 2.0 & 3.0 workspace.</p>
          <button className="get-started" onClick={() => setVibeCoding(true)}>Enter Vibe Coding Environment</button>
        </section>
      )}

      {panel && <div className="dialog-backdrop" onClick={() => setPanel(null)}><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()}><div className="dialog-heading"><span className="dialog-icon">{panel === "Connected apps" ? <Blocks size={20} /> : panel === "Prompts" ? <Sparkles size={20} /> : <AudioLines size={20} />}</span><button className="icon-button" aria-label="Close" onClick={() => setPanel(null)}><X size={19} /></button></div><h2 id="dialog-title">{panel}</h2><p>{panel === "Connected apps" ? "Bring your apps and your work together in Vyana. App connections are not configured yet." : panel === "Search conversations" || panel === "Recent chats" ? "Conversation history will be available once an account and database are connected." : panel === "AI agents" || panel === "Explore tools" ? "Agents and tools will be available once the required services are connected." : panel === "Prompts" ? "Start with an idea, a question, or a task. Your prompt library will appear here when available." : panel === "Get app" ? "Vyana is currently available in your browser." : "This feature will be available after Vyana is configured."}</p><button className="dialog-done" onClick={() => setPanel(null)}>Got it</button></section></div>}
      <span className="sr-only"><Paperclip /> Attachments and tools require configuration.</span>
    </main>
  )
}
