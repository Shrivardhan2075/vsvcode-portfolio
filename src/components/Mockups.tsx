import type { MockupKind } from '../data/projects'

// Illustrative interface mockups with FICTIONAL data. They are labelled as mockups wherever shown.

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-line bg-bg overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-line bg-bg2 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  )
}

function Bar({ w, c = 'bg-line' }: { w: string; c?: string }) {
  return <div className={`h-2 rounded ${c}`} style={{ width: w }} />
}

function WebsiteMock() {
  return (
    <Frame url="studio-website.example">
      <div className="p-5 space-y-4">
        <div className="flex justify-between"><Bar w="22%" c="bg-violet/70" /><div className="flex gap-3"><Bar w="28px" /><Bar w="28px" /><Bar w="28px" /></div></div>
        <div className="grid grid-cols-5 gap-4 pt-3">
          <div className="col-span-3 space-y-2.5">
            <Bar w="85%" c="bg-fg/70" /><Bar w="60%" c="bg-fg/70" />
            <div className="pt-2 space-y-1.5"><Bar w="90%" /><Bar w="75%" /></div>
            <div className="pt-2 flex gap-2"><div className="h-6 w-20 rounded bg-violet/80" /><div className="h-6 w-16 rounded border border-line" /></div>
          </div>
          <div className="col-span-2 aspect-[4/3] rounded bg-gradient-to-br from-violet/40 to-cyan/30" />
        </div>
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[0, 1, 2].map((i) => <div key={i} className="aspect-video rounded bg-card border border-line" />)}
        </div>
      </div>
    </Frame>
  )
}

function CrmBusinessMock() {
  const stages = ['Lead', 'Won Deal', 'Project', 'Payments', 'Margin']
  return (
    <Frame url="crm.example / dashboard">
      <div className="grid grid-cols-[56px_1fr]">
        <div className="border-r border-line bg-bg2 p-3 space-y-3">
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`h-5 rounded ${i === 0 ? 'bg-violet/70' : 'bg-line'}`} />)}
        </div>
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[['Leads', '24'], ['Active projects', '7'], ['Margin', '—']].map(([k, v]) => (
              <div key={k} className="rounded border border-line bg-card p-2.5">
                <div className="text-[9px] text-muted">{k}</div>
                <div className="font-mono text-lg">{v}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 overflow-hidden">
            {stages.map((s, i) => (
              <div key={s} className="flex-1 rounded bg-card border border-line px-1.5 py-1.5 text-center text-[8px] sm:text-[10px] text-muted">
                {s}{i < stages.length - 1 && <span className="sr-only"> then</span>}
              </div>
            ))}
          </div>
          <div className="rounded border border-line bg-card p-3 space-y-2">
            <Bar w="100%" /><Bar w="82%" /><Bar w="64%" />
          </div>
        </div>
      </div>
    </Frame>
  )
}

function CrmFitnessMock() {
  return (
    <Frame url="fitness-crm.example / members">
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-4 gap-3">
          {[['Members', '128'], ['Renewals', '9'], ['Sessions', '34'], ['Plans', '6']].map(([k, v]) => (
            <div key={k} className="rounded border border-line bg-card p-2.5">
              <div className="text-[9px] text-muted">{k}</div>
              <div className="font-mono text-base">{v}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-3 rounded border border-line bg-card p-3 space-y-2.5">
            {['Sample Member A', 'Sample Member B', 'Sample Member C'].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-cyan/40" />
                <span className="text-[10px] text-muted flex-1">{n}</span>
                <div className="h-1.5 w-12 rounded bg-line"><div className="h-full w-2/3 rounded bg-violet" /></div>
              </div>
            ))}
          </div>
          <div className="col-span-2 rounded border border-line bg-card p-3 flex items-end gap-1.5">
            {[40, 65, 50, 85, 60, 75].map((h, i) => <div key={i} className="flex-1 rounded-sm bg-violet/70" style={{ height: `${h}%`, minHeight: 8, maxHeight: 70, }} />)}
          </div>
        </div>
      </div>
    </Frame>
  )
}

export function Mockup({ kind }: { kind: MockupKind }) {
  if (kind === 'website') return <WebsiteMock />
  if (kind === 'crm-business') return <CrmBusinessMock />
  if (kind === 'crm-fitness') return <CrmFitnessMock />
  return null
}
