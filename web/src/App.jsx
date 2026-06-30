import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8080/api'

const emptyAluno = { nome: '', email: '', curso: '', disponibilidade: '' }
const emptyMateria = { nome: '', descricao: '' }
const emptyProficiencia = { alunoId: '', materiaId: '', tipo: 'OFERECO', nivel: 3 }
const emptySessao = {
  mentorId: '',
  orientadoId: '',
  materiaId: '',
  inicioPrevisto: '',
  modalidade: 'PRESENCIAL',
  localOuLink: '',
}

function App() {
  const [activeView, setActiveView] = useState('inicio')
  const [alunos, setAlunos] = useState([])
  const [materias, setMaterias] = useState([])
  const [proficiencias, setProficiencias] = useState([])
  const [sessoes, setSessoes] = useState([])
  const [status, setStatus] = useState('Conectando com a API...')
  const [forms, setForms] = useState({
    aluno: emptyAluno,
    materia: emptyMateria,
    proficiencia: emptyProficiencia,
    sessao: emptySessao,
  })

  const orbitNodes = useMemo(() => {
    if (proficiencias.length > 0) {
      return proficiencias.slice(0, 4).map((item) => ({
        label: item.materia?.nome ?? 'Materia',
        type: item.tipo === 'PRECISO' ? 'need' : 'offer',
        level: item.nivel,
      }))
    }

    return [
      { label: 'Matematica', type: 'offer', level: 5 },
      { label: 'Fisica', type: 'need', level: 2 },
      { label: 'Redacao', type: 'offer', level: 4 },
      { label: 'Quimica', type: 'need', level: 3 },
    ]
  }, [proficiencias])

  async function request(path, options) {
    const response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`Erro ${response.status}`)
    }

    if (response.status === 204) {
      return null
    }

    return response.json()
  }

  async function loadData() {
    try {
      const [health, alunosData, materiasData, proficienciasData, sessoesData] = await Promise.all([
        request('/health'),
        request('/alunos'),
        request('/materias'),
        request('/proficiencias'),
        request('/sessoes'),
      ])
      setAlunos(alunosData)
      setMaterias(materiasData)
      setProficiencias(proficienciasData)
      setSessoes(sessoesData)
      setStatus(`API online: ${health.app}`)
    } catch (error) {
      setStatus('API indisponivel. Confira se o backend esta rodando na porta 8080.')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  function updateForm(formName, field, value) {
    setForms((current) => ({
      ...current,
      [formName]: {
        ...current[formName],
        [field]: value,
      },
    }))
  }

  async function createAluno(event) {
    event.preventDefault()
    await request('/alunos', { method: 'POST', body: JSON.stringify(forms.aluno) })
    setForms((current) => ({ ...current, aluno: emptyAluno }))
    await loadData()
  }

  async function createMateria(event) {
    event.preventDefault()
    await request('/materias', { method: 'POST', body: JSON.stringify(forms.materia) })
    setForms((current) => ({ ...current, materia: emptyMateria }))
    await loadData()
  }

  async function createProficiencia(event) {
    event.preventDefault()
    const payload = {
      aluno: { id: Number(forms.proficiencia.alunoId) },
      materia: { id: Number(forms.proficiencia.materiaId) },
      tipo: forms.proficiencia.tipo,
      nivel: Number(forms.proficiencia.nivel),
    }
    await request('/proficiencias', { method: 'POST', body: JSON.stringify(payload) })
    setForms((current) => ({ ...current, proficiencia: emptyProficiencia }))
    await loadData()
  }

  async function createSessao(event) {
    event.preventDefault()
    const payload = {
      mentor: { id: Number(forms.sessao.mentorId) },
      orientado: { id: Number(forms.sessao.orientadoId) },
      materia: { id: Number(forms.sessao.materiaId) },
      inicioPrevisto: forms.sessao.inicioPrevisto,
      modalidade: forms.sessao.modalidade,
      localOuLink: forms.sessao.localOuLink,
      status: 'AGENDADA',
    }
    await request('/sessoes', { method: 'POST', body: JSON.stringify(payload) })
    setForms((current) => ({ ...current, sessao: emptySessao }))
    await loadData()
  }

  async function updateSessaoStatus(id, action) {
    await request(`/sessoes/${id}/${action}`, { method: 'POST' })
    await loadData()
  }

  function renderEmpty(message) {
    return <p className="empty-state">{message}</p>
  }

  return (
    <main className="app-shell">
      <div className="starfield" aria-hidden="true"></div>
      <div className="constellation" aria-hidden="true"></div>
      <nav className="topbar" aria-label="Navegacao principal">
        <button className="brand-button" type="button" onClick={() => setActiveView('inicio')}>
          <span className="brand-mark"></span>
          Orbita
        </button>
        <div className="nav-actions">
          {[
            ['inicio', 'Inicio'],
            ['alunos', 'Alunos'],
            ['materias', 'Materias'],
            ['proficiencias', 'Proficiencias'],
            ['sessoes', 'Sessoes'],
          ].map(([view, label]) => (
            <button
              className={activeView === view ? 'nav-button active' : 'nav-button'}
              key={view}
              type="button"
              onClick={() => setActiveView(view)}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section className="status-bar" aria-live="polite">
        <span><span className="status-dot"></span>{status}</span>
        <button type="button" onClick={loadData}>Atualizar</button>
      </section>

      {activeView === 'inicio' && (
        <>
          <section className="hero-section">
            <div className="hero-copy">
              <p className="eyebrow">Mentoria entre alunos</p>
              <h1>Encontre quem sabe o que voce precisa aprender.</h1>
              <p>
                O Orbita mapeia materias dominadas, necessidades de ajuda e horarios
                disponiveis para sugerir sessoes de mentoria simples de acompanhar.
              </p>
              <div className="hero-badges" aria-label="Resumo do sistema">
                <span>Matching por disponibilidade</span>
                <span>Check-in simples</span>
                <span>Mapa de proficiencia</span>
              </div>
              <div className="actions">
                <button className="primary-action" type="button" onClick={() => setActiveView('proficiencias')}>
                  Montar mapa
                </button>
                <button className="secondary-action" type="button" onClick={() => setActiveView('sessoes')}>
                  Ver sessoes
                </button>
              </div>
            </div>
            <OrbitMap nodes={orbitNodes} />
          </section>

          <section className="dashboard-grid">
            <MetricCard label="Alunos" value={alunos.length} text="alunos cadastrados para mentoria" />
            <MetricCard label="Materias" value={materias.length} text="areas de estudo no mapa" />
            <MetricCard label="Sessoes" value={sessoes.length} text="mentorias registradas" />
          </section>
        </>
      )}

      {activeView === 'alunos' && (
        <CrudScreen
          title="Alunos"
          description="Cadastre os participantes que podem orientar ou receber mentoria."
          form={
            <form className="form-grid" onSubmit={createAluno}>
              <Input label="Nome" value={forms.aluno.nome} onChange={(value) => updateForm('aluno', 'nome', value)} required />
              <Input label="Email" type="email" value={forms.aluno.email} onChange={(value) => updateForm('aluno', 'email', value)} required />
              <Input label="Curso" value={forms.aluno.curso} onChange={(value) => updateForm('aluno', 'curso', value)} />
              <Input label="Disponibilidade" value={forms.aluno.disponibilidade} onChange={(value) => updateForm('aluno', 'disponibilidade', value)} />
              <button className="primary-action form-action" type="submit">Salvar aluno</button>
            </form>
          }
        >
          {alunos.length === 0
            ? renderEmpty('Nenhum aluno cadastrado ainda.')
            : alunos.map((aluno) => (
              <article className="list-row" key={aluno.id}>
                <strong>{aluno.nome}</strong>
                <span>{aluno.email}</span>
                <small>{aluno.curso || 'Curso nao informado'} | {aluno.disponibilidade || 'Sem horario'}</small>
              </article>
            ))}
        </CrudScreen>
      )}

      {activeView === 'materias' && (
        <CrudScreen
          title="Materias"
          description="Registre as materias que entram no mapa de orbita dos alunos."
          form={
            <form className="form-grid" onSubmit={createMateria}>
              <Input label="Nome da materia" value={forms.materia.nome} onChange={(value) => updateForm('materia', 'nome', value)} required />
              <Input label="Descricao" value={forms.materia.descricao} onChange={(value) => updateForm('materia', 'descricao', value)} />
              <button className="primary-action form-action" type="submit">Salvar materia</button>
            </form>
          }
        >
          {materias.length === 0
            ? renderEmpty('Nenhuma materia cadastrada ainda.')
            : materias.map((materia) => (
              <article className="list-row" key={materia.id}>
                <strong>{materia.nome}</strong>
                <span>{materia.descricao || 'Sem descricao'}</span>
              </article>
            ))}
        </CrudScreen>
      )}

      {activeView === 'proficiencias' && (
        <CrudScreen
          title="Proficiencias"
          description="Conecte aluno e materia, marcando se ele oferece ajuda ou precisa de apoio."
          form={
            <form className="form-grid" onSubmit={createProficiencia}>
              <Select label="Aluno" value={forms.proficiencia.alunoId} onChange={(value) => updateForm('proficiencia', 'alunoId', value)} required>
                <option value="">Selecione</option>
                {alunos.map((aluno) => <option key={aluno.id} value={aluno.id}>{aluno.nome}</option>)}
              </Select>
              <Select label="Materia" value={forms.proficiencia.materiaId} onChange={(value) => updateForm('proficiencia', 'materiaId', value)} required>
                <option value="">Selecione</option>
                {materias.map((materia) => <option key={materia.id} value={materia.id}>{materia.nome}</option>)}
              </Select>
              <Select label="Tipo" value={forms.proficiencia.tipo} onChange={(value) => updateForm('proficiencia', 'tipo', value)}>
                <option value="OFERECO">Ofereco ajuda</option>
                <option value="PRECISO">Preciso de ajuda</option>
              </Select>
              <Input label="Nivel 1 a 5" type="number" min="1" max="5" value={forms.proficiencia.nivel} onChange={(value) => updateForm('proficiencia', 'nivel', value)} required />
              <button className="primary-action form-action" type="submit">Salvar proficiencia</button>
            </form>
          }
        >
          <OrbitMap nodes={orbitNodes} compact />
          {proficiencias.length === 0
            ? renderEmpty('Cadastre alunos e materias antes de montar o mapa.')
            : proficiencias.map((item) => (
              <article className="list-row" key={item.id}>
                <strong>{item.aluno?.nome} | {item.materia?.nome}</strong>
                <span>{item.tipo === 'OFERECO' ? 'Oferece ajuda' : 'Precisa de ajuda'} - nivel {item.nivel}</span>
              </article>
            ))}
        </CrudScreen>
      )}

      {activeView === 'sessoes' && (
        <CrudScreen
          title="Sessoes"
          description="Agende mentorias presenciais ou remotas e acompanhe check-in/check-out."
          form={
            <form className="form-grid" onSubmit={createSessao}>
              <Select label="Mentor" value={forms.sessao.mentorId} onChange={(value) => updateForm('sessao', 'mentorId', value)} required>
                <option value="">Selecione</option>
                {alunos.map((aluno) => <option key={aluno.id} value={aluno.id}>{aluno.nome}</option>)}
              </Select>
              <Select label="Orientado" value={forms.sessao.orientadoId} onChange={(value) => updateForm('sessao', 'orientadoId', value)} required>
                <option value="">Selecione</option>
                {alunos.map((aluno) => <option key={aluno.id} value={aluno.id}>{aluno.nome}</option>)}
              </Select>
              <Select label="Materia" value={forms.sessao.materiaId} onChange={(value) => updateForm('sessao', 'materiaId', value)} required>
                <option value="">Selecione</option>
                {materias.map((materia) => <option key={materia.id} value={materia.id}>{materia.nome}</option>)}
              </Select>
              <Input label="Inicio previsto" type="datetime-local" value={forms.sessao.inicioPrevisto} onChange={(value) => updateForm('sessao', 'inicioPrevisto', value)} required />
              <Select label="Modalidade" value={forms.sessao.modalidade} onChange={(value) => updateForm('sessao', 'modalidade', value)}>
                <option value="PRESENCIAL">Presencial</option>
                <option value="REMOTA">Remota</option>
              </Select>
              <Input label="Local ou link" value={forms.sessao.localOuLink} onChange={(value) => updateForm('sessao', 'localOuLink', value)} />
              <button className="primary-action form-action" type="submit">Agendar sessao</button>
            </form>
          }
        >
          {sessoes.length === 0
            ? renderEmpty('Nenhuma sessao agendada ainda.')
            : sessoes.map((sessao) => (
              <article className="list-row session-row" key={sessao.id}>
                <div>
                  <strong>{sessao.materia?.nome} | {sessao.status}</strong>
                  <span>{sessao.mentor?.nome} orienta {sessao.orientado?.nome}</span>
                  <small>{sessao.inicioPrevisto} | {sessao.modalidade} | {sessao.localOuLink || 'sem local/link'}</small>
                </div>
                <div className="row-actions">
                  <button type="button" onClick={() => updateSessaoStatus(sessao.id, 'check-in')}>Check-in</button>
                  <button type="button" onClick={() => updateSessaoStatus(sessao.id, 'check-out')}>Check-out</button>
                </div>
              </article>
            ))}
        </CrudScreen>
      )}
    </main>
  )
}

function OrbitMap({ nodes, compact = false }) {
  return (
    <div className={compact ? 'orbit-panel compact' : 'orbit-panel'} aria-label="Mapa de materias do aluno">
      <div className="orbit-line line-a"></div>
      <div className="orbit-line line-b"></div>
      <div className="orbit-ring ring-one"></div>
      <div className="orbit-ring ring-two"></div>
      <div className="orbit-core">
        <span>Aluno</span>
        <strong>Mapa de orbita</strong>
      </div>
      {nodes.map((node, index) => (
        <div className={`orbit-node node-${index + 1} ${node.type}`} key={`${node.label}-${index}`}>
          <span>{node.label}</span>
          <small>Nivel {node.level}</small>
        </div>
      ))}
    </div>
  )
}

function MetricCard({ label, value, text }) {
  return (
    <article className="panel">
      <span className="panel-kicker">{label}</span>
      <h2>{value}</h2>
      <p>{text}</p>
      <div className="metric-track"><span style={{ width: `${Math.min(100, Number(value) * 18 + 16)}%` }}></span></div>
    </article>
  )
}

function CrudScreen({ title, description, form, children }) {
  return (
    <section className="screen-grid">
      <header className="screen-header">
        <p className="eyebrow">Painel Orbita</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <article className="panel form-panel">{form}</article>
      <section className="list-panel">{children}</section>
    </section>
  )
}

function Input({ label, value, onChange, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} {...props} />
    </label>
  )
}

function Select({ label, value, onChange, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} {...props}>
        {children}
      </select>
    </label>
  )
}

export default App
