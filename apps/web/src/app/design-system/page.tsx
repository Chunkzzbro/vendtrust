'use client'

import { Fragment } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/ui/status-badge'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card } from '@/components/ui/card'

// ── Layout helpers ─────────────────────────────────────────────────────────

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ marginBottom: 56 }}>
      <h2 style={{
        font: 'var(--type-h3)', color: 'var(--text-primary)',
        letterSpacing: 'var(--tracking-tight)',
        paddingBottom: 12, marginBottom: 20,
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      font: `var(--weight-medium) var(--text-2xs)/1.4 var(--font-sans)`,
      letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase' as const,
      color: 'var(--text-tertiary)', marginBottom: 10,
    }}>
      {children}
    </p>
  )
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel>{label}</FieldLabel>
      {children}
    </div>
  )
}

function Row({ gap = 10, children }: { gap?: number; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap, flexWrap: 'wrap' as const }}>
      {children}
    </div>
  )
}

// ── Icons (inline Lucide-style) ────────────────────────────────────────────

const IconPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
)

const IconTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
  </svg>
)

const IconChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
)

// ── Colour section ─────────────────────────────────────────────────────────

interface SwatchProps { bg: string; label: string; sub?: string }

function Swatch({ bg, label, sub }: SwatchProps) {
  return (
    <div>
      <div style={{
        height: 40, borderRadius: 'var(--radius-md)', background: bg,
        border: '1px solid rgba(0,0,0,0.07)', marginBottom: 6,
      }} />
      <p style={{ font: 'var(--type-label)', color: 'var(--text-primary)', lineHeight: 1.3 }}>{label}</p>
      {sub && <p style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)', marginTop: 1 }}>{sub}</p>}
    </div>
  )
}

function SwatchRow({ swatches }: { swatches: SwatchProps[] }) {
  const cols = swatches.length
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 8 }}>
      {swatches.map((s) => <Swatch key={s.label} {...s} />)}
    </div>
  )
}

// ── Typography table ───────────────────────────────────────────────────────

const TYPE_ROWS = [
  { role: 'Display',      sample: 'Compliance posture',            spec: '34px · 600 · −0.02em', varName: '--type-display',     sampleStyle: { font: 'var(--type-display)', letterSpacing: 'var(--tracking-tighter)' } },
  { role: 'H1',           sample: 'Vendor registry',               spec: '28px · 600 · −0.02em', varName: '--type-h1',          sampleStyle: { font: 'var(--type-h1)', letterSpacing: 'var(--tracking-tighter)' } },
  { role: 'H2',           sample: 'Due diligence tasks',           spec: '22px · 600 · −0.01em', varName: '--type-h2',          sampleStyle: { font: 'var(--type-h2)', letterSpacing: 'var(--tracking-tight)' } },
  { role: 'H3',           sample: 'Evidence vault',                spec: '18px · 600 · −0.01em', varName: '--type-h3',          sampleStyle: { font: 'var(--type-h3)', letterSpacing: 'var(--tracking-tight)' } },
  { role: 'Body',         sample: 'KYC and GSTIN verification are completed on vendor registration and re-checked annually.', spec: '14px · 400', varName: '--type-body',         sampleStyle: { font: 'var(--type-body)' } },
  { role: 'Body strong',  sample: 'PAN verification required before activation',  spec: '14px · 600', varName: '--type-body-strong', sampleStyle: { font: 'var(--type-body-strong)' } },
  { role: 'Label',        sample: 'Materiality tier',              spec: '13px · 500', varName: '--type-label',       sampleStyle: { font: 'var(--type-label)' } },
  { role: 'Caption',      sample: 'Last verified 12 Jun 2026',     spec: '12px · 400', varName: '--type-caption',     sampleStyle: { font: 'var(--type-caption)', color: 'var(--text-secondary)' } },
  { role: 'Mono',         sample: 'AABCT1234D',                    spec: '13px · 500 · JetBrains Mono', varName: '--type-mono', sampleStyle: { font: 'var(--type-mono)' } },
]

