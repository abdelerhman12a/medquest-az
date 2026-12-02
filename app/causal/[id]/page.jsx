import { CausalCase } from '../../../components/CausalCase'

export default async function CausalCasePage({ params }) {
  const { id } = await params
  return <CausalCase caseId={id} />
}
