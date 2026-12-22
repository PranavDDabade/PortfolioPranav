import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { adminRequest, fetchCurrentAdmin, fetchPortfolio, loginAdmin } from '../lib/api'
import type {
  AdminUser,
  ContactMessageItem,
  EducationItem,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../types/portfolio'

const TOKEN_KEY = 'portfolio_admin_token'
type Tab = 'messages' | 'projects' | 'skills' | 'career' | 'profile'

const inputCls =
  'min-h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink placeholder:text-muted/60'
const btnDark =
  'inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-[var(--ink)] px-4 text-sm font-semibold text-[var(--cream)] transition hover:bg-[#3A0C1E] disabled:opacity-60'
const btnGhost =
  'inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-line bg-[var(--cream)] px-4 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--card-tint)]'

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [user, setUser] = useState<AdminUser | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(Boolean(token))
  const [tab, setTab] = useState<Tab>('messages')

  const [loginEmail, setLoginEmail] = useState('pranavddabade@gmail.com')
  const [loginPassword, setLoginPassword] = useState('')
  const [authError, setAuthError] = useState('')

  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null)
  const [messages, setMessages] = useState<ContactMessageItem[]>([])
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  // Quick-add / edit states
  const [newProject, setNewProject] = useState({
    name: '',
    type: 'FULL STACK',
    description: '',
    tags: 'React, Node.js, MongoDB',
    url: '',
    source: '',
    image: '',
    visualType: 'image' as 'image' | 'heartArt',
    order: 3,
  })
  const [newSkill, setNewSkill] = useState({ number: '05', title: '', description: '', order: 5 })
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null)
  const [editingSkill, setEditingSkill] = useState({ number: '', title: '', description: '', order: 1 })
  const [newExp, setNewExp] = useState({ period: '', role: '', company: '', description: '', order: 1 })
  const [newEdu, setNewEdu] = useState({ period: '', degree: '', institution: '', score: '', order: 1 })
  const [profileDraft, setProfileDraft] = useState<ProfileData | null>(null)

  const notify = (type: 'ok' | 'err', text: string) => setBanner({ type, text })

  const loadDashboard = useCallback(async (authToken: string) => {
    try {
      const [portRes, msgRes] = await Promise.all([
        fetchPortfolio(),
        adminRequest<ContactMessageItem[]>('GET', '/api/admin/messages', authToken),
      ])
      setPortfolio(portRes)
      setProfileDraft(portRes.profile)
      setMessages(msgRes)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to load dashboard data.')
    }
  }, [])

  useEffect(() => {
    if (!token) {
      setCheckingAuth(false)
      return
    }
    fetchCurrentAdmin(token)
      .then((res) => {
        setUser(res.user)
        return loadDashboard(token)
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY)
        setToken('')
        setUser(null)
      })
      .finally(() => setCheckingAuth(false))
  }, [token, loadDashboard])

  async function handleLogin(e: FormEvent) {
    e.preventDefault()
    setAuthError('')
    try {
      const res = await loginAdmin(loginEmail, loginPassword)
      localStorage.setItem(TOKEN_KEY, res.token)
      setToken(res.token)
      setUser(res.user)
      setLoginPassword('')
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed')
    }
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY)
    setToken('')
    setUser(null)
  }

  async function handleDelete(resource: string, id?: string) {
    if (!id) return
    try {
      await adminRequest('DELETE', `/api/admin/${resource}/${id}`, token)
      notify('ok', 'Item deleted.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Delete failed')
    }
  }

  async function handleAddProject(e: FormEvent) {
    e.preventDefault()
    try {
      await adminRequest<ProjectItem>('POST', '/api/admin/projects', token, {
        ...newProject,
        tags: newProject.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      })
      setNewProject({
        name: '',
        type: 'FULL STACK',
        description: '',
        tags: 'React, Node.js, MongoDB',
        url: '',
        source: '',
        image: '',
        visualType: 'image',
        order: (portfolio?.projects.length || 0) + 1,
      })
      notify('ok', 'Project added to MongoDB.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to add project')
    }
  }

  async function handleAddSkill(e: FormEvent) {
    e.preventDefault()
    try {
      await adminRequest<SkillItem>('POST', '/api/admin/skills', token, newSkill)
      setNewSkill({ number: `0${(portfolio?.skills.length || 0) + 2}`, title: '', description: '', order: 5 })
      notify('ok', 'Skill group added.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to add skill')
    }
  }

  function startEditSkill(skill: SkillItem) {
    if (!skill._id) return
    setEditingSkillId(skill._id)
    setEditingSkill({
      number: skill.number,
      title: skill.title,
      description: skill.description,
      order: skill.order ?? 1,
    })
  }

  async function handleUpdateSkill(e: FormEvent) {
    e.preventDefault()
    if (!editingSkillId) return
    try {
      await adminRequest<SkillItem>('PUT', `/api/admin/skills/${editingSkillId}`, token, editingSkill)
      setEditingSkillId(null)
      notify('ok', 'Skill group updated.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to update skill')
    }
  }

  async function handleAddExperience(e: FormEvent) {
    e.preventDefault()
    try {
      await adminRequest<ExperienceItem>('POST', '/api/admin/experience', token, newExp)
      setNewExp({ period: '', role: '', company: '', description: '', order: 1 })
      notify('ok', 'Experience added.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to add experience')
    }
  }

  async function handleAddEducation(e: FormEvent) {
    e.preventDefault()
    try {
      await adminRequest<EducationItem>('POST', '/api/admin/education', token, newEdu)
      setNewEdu({ period: '', degree: '', institution: '', score: '', order: 1 })
      notify('ok', 'Education added.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to add education')
    }
  }

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault()
    if (!profileDraft) return
    try {
      await adminRequest('PUT', '/api/admin/profile', token, profileDraft)
      notify('ok', 'Profile updated in MongoDB.')
      await loadDashboard(token)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to update profile')
    }
  }

  async function handleMessageStatus(id: string, status: 'new' | 'read' | 'replied') {
    try {
      await adminRequest('PATCH', `/api/admin/messages/${id}`, token, { status })
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status } : m)))
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to update message status')
    }
  }

  if (checkingAuth) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper p-6 text-ink">
        <p className="font-mono text-sm uppercase">Verifying session...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper p-4 text-ink">
        <div className="w-full max-w-md rounded-[22px] border border-line bg-cream p-7 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-medium tracking-[.06em] text-[var(--accent-on-light)] uppercase">
              Portfolio CMS
            </span>
            <Link to="/" className="text-sm font-semibold underline underline-offset-4">
              ← Back to site
            </Link>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted">
            Manage projects, skills, experience, and contact messages stored in MongoDB.
          </p>

          <form onSubmit={handleLogin} className="mt-6 grid gap-4">
            {authError && (
              <div className="rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#991B1B]">
                {authError}
              </div>
            )}
            <label className="grid gap-1.5 text-sm font-semibold">
              Email
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Password
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Default in server/.env"
                className={inputCls}
              />
            </label>
            <button type="submit" className={btnDark}>
              Sign in
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="font-mono text-xs font-medium tracking-[.06em] text-[var(--accent-on-light)] uppercase">
              MERN Portfolio Admin · {portfolio?.source === 'mongodb' ? 'MongoDB Live' : 'Fallback Mode'}
            </p>
            <h1 className="text-xl font-bold tracking-tight">Welcome, {user.name}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className={btnGhost}>
              View portfolio
            </Link>
            <button type="button" onClick={handleLogout} className={btnDark}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <nav className="mb-6 flex flex-wrap gap-2" aria-label="Admin sections">
          {(
            [
              ['messages', `Inbox (${messages.length})`],
              ['projects', `Projects (${portfolio?.projects.length || 0})`],
              ['skills', `Skills (${portfolio?.skills.length || 0})`],
              ['career', 'Experience & Education'],
              ['profile', 'Profile'],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === id ? 'bg-[var(--ink)] text-[var(--cream)]' : 'border border-line bg-[var(--cream)] text-[var(--ink)] hover:bg-[var(--card-tint)]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {banner && (
          <div
            className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
              banner.type === 'ok'
                ? 'border-line bg-cream text-ink'
                : 'border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]'
            }`}
          >
            <span>{banner.text}</span>
            <button type="button" onClick={() => setBanner(null)} className="cursor-pointer font-bold">
              ×
            </button>
          </div>
        )}

        {tab === 'messages' && (
          <section className="grid gap-4">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-line bg-cream p-8 text-center text-muted">
                No contact inquiries yet. Messages sent via the “Write to me” modal appear here.
              </div>
            ) : (
              messages.map((msg) => (
                <article key={msg._id} className="rounded-2xl border border-line bg-cream p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full bg-[var(--card-tint)] px-2.5 py-0.5 font-mono text-xs uppercase text-[var(--accent-on-light)]">
                        {msg.status}
                      </span>
                      <h2 className="mt-2 text-lg font-bold">{msg.subject}</h2>
                      <p className="text-sm text-muted">
                        From <strong className="text-ink">{msg.name}</strong> ({msg.email}) ·{' '}
                        {new Date(msg.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <select
                        value={msg.status}
                        onChange={(e) =>
                          handleMessageStatus(msg._id, e.target.value as 'new' | 'read' | 'replied')
                        }
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold"
                      >
                        <option value="new">new</option>
                        <option value="read">read</option>
                        <option value="replied">replied</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDelete('messages', msg._id)}
                        className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap leading-relaxed text-ink">{msg.message}</p>
                </article>
              ))
            )}
          </section>
        )}

        {tab === 'projects' && portfolio && (
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <section className="grid gap-4 self-start">
              {portfolio.projects.map((p) => (
                <article key={p._id || p.name} className="rounded-2xl border border-line bg-cream p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-[var(--accent-on-light)] uppercase">{p.type}</p>
                      <h2 className="text-xl font-bold">{p.name}</h2>
                    </div>
                    {p._id && (
                      <button
                        type="button"
                        onClick={() => handleDelete('projects', p._id)}
                        className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  <p className="mt-2 text-xs text-muted">Tags: {p.tags.join(', ')}</p>
                </article>
              ))}
            </section>

            <form onSubmit={handleAddProject} className="grid gap-3 self-start rounded-2xl border border-line bg-cream p-5">
              <h2 className="text-lg font-bold">Add project</h2>
              <input
                required
                placeholder="Project name"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className={inputCls}
              />
              <input
                required
                placeholder="Category (e.g. FULL STACK / CLOUD)"
                value={newProject.type}
                onChange={(e) => setNewProject({ ...newProject, type: e.target.value })}
                className={inputCls}
              />
              <textarea
                required
                rows={3}
                placeholder="Description"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="w-full rounded-xl border border-line bg-white p-3 text-sm"
              />
              <input
                placeholder="Tags (comma-separated)"
                value={newProject.tags}
                onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                className={inputCls}
              />
              <input
                required
                placeholder="Live URL (https://...)"
                value={newProject.url}
                onChange={(e) => setNewProject({ ...newProject, url: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Source code URL (optional)"
                value={newProject.source}
                onChange={(e) => setNewProject({ ...newProject, source: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Image path (e.g. /portfolio/cloudvault.webp)"
                value={newProject.image}
                onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                className={inputCls}
              />
              <button type="submit" className={btnDark}>
                Add project
              </button>
            </form>
          </div>
        )}

        {tab === 'skills' && portfolio && (
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <section className="grid gap-3 self-start">
              {portfolio.skills.map((s) => (
                <article key={s._id || s.title} className="rounded-2xl border border-line bg-cream p-5">
                  {editingSkillId && editingSkillId === s._id ? (
                    <form onSubmit={handleUpdateSkill} className="grid gap-3">
                      <div className="grid gap-3 sm:grid-cols-[100px_1fr_100px]">
                        <label className="grid gap-1 text-xs font-semibold text-muted">
                          Number
                          <input
                            required
                            value={editingSkill.number}
                            onChange={(e) => setEditingSkill({ ...editingSkill, number: e.target.value })}
                            className={inputCls}
                          />
                        </label>
                        <label className="grid gap-1 text-xs font-semibold text-muted">
                          Title
                          <input
                            required
                            value={editingSkill.title}
                            onChange={(e) => setEditingSkill({ ...editingSkill, title: e.target.value })}
                            className={inputCls}
                          />
                        </label>
                        <label className="grid gap-1 text-xs font-semibold text-muted">
                          Order
                          <input
                            type="number"
                            value={editingSkill.order}
                            onChange={(e) =>
                              setEditingSkill({ ...editingSkill, order: Number(e.target.value) || 0 })
                            }
                            className={inputCls}
                          />
                        </label>
                      </div>
                      <label className="grid gap-1 text-xs font-semibold text-muted">
                        Skills list
                        <textarea
                          required
                          rows={2}
                          value={editingSkill.description}
                          onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })}
                          className="w-full rounded-xl border border-line bg-white p-3 text-sm font-normal text-ink"
                        />
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button type="submit" className={btnDark}>
                          Save changes
                        </button>
                        <button type="button" onClick={() => setEditingSkillId(null)} className={btnGhost}>
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-[var(--accent-on-light)]">{s.number}</p>
                        <h2 className="text-lg font-bold">{s.title}</h2>
                        <p className="mt-1 text-sm text-muted">{s.description}</p>
                      </div>
                      {s._id && (
                        <div className="flex shrink-0 flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => startEditSkill(s)}
                            className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--card-tint)]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete('skills', s._id)}
                            className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </section>

            <form onSubmit={handleAddSkill} className="grid gap-3 self-start rounded-2xl border border-line bg-cream p-5">
              <h2 className="text-lg font-bold">Add skill group</h2>
              <input
                required
                placeholder="Number (e.g. 05)"
                value={newSkill.number}
                onChange={(e) => setNewSkill({ ...newSkill, number: e.target.value })}
                className={inputCls}
              />
              <input
                required
                placeholder="Title (e.g. DevOps)"
                value={newSkill.title}
                onChange={(e) => setNewSkill({ ...newSkill, title: e.target.value })}
                className={inputCls}
              />
              <textarea
                required
                rows={3}
                placeholder="Skills list"
                value={newSkill.description}
                onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
                className="w-full rounded-xl border border-line bg-white p-3 text-sm"
              />
              <button type="submit" className={btnDark}>
                Add skill group
              </button>
            </form>
          </div>
        )}

        {tab === 'career' && portfolio && (
          <div className="grid gap-8 lg:grid-cols-2">
            <section className="grid gap-4 self-start">
              <h2 className="text-xl font-bold">Experience</h2>
              {portfolio.experience.map((exp) => (
                <article key={exp._id || exp.role} className="rounded-2xl border border-line bg-cream p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-muted">{exp.period}</p>
                      <h3 className="font-bold">{exp.role}</h3>
                      <p className="text-sm font-medium">{exp.company}</p>
                    </div>
                    {exp._id && (
                      <button
                        type="button"
                        onClick={() => handleDelete('experience', exp._id)}
                        className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted">{exp.description}</p>
                </article>
              ))}
              <form onSubmit={handleAddExperience} className="grid gap-3 rounded-2xl border border-line bg-cream p-4">
                <h3 className="font-bold">Add experience</h3>
                <input required placeholder="Period" value={newExp.period} onChange={(e) => setNewExp({ ...newExp, period: e.target.value })} className={inputCls} />
                <input required placeholder="Role" value={newExp.role} onChange={(e) => setNewExp({ ...newExp, role: e.target.value })} className={inputCls} />
                <input required placeholder="Company · Location" value={newExp.company} onChange={(e) => setNewExp({ ...newExp, company: e.target.value })} className={inputCls} />
                <textarea required rows={2} placeholder="Description" value={newExp.description} onChange={(e) => setNewExp({ ...newExp, description: e.target.value })} className="w-full rounded-xl border border-line bg-white p-3 text-sm" />
                <button type="submit" className={btnDark}>Add experience</button>
              </form>
            </section>

            <section className="grid gap-4 self-start">
              <h2 className="text-xl font-bold">Education</h2>
              {portfolio.education.map((edu) => (
                <article key={edu._id || edu.degree} className="rounded-2xl border border-line bg-cream p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-muted">{edu.period}</p>
                      <h3 className="font-bold">{edu.degree}</h3>
                      <p className="text-sm text-muted">{edu.institution} · {edu.score}</p>
                    </div>
                    {edu._id && (
                      <button
                        type="button"
                        onClick={() => handleDelete('education', edu._id)}
                        className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              ))}
              <form onSubmit={handleAddEducation} className="grid gap-3 rounded-2xl border border-line bg-cream p-4">
                <h3 className="font-bold">Add education</h3>
                <input required placeholder="Period" value={newEdu.period} onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })} className={inputCls} />
                <input required placeholder="Degree" value={newEdu.degree} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} className={inputCls} />
                <input required placeholder="Institution" value={newEdu.institution} onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} className={inputCls} />
                <input required placeholder="Score / CGPA" value={newEdu.score} onChange={(e) => setNewEdu({ ...newEdu, score: e.target.value })} className={inputCls} />
                <button type="submit" className={btnDark}>Add education</button>
              </form>
            </section>
          </div>
        )}

        {tab === 'profile' && profileDraft && (
          <form onSubmit={handleSaveProfile} className="grid max-w-3xl gap-4 rounded-2xl border border-line bg-cream p-6">
            <h2 className="text-xl font-bold">Profile details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-semibold">
                Full Name
                <input
                  value={profileDraft.fullName}
                  onChange={(e) => setProfileDraft({ ...profileDraft, fullName: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                Role
                <input
                  value={profileDraft.role}
                  onChange={(e) => setProfileDraft({ ...profileDraft, role: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                Availability Status
                <input
                  value={profileDraft.availabilityStatus}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, availabilityStatus: e.target.value })
                  }
                  className={inputCls}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                Contact Email
                <input
                  value={profileDraft.email}
                  onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                GitHub URL
                <input
                  value={profileDraft.github}
                  onChange={(e) => setProfileDraft({ ...profileDraft, github: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                LinkedIn URL
                <input
                  value={profileDraft.linkedin}
                  onChange={(e) => setProfileDraft({ ...profileDraft, linkedin: e.target.value })}
                  className={inputCls}
                />
              </label>
            </div>
            <label className="grid gap-1 text-sm font-semibold">
              About Bio
              <textarea
                rows={4}
                value={profileDraft.aboutBio}
                onChange={(e) => setProfileDraft({ ...profileDraft, aboutBio: e.target.value })}
                className="w-full rounded-xl border border-line bg-white p-3 text-sm font-normal"
              />
            </label>
            <div>
              <button type="submit" className={btnDark}>
                Save profile
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  )
}
