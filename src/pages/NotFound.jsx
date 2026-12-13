import { Link } from 'react-router-dom'
import { Card } from '../components/Card'

export default function NotFound() {
  return (
    <Card title="Página não encontrada">
      <p className="text-sm text-tinta-2">O endereço não existe. </p>
      <Link className="text-sm text-serie-1 underline" to="/">
        Voltar ao início
      </Link>
    </Card>
  )
}
