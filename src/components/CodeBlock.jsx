export default function CodeBlock({ code, language = 'jsx' }) {
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-language">{language}</span>
      </div>
      <pre className="code-content">
        <code>{code}</code>
      </pre>
    </div>
  )
}


