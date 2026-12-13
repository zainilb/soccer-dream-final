type PageHeaderProps = {
  label: string
  title: string
  subtitle: string
}

function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
    </header>
  )
}

export default PageHeader
