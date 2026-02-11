import './App.css'

const dockerSteps = [
  {
    title: 'Build the image',
    command: 'docker build -t my-react-app -f Dockerfile.dev .',
  },
  {
    title: 'Run with Docker Compose',
    command: 'docker compose up --build',
  },
  {
    title: 'Open the app in browser',
    command: 'http://localhost:5173',
  },
]

function App() {
  return (
    <main className="page">
      <section className="hero">
        <p className="badge">Docker Learning Template</p>
        <h1>React + Docker Practice Board</h1>
        <p className="subtitle">
          You are on the right path. Use this screen as your run checklist while
          learning how containers work with React.
        </p>
      </section>

      <section className="panel">
        <h2>Quick Run Steps</h2>
        <ol>
          {dockerSteps.map((step) => (
            <li key={step.title}>
              <span>{step.title}</span>
              <code>{step.command}</code>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel">
        <h2>Learning Goals</h2>
        <ul>
          <li>Understand image vs container</li>
          <li>Practice volume mounting for live reload</li>
          <li>Move from dev setup to production Dockerfile</li>
        </ul>
      </section>
    </main>
  )
}

export default App
