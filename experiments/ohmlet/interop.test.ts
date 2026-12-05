import { describe, expect, it } from 'vitest'
import { readFileSync, writeFileSync } from 'node:fs'
import { validateLayout } from '../src/model/validate'
import { SimEngine } from '../src/sim/engine'

describe('external educational fixture', () => {
 it('validates and measures a nonlinear LED circuit', () => {
  const input = JSON.parse(readFileSync(process.env.FIXTURE_PATH!, 'utf8'))
  const checked = validateLayout(input)
  expect(checked.ok, JSON.stringify(checked.errors)).toBe(true)
  if (!checked.layout) throw new Error('No validated layout')
  const engine = new SimEngine(checked.layout)
  engine.advance(.05)
  const tele = engine.telemetry()
  const va = engine.netVoltage('a10'), vb = engine.netVoltage('a15'), vc = engine.netVoltage('b20')
  const current = (va-vb)/330
  const report = {upstreamRevision:process.env.UPSTREAM_REVISION, fixture:input.name, timeSeconds:.05, voltageAcrossResistor:va-vb, voltageAcrossLed:vb-vc, terminalVoltage:va-vc, currentAmps:current, idealTeachingCurrentAmps:3/330, differenceAmps:current-3/330, led:tele.components.D1}
  writeFileSync(process.env.REPORT_PATH!, JSON.stringify(report,null,2))
  expect([va,vb,vc,current].every(Number.isFinite)).toBe(true)
  expect(current).toBeGreaterThan(0)
  expect(current).toBeLessThan(.02)
  expect(vb-vc).toBeGreaterThan(0)
  expect(tele.components.D1?.burned).not.toBe(true)
  expect(tele.components.D1?.ledBrightness ?? 0).toBeGreaterThan(.15)
 })
})