const TH: React.CSSProperties = {
  padding: '8px 16px', textAlign: 'left',
  font: 'var(--weight-medium) var(--text-2xs)/1.4 var(--font-sans)',
  letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase',
  color: 'var(--text-tertiary)', whiteSpace: 'nowrap',
}

const TD: React.CSSProperties = { padding: '11px 16px', verticalAlign: 'middle' }

// ── Demo table data ────────────────────────────────────────────────────────

type VendorStatus = 'compliant' | 'review' | 'due' | 'breach' | 'inactive'
type BadgeTone = 'danger' | 'warning' | 'info' | 'neutral'

interface Vendor {
  id: string; name: string; type: string
  status: VendorStatus; tier: string; co: string; updated: string
}

const VENDORS: Vendor[] = [
  { id: 'VND-0001', name: 'FinEdge Technologies Pvt Ltd',   type: 'IT Outsourcing',       status: 'compliant', tier: 'material_critical', co: 'Priya Nair',    updated: '18 Jun 2026' },
  { id: 'VND-0002', name: 'KredFlow Solutions LLP',          type: 'SaaS',                 status: 'review',    tier: 'material_high',     co: 'Rohit Sharma',  updated: '14 Jun 2026' },
  { id: 'VND-0003', name: 'DataVault Analytics',             type: 'BPO',                  status: 'due',       tier: 'material_medium',   co: 'Anjali Mehta',  updated: '02 Jun 2026' },
  { id: 'VND-0004', name: 'SecureNet Infrastructure',        type: 'IT Outsourcing',       status: 'breach',    tier: 'material_critical', co: 'Vikram Iyer',   updated: '29 May 2026' },
  { id: 'VND-0005', name: 'Pragati Legal & Advisory',        type: 'Professional Services', status: 'inactive',  tier: 'non_material',      co: 'Sunita Rao',    updated: '11 Apr 2026' },
]

const TIER_MAP: Record<string, { label: string; tone: BadgeTone }> = {
  material_critical: { label: 'Material — critical', tone: 'danger'  },
  material_high:     { label: 'Material — high',     tone: 'warning' },
  material_medium:   { label: 'Material — medium',   tone: 'info'    },
  non_material:      { label: 'Non-material',         tone: 'neutral' },
}

