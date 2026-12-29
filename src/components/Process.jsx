import { useState } from 'react'

const STEPS = [
  {
    n: '01', t: 'Discover',
    d: 'We listen, ask the right questions and agree what success looks like.',
    chips: ['Problem brief', 'Scope', 'Quote'], when: ['Typical', 'Week 1'],
    panel: 'brief',
  },
  {
    n: '02', t: 'Design',
    d: 'Clear flows and real screens you can react to before we write any code.',
    chips: ['User flows', 'Screens', 'Prototype'], when: ['Typical', 'Weeks 2–3'],
    panel: 'design',
  },
  {
    n: '03', t: 'Build',
    d: 'Clean, tested code, shipped in small steps so you always see progress.',
    chips: ['Web app', 'Mobile', 'API'], when: ['Typical', 'Weeks 4–8'],
    panel: 'build',
  },
  {
    n: '04', t: 'Ship & support',
    d: 'We launch, train your team and keep improving after day one.',
    chips: ['Deploy', 'Training', 'Help desk'], when: ['After launch', 'Always on'],
    panel: 'ship',
  },
]

function Panel({ kind }) {
  if (kind === 'brief') {
    return (
      <>
        <div className="lg-doc">
          <b>Project brief</b>
          <p><span>Problem</span>Fee records live in paper books and get lost.</p>
          <p><span>Users</span>Bursar, teachers, parents.</p>
          <p><span>Success</span>Every fee receipted the same day.</p>
        </div>
        <div className="lg-bars"><div>Questions asked <s style={{ '--w': '100%' }} />12</div><div>Agreed with you <s style={{ '--w': '80%' }} />9</div><div>Still open <s style={{ '--w': '25%' }} />3</div></div>
      </>
    )
  }
  if (kind === 'design') {
    return (
      <>
        <div className="lg-frames"><i className="f1"><u /><u /><u /></i><i className="f2"><u /><u /></i><i className="f3"><u /><u /><u /></i></div>
        <div className="lg-bars"><div>Flows mapped <s style={{ '--w': '100%' }} />done</div><div>Screens <s style={{ '--w': '85%' }} />85%</div><div>Prototype <s style={{ '--w': '45%' }} />45%</div></div>
      </>
    )
  }
  if (kind === 'build') {
    return (
      <>
        <div className="lg-cmt"><i>$</i> git log --oneline<br /><u>a41f9c2</u> Students: add bulk import<br /><u>7be03d8</u> Fees: receipts as PDF<br /><u>c92e1a0</u> Attendance: offline mode</div>
        <div className="lg-bars"><div>Students <s style={{ '--w': '100%' }} />done</div><div>Fees <s style={{ '--w': '72%' }} />72%</div><div>Reports <s style={{ '--w': '35%' }} />35%</div></div>
      </>
    )
  }
  return (
    <>
      <ul className="lg-chk"><li>Deployed to production</li><li>Existing records imported</li><li>Team trained on site</li><li className="w">Help desk is open</li></ul>
      <div className="lg-bars"><div>Uptime <s style={{ '--w': '99%' }} />99.9%</div><div>Open requests <s style={{ '--w': '12%' }} />1</div><div>Updates shipped <s style={{ '--w': '60%' }} />6</div></div>
    </>
  )
}

export default function Process() {
  const [open, setOpen] = useState(2)
  return (
    <section className="blk" id="process">
      <div className="wrapx">
        <div className="sh2">
          <div>
            <span className="ey2">How we work</span>
            <h2 className="hd">Four steps. <span className="hi2">No surprises.</span></h2>
          </div>
          <p className="ld2">You know what happens next at every stage, and you see real work every week.</p>
        </div>
        <ol className="lg">
          {STEPS.map((s, i) => (
            <li key={s.n} className={`lg-r${open === i ? ' on' : ''}`}>
              <button type="button" className="lg-h" aria-expanded={open === i} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)}>
                <span className="lg-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="lg-c">{s.chips.map((c) => <span key={c}>{c}</span>)}</span>
                <span className="lg-t">{s.when[0]}<b>{s.when[1]}</b></span>
                <span className="lg-a" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg></span>
              </button>
              <div className="lg-x"><div className="lg-xi"><Panel kind={s.panel} /></div></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
