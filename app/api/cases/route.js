import { NextResponse } from 'next/server'
import { CASES, SECTIONS } from '../../../lib/cases'
import { publicCase } from '../../../lib/engine'

export async function GET() {
  return NextResponse.json({
    sections: SECTIONS,
    cases: CASES.map(c => {
      const p = publicCase(c)
      return { ...p, stages: undefined, stageCount: p.stages.length }
    }),
  })
}
