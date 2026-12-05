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
  // Independently reported diode current, not the same voltage-derived quantity.
  expect(Math.abs(current-Math.abs(tele.components.D1?.current ?? NaN))).toBeLessThan(1e-5)
  const sweep=[]
  for (const voltage of [3,5,9]) for (const resistance of [680,1000,2200]) {
   const layout=JSON.parse(JSON.stringify(input))
   layout.components.find((c:any)=>c.id==='PS1').params.voltage=voltage
   layout.components.find((c:any)=>c.id==='R1').params.resistance=resistance
   const valid=validateLayout(layout)
   expect(valid.ok, JSON.stringify(valid.errors)).toBe(true)
   if(!valid.layout) throw new Error('Missing sweep layout')
   const sim=new SimEngine(valid.layout);sim.advance(.05)
   const a=sim.netVoltage('a10'),b=sim.netVoltage('a15'),c=sim.netVoltage('b20')
   const i=(a-b)/resistance, diode=sim.telemetry().components.D1, ideal=(voltage-2)/resistance
   const residual=Math.abs(i-Math.abs(diode?.current ?? NaN))
   sweep.push({voltage,resistance,currentAmps:i,diodeCurrentAmps:diode?.current,ledDropVolts:b-c,terminalVolts:a-c,idealAmps:ideal,relativeDifference:(i-ideal)/ideal,currentResidualAmps:residual,burned:diode?.burned})
   writeFileSync(process.env.REPORT_PATH!+'.sweep.json',JSON.stringify({upstreamRevision:process.env.UPSTREAM_REVISION,timeSeconds:.05,points:sweep},null,2))
   expect([a,b,c,i,residual].every(Number.isFinite)).toBe(true)
   expect(i).toBeGreaterThan(0);expect(i).toBeLessThan(.02)
   expect(b-c).toBeGreaterThan(0);expect(diode?.burned).not.toBe(true)
   expect(residual).toBeLessThan(1e-5)
  }
  for(const resistance of [680,1000,2200]){const rows=sweep.filter(x=>x.resistance===resistance);expect(rows[1].currentAmps).toBeGreaterThan(rows[0].currentAmps);expect(rows[2].currentAmps).toBeGreaterThan(rows[1].currentAmps)}
  console.log('LED_SWEEP '+JSON.stringify(sweep))
 })
 it('replays a resistive divider with finite source impedance', () => {
  const input=JSON.parse(readFileSync(process.env.FIXTURE_PATH!, 'utf8'))
  const points=[]
  for(const [r1,r2] of [[1000,1000],[1000,2200],[2200,1000]]) {
   const layout=JSON.parse(JSON.stringify(input))
   layout.name='Resistive divider'
   const upper=layout.components.find((c:any)=>c.id==='R1')
   upper.params.resistance=r1
   const lower=layout.components.find((c:any)=>c.id==='D1')
   lower.id='R2';lower.type='resistor';lower.params={resistance:r2}
   const checked=validateLayout(layout)
   expect(checked.ok,JSON.stringify(checked.errors)).toBe(true)
   if(!checked.layout)throw new Error('Missing divider layout')
   const sim=new SimEngine(checked.layout);sim.advance(.05)
   const a=sim.netVoltage('a10'),b=sim.netVoltage('a15'),c=sim.netVoltage('b20')
   const predicted=(a-c)*r2/(r1+r2), observed=b-c
   const i1=(a-b)/r1,i2=(b-c)/r2
   points.push({r1,r2,terminalVolts:a-c,outputVolts:observed,predictedVolts:predicted,voltageResidual:observed-predicted,currentResidualAmps:i1-i2})
   writeFileSync(process.env.REPORT_PATH!+'.divider.json',JSON.stringify({upstreamRevision:process.env.UPSTREAM_REVISION,timeSeconds:.05,points},null,2))
   expect([a,b,c,i1,i2].every(Number.isFinite)).toBe(true)
   expect(Math.abs(observed-predicted)).toBeLessThan(1e-4)
   expect(Math.abs(i1-i2)).toBeLessThan(1e-7)
   expect(Math.abs(a-c-5)).toBeLessThan(.01)
  }
  console.log('DIVIDER_SWEEP '+JSON.stringify(points))
 })
})
