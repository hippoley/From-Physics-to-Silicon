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
 it('measures RC charging and timestep convergence', () => {
  const input=JSON.parse(readFileSync(process.env.FIXTURE_PATH!, 'utf8'))
  input.name='RC charging from zero initial state'
  input.components.find((c:any)=>c.id==='R1').params.resistance=1000
  const cap=input.components.find((c:any)=>c.id==='D1')
  cap.id='C1';cap.type='capacitor';cap.params={capacitance:1e-5}
  const checked=validateLayout(input)
  expect(checked.ok,JSON.stringify(checked.errors)).toBe(true)
  if(!checked.layout)throw new Error('Missing RC layout')
  const tau=(1000+.01)*1e-5, runs=[]
  for(const dt of [.001,.0005,.0001]){
   const sim=new SimEngine(checked.layout), points=[]
   let peakError=0,previous=0
   for(let n=1;n<=Math.round(.05/dt);n++){
    sim.step(dt)
    if(n%Math.round(.005/dt)!==0)continue
    const time=sim.telemetry().time
    const actual=sim.netVoltage('a15')-sim.netVoltage('b20')
    const continuous=5*(-Math.expm1(-time/tau))
    const backwardEuler=5*(-Math.expm1(-n*Math.log1p(dt/tau)))
    peakError=Math.max(peakError,Math.abs(actual-continuous))
    points.push({timeSeconds:time,steps:n,actualVolts:actual,continuousVolts:continuous,backwardEulerVolts:backwardEuler,continuousResidualVolts:actual-continuous,discreteResidualVolts:actual-backwardEuler})
    expect(Number.isFinite(actual)).toBe(true)
    expect(actual).toBeGreaterThan(previous);expect(actual).toBeLessThan(5.001)
    expect(Math.abs(time-n*dt)).toBeLessThan(1e-10)
    expect(Math.abs(actual-backwardEuler)).toBeLessThan(.002)
    previous=actual
   }
   runs.push({dtSeconds:dt,peakErrorVolts:peakError,points,issues:sim.telemetry().issues})
   writeFileSync(process.env.REPORT_PATH!+'.rc.json',JSON.stringify({upstreamRevision:process.env.UPSTREAM_REVISION,sourceVolts:5,resistanceOhms:1000,sourceResistanceOhms:.01,capacitanceFarads:1e-5,tauSeconds:tau,runs},null,2))
   expect(sim.telemetry().issues.filter(x=>/singular|converge|numerical error/i.test(x.message))).toHaveLength(0)
  }
  expect(runs[1].peakErrorVolts).toBeLessThan(runs[0].peakErrorVolts)
  expect(runs[2].peakErrorVolts).toBeLessThan(runs[1].peakErrorVolts)
  console.log('RC_CONVERGENCE '+JSON.stringify(runs))
 })
 it('separates physical resistance loss from backward Euler damping in series RLC', () => {
  const input=JSON.parse(readFileSync(process.env.FIXTURE_PATH!, 'utf8'))
  input.name='Series RLC step response'
  const R=10, Rs=.01, L=.1, C=1e-5, Vs=5
  input.components.find((c:any)=>c.id==='R1').params.resistance=R
  const cap=input.components.find((c:any)=>c.id==='D1')
  cap.id='C1';cap.type='capacitor';cap.params={capacitance:C}
  cap.holes=['b20','b25']
  input.components.push({id:'L1',type:'inductor',params:{inductance:L},holes:['a15','a20']})
  input.wires.find((w:any)=>w.id==='w2').to='c25'
  const checked=validateLayout(input)
  expect(checked.ok,JSON.stringify(checked.errors)).toBe(true)
  if(!checked.layout)throw new Error('Missing RLC layout')
  const runs=[]
  for(const dt of [.0002,.0001,.00002]){
   const sim=new SimEngine(checked.layout),points=[]
   let prevV=0,prevI=0,refV=0,refI=0,ohmic=0,numeric=0,maxResidual=0
   const initialEnergy=.5*C*Vs*Vs
   for(let n=1;n<=Math.round(.02/dt);n++){
    sim.step(dt)
    const t=sim.telemetry(),v=sim.netVoltage('b20')-sim.netVoltage('b25'),i=t.components.L1?.current ?? NaN
    expect([v,i,t.time].every(Number.isFinite)).toBe(true)
    const nextI=(refI+dt/L*(Vs-refV))/(1+dt/L*(R+Rs)+dt*dt/(L*C))
    refV+=dt/C*nextI;refI=nextI
    expect(Math.abs(v-refV)).toBeLessThan(.002)
    expect(Math.abs(i-refI)).toBeLessThan(.00002)
    ohmic+=dt*(R+Rs)*i*i
    numeric+=.5*C*(v-prevV)**2+.5*L*(i-prevI)**2
    const energy=.5*C*(v-Vs)**2+.5*L*i*i
    const residual=initialEnergy-energy-ohmic-numeric
    maxResidual=Math.max(maxResidual,Math.abs(residual))
    prevV=v;prevI=i
    if(n%Math.round(.002/dt)===0)points.push({timeSeconds:t.time,capacitorVolts:v,inductorAmps:i,referenceVolts:refV,referenceAmps:refI,relativeEnergyJoules:energy,ohmicLossJoules:ohmic,numericalLossJoules:numeric,balanceResidualJoules:residual})
   }
   runs.push({dtSeconds:dt,initialEnergyJoules:initialEnergy,ohmicLossJoules:ohmic,numericalLossJoules:numeric,maxBalanceResidualJoules:maxResidual,points,issues:sim.telemetry().issues})
   writeFileSync(process.env.REPORT_PATH!+'.rlc.json',JSON.stringify({upstreamRevision:process.env.UPSTREAM_REVISION,sourceVolts:Vs,resistanceOhms:R,sourceResistanceOhms:Rs,inductanceHenries:L,capacitanceFarads:C,runs},null,2))
   expect(maxResidual).toBeLessThan(1e-7)
   expect(sim.telemetry().issues.filter(x=>/singular|converge|numerical error/i.test(x.message))).toHaveLength(0)
  }
  expect(runs[1].numericalLossJoules).toBeLessThan(runs[0].numericalLossJoules)
  expect(runs[2].numericalLossJoules).toBeLessThan(runs[1].numericalLossJoules)
  console.log('RLC_ENERGY '+JSON.stringify(runs))
 })
})