const STATUS_LABEL: Record<VendorStatus, string> = {
  compliant: 'Compliant',
  review:    'In review',
  due:       'Due soon',
  breach:    'Breach',
  inactive:  'Inactive',
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  return (
    <div style={{
      background: 'var(--surface-page)', minHeight: '100vh',
      padding: '48px var(--container-gutter) 80px',
      fontFamily: 'var(--font-sans)',
    }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto' }}>

        {/* ── Page header ── */}
        <header style={{ marginBottom: 56 }}>
          <p style={{
            font: `var(--weight-medium) var(--text-2xs)/1.4 var(--font-sans)`,
            letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase',
            color: 'var(--text-tertiary)', marginBottom: 8,
          }}>
            Developer reference · no auth required
          </p>
          <h1 style={{
            font: 'var(--type-h1)', color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-tighter)', marginBottom: 8,
          }}>
            Design system
          </h1>
          <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)', maxWidth: 560 }}>
            VendTrust component library — tokens, primitives, and usage patterns.
            Source: <span style={{ font: 'var(--type-mono)', color: 'var(--text-tertiary)' }}>claude.ai/design/p/b4cf43b1</span>
          </p>
        </header>

        {/* ═══════════════════════════════════════════════════
            1. COLOUR TOKENS
        ═══════════════════════════════════════════════════ */}
        <Section id="colours" title="Colour tokens">

          <Group label="Neutral scale — the workhorse">
            <SwatchRow swatches={[
              { bg: '#FFFFFF', label: 'neutral-0',   sub: '#FFFFFF' },
              { bg: '#FAFAF8', label: 'neutral-25',  sub: '#FAFAF8 · --surface-page' },
              { bg: '#ECECE8', label: 'neutral-100', sub: '#ECECE8 · --surface-active' },
              { bg: '#CFCFC8', label: 'neutral-300', sub: '#CFCFC8 · --border-default' },
              { bg: '#82827A', label: 'neutral-500', sub: '#82827A · --text-tertiary' },
              { bg: '#44443F', label: 'neutral-700', sub: '#44443F' },
              { bg: '#18181B', label: 'neutral-900', sub: '#18181B · --surface-sidebar' },
            ]} />
          </Group>

          <Group label="Brand — indigo-purple (the only decorative-adjacent hue)">
            <SwatchRow swatches={[
              { bg: '#F0EFFF', label: 'indigo-50',  sub: '#F0EFFF · --brand-subtle' },
              { bg: '#E4E2FF', label: 'indigo-100', sub: '#E4E2FF' },
              { bg: '#A7A1FF', label: 'indigo-300', sub: '#A7A1FF' },
              { bg: '#635BFF', label: 'indigo-500', sub: '#635BFF · --brand · --border-focus' },
              { bg: '#4F46E5', label: 'indigo-600', sub: '#4F46E5 · --brand-strong' },
              { bg: '#3F37C9', label: 'indigo-700', sub: '#3F37C9' },
              { bg: '#28237D', label: 'indigo-900', sub: '#28237D' },
            ]} />
          </Group>

          <Group label="Status — colour appears only to signal state">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {[
                { name: 'Success', bg: '#E9F6EE', dot: '#1E875A', fg: '#115338', bgVar: '--success-50', dotVar: '--success-500', fgVar: '--success-700' },
                { name: 'Warning', bg: '#FBF1E3', dot: '#B7791F', fg: '#6F4A0B', bgVar: '--warning-50', dotVar: '--warning-500', fgVar: '--warning-700' },
                { name: 'Danger',  bg: '#FBEBEB', dot: '#C0362C', fg: '#7C1E18', bgVar: '--danger-50',  dotVar: '--danger-500',  fgVar: '--danger-700'  },
                { name: 'Info',    bg: '#EAF1FA', dot: '#2D6CB5', fg: '#183F6F', bgVar: '--info-50',    dotVar: '--info-500',    fgVar: '--info-700'    },
              ].map(({ name, bg, dot, fg, bgVar, dotVar, fgVar }) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <p style={{ font: 'var(--type-label)', color: 'var(--text-secondary)', marginBottom: 4 }}>{name}</p>
                  <Swatch bg={bg}  label="bg (50)"  sub={bgVar} />
                  <Swatch bg={dot} label="dot (500)" sub={dotVar} />
                  <Swatch bg={fg}  label="fg (700)"  sub={fgVar} />
                </div>
              ))}
            </div>
          </Group>

          <Group label="Semantic aliases — reference these in product code">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { bg: 'var(--surface-page)',    label: '--surface-page' },
                { bg: 'var(--surface-card)',    label: '--surface-card' },
                { bg: 'var(--surface-sunken)',  label: '--surface-sunken' },
                { bg: 'var(--surface-sidebar)', label: '--surface-sidebar' },
                { bg: 'var(--brand)',           label: '--brand' },
                { bg: 'var(--brand-subtle)',    label: '--brand-subtle' },
              ].map(s => <Swatch key={s.label} {...s} />)}
            </div>
          </Group>

        </Section>

        {/* ═══════════════════════════════════════════════════
            2. TYPOGRAPHY SCALE
        ═══════════════════════════════════════════════════ */}
        <Section id="typography" title="Typography scale">
          <Card padding={0}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  {['Role', 'Sample', 'Spec', 'Token'].map(h => (
                    <th key={h} style={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TYPE_ROWS.map((row, i) => (
                  <tr key={row.role} style={{ borderBottom: i < TYPE_ROWS.length - 1 ? '1px solid var(--border-subtle)' : undefined }}>
                    <td style={{ ...TD, font: 'var(--type-label)', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                      {row.role}
                    </td>
                    <td style={{ ...TD, color: 'var(--text-primary)', ...row.sampleStyle }}>
                      {row.sample}
                    </td>
                    <td style={{ ...TD, font: 'var(--type-caption)', color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>
                      {row.spec}
                    </td>
                    <td style={{ ...TD, font: 'var(--type-mono)', color: 'var(--text-tertiary)', fontSize: 11 }}>
                      {row.varName}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </Section>

        {/* ═══════════════════════════════════════════════════
            3. BUTTON VARIANTS
        ═══════════════════════════════════════════════════ */}
        <Section id="buttons" title="Button variants">

          <Group label="Variants × sizes">
            <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr 1fr 1fr 1fr', gap: 10, alignItems: 'center' }}>
              <span />
              {(['primary', 'secondary', 'ghost', 'danger'] as const).map(v => (
                <span key={v} style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>
                  {v}
                </span>
              ))}
              {(['sm', 'md', 'lg'] as const).flatMap(sz => [
                <span key={`lbl-${sz}`} style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)' }}>
                  Size {sz}
                </span>,
                <Button key={`primary-${sz}`}    variant="primary"    size={sz}>Submit filing</Button>,
                <Button key={`secondary-${sz}`}  variant="secondary"  size={sz}>Export</Button>,
                <Button key={`ghost-${sz}`}      variant="ghost"      size={sz}>Cancel</Button>,
                <Button key={`danger-${sz}`}     variant="danger"     size={sz}>Delete</Button>,
              ])}
            </div>
          </Group>

          <Group label="Disabled state">
            <Row>
              <Button variant="primary"   disabled>Submit filing</Button>
              <Button variant="secondary" disabled>Export</Button>
              <Button variant="ghost"     disabled>Cancel</Button>
              <Button variant="danger"    disabled>Delete vendor</Button>
            </Row>
          </Group>

          <Group label="With icons">
            <Row>
              <Button variant="primary"   iconLeft={<IconPlus />}>Add vendor</Button>
              <Button variant="secondary" iconRight={<IconDownload />}>Export CSV</Button>
              <Button variant="ghost"     iconLeft={<IconTrash />}>Clear filters</Button>
              <Button variant="secondary" iconRight={<IconChevronRight />} size="sm">View details</Button>
            </Row>
          </Group>

        </Section>

        {/* ═══════════════════════════════════════════════════
            4. BADGE VARIANTS
        ═══════════════════════════════════════════════════ */}
        <Section id="badges" title="Badge variants">

          <Group label="Badge — all tones, size md">
            <Row>
              {(['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const).map(tone => (
                <Badge key={tone} tone={tone}>{tone}</Badge>
              ))}
            </Row>
          </Group>

          <Group label="Badge — size sm">
            <Row>
              {(['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const).map(tone => (
                <Badge key={tone} tone={tone} size="sm">{tone}</Badge>
              ))}
            </Row>
          </Group>

          <Group label="StatusBadge — compliance lifecycle">
            <Row>
              <StatusBadge status="compliant">Compliant</StatusBadge>
              <StatusBadge status="review">In review</StatusBadge>
              <StatusBadge status="due">Due soon</StatusBadge>
              <StatusBadge status="breach">Breach</StatusBadge>
              <StatusBadge status="inactive">Inactive</StatusBadge>
            </Row>
          </Group>

          <Group label="Domain examples — materiality tier labels">
            <Row>
              <Badge tone="danger">Material — critical</Badge>
              <Badge tone="warning">Material — high</Badge>
              <Badge tone="info">Material — medium</Badge>
              <Badge tone="neutral">Non-material</Badge>
              <Badge tone="neutral">Unassessed</Badge>
            </Row>
          </Group>

        </Section>

        {/* ═══════════════════════════════════════════════════
            5. FORM INPUT STATES
        ═══════════════════════════════════════════════════ */}
        <Section id="forms" title="Form input states">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              <div>
                <FieldLabel>Default</FieldLabel>
                <Input placeholder="Search vendors…" />
              </div>

              <div>
                <FieldLabel>Invalid</FieldLabel>
                <Input invalid defaultValue="AABCT123" placeholder="PAN" />
                <p style={{ font: 'var(--type-caption)', color: 'var(--danger-600)', marginTop: 5 }}>
                  PAN must be 10 characters: 5 letters, 4 digits, 1 letter.
                </p>
              </div>

              <div>
                <FieldLabel>Disabled</FieldLabel>
                <Input disabled placeholder="Read-only field" />
              </div>

            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              <div>
                <FieldLabel>Mono — regulatory identifier</FieldLabel>
                <Input mono defaultValue="AABCT1234D" placeholder="PAN" />
                <p style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)', marginTop: 5 }}>
                  JetBrains Mono with tabular figures. Use for PAN, CIN, GSTIN.
                </p>
              </div>

              <div>
                <FieldLabel>With prefix</FieldLabel>
                <Input prefix="CIN" placeholder="U74999MH2020PTC123456" />
              </div>

              <div>
                <FieldLabel>Select — default / invalid / disabled</FieldLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Select defaultValue="">
                    <option value="" disabled>Vendor type…</option>
                    <option value="it">IT Outsourcing</option>
                    <option value="bpo">BPO</option>
                    <option value="saas">SaaS</option>
                    <option value="fs">Financial Services</option>
                  </Select>
                  <Select invalid defaultValue="">
                    <option value="">Select materiality tier</option>
                  </Select>
                  <Select disabled defaultValue="it">
                    <option value="it">IT Outsourcing</option>
                  </Select>
                </div>
              </div>

            </div>

          </div>
        </Section>

        {/* ═══════════════════════════════════════════════════
            6. DEMO DATA TABLE
        ═══════════════════════════════════════════════════ */}
        <Section id="table" title="Demo data table">
          <Card
            padding={0}
            title="Vendor registry"
            action={
              <Row gap={8}>
                <Button variant="ghost" size="sm">Filters</Button>
                <Button variant="primary" size="sm" iconLeft={<IconPlus />}>Add vendor</Button>
              </Row>
            }
          >
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  {['Vendor', 'Type', 'Status', 'Materiality', 'Assigned CO', 'Last updated'].map(h => (
                    <th key={h} style={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VENDORS.map((v, i) => (
                  <tr
                    key={v.id}
                    style={{ borderBottom: i < VENDORS.length - 1 ? '1px solid var(--border-subtle)' : undefined }}
                  >
                    <td style={TD}>
                      <p style={{ font: 'var(--type-body-strong)', color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)' }}>
                        {v.name}
                      </p>
                      <p style={{ font: 'var(--weight-medium) var(--text-xs)/1.4 var(--font-mono)', color: 'var(--text-tertiary)', marginTop: 2 }}>
                        {v.id}
                      </p>
                    </td>
                    <td style={{ ...TD, font: 'var(--type-body)', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                      {v.type}
                    </td>
                    <td style={TD}>
                      <StatusBadge status={v.status}>{STATUS_LABEL[v.status]}</StatusBadge>
                    </td>
                    <td style={TD}>
                      <Badge tone={TIER_MAP[v.tier].tone}>{TIER_MAP[v.tier].label}</Badge>
                    </td>
                    <td style={{ ...TD, font: 'var(--type-body)', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                      {v.co}
                    </td>
                    <td style={{ ...TD, font: 'var(--type-caption)', color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>
                      {v.updated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </Section>

        {/* ── Footer ── */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}>
          <p style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)' }}>
            VendTrust Design System · Imported from{' '}
            <span style={{ font: 'var(--type-mono)', fontSize: 11 }}>
              claude.ai/design/p/b4cf43b1-2384-4711-84d3-5cb1531389e1
            </span>
          </p>
        </div>

      </div>
    </div>
  )
}
