import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  Bitcoin,
  Calendar,
  Fingerprint,
  ArrowRight,
  RefreshCw,
  Globe2,
  Radio,
  Zap
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Footer from '../components/layout/Footer'
import StampChainSteps from '../components/marketing/StampChainSteps'
import usePageMeta from '../hooks/usePageMeta'
import { getApiUrl } from '../config/constants'
import NumberFlow from '@number-flow/react'
import { numberFlowTiming, staggerContainer, fadeUp } from '../lib/motion'

/** Real Nostr event id only — 64 hex, note1, or nevent1. Never invent. */
function realNostrEventId(raw) {
  if (typeof raw !== 'string') return ''
  const id = raw.trim()
  if (!id) return ''
  if (/^[0-9a-f]{64}$/i.test(id)) return id.toLowerCase()
  if (/^(note|nevent)1[02-9ac-hj-np-z]+$/i.test(id)) return id
  return ''
}

function pickNostrEventId(stamp) {
  if (!stamp || typeof stamp !== 'object') return ''
  const chains = stamp.chains && typeof stamp.chains === 'object' ? stamp.chains : {}
  return (
    realNostrEventId(stamp.nostr_event_id) ||
    realNostrEventId(stamp.nostrEventId) ||
    realNostrEventId(stamp.nostr_id) ||
    realNostrEventId(stamp.nostr) ||
    realNostrEventId(chains.nostr) ||
    realNostrEventId(chains.nostr_event_id)
  )
}

function isSha256Hex(h) {
  return typeof h === 'string' && /^[0-9a-f]{64}$/i.test(h)
}

function InlineRetry({ onRetry, loading, large = false, label }) {
  return (
    <button
      type="button"
      onClick={onRetry}
      disabled={loading}
      className={`ml-2 inline-flex items-center rounded px-1.5 text-[10px] font-black tracking-widest uppercase transition-colors hover:text-[var(--accent-gold)] disabled:cursor-wait disabled:opacity-50 ${
        large ? 'min-h-[44px]' : 'min-h-[28px]'
      }`}
      style={{ color: 'var(--text-secondary)' }}
    >
      {label}
    </button>
  )
}

function isFinneyCalendar(c) {
  const hay = `${c?.url || ''} ${c?.host || ''} ${c?.id || ''}`.toLowerCase()
  return hay.includes('finney') || hay.includes('eternitywall')
}

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  color = 'var(--accent-gold)',
  hintDanger = false
}) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{ borderColor: 'var(--border)', background: 'var(--surface-raised)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <p
          className="text-[10px] font-black tracking-[0.18em] uppercase"
          style={{ color: 'var(--text-tertiary)' }}
        >
          {label}
        </p>
        {Icon && (
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: `color-mix(in srgb, ${color} 15%, transparent)`, color }}
          >
            <Icon size={16} />
          </span>
        )}
      </div>
      <p
        className="text-2xl font-black tracking-tight tabular-nums"
        style={{ color: 'var(--text-primary)' }}
      >
        {value ?? '—'}
      </p>
      {hint && (
        <div
          className="mt-1 text-[11px]"
          style={{ color: hintDanger ? 'var(--accent-danger)' : 'var(--text-secondary)' }}
        >
          {hint}
        </div>
      )}
    </div>
  )
}

export default function Network() {
  const { t } = useTranslation()
  usePageMeta({ page: 'network' })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const added = []
    const prefetchDoc = (href) => {
      if (document.querySelector(`link[rel="prefetch"][href="${href}"]`)) return
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.href = href
      link.as = 'document'
      document.head.appendChild(link)
      added.push(link)
    }
    prefetchDoc('/status')
    prefetchDoc('/verify')
    return () => added.forEach((link) => link.remove())
  }, [])

  const [stats, setStats] = useState(null)
  const [bitcoin, setBitcoin] = useState(null)
  const [cals, setCals] = useState(null)
  const [recent, setRecent] = useState([])
  const [family, setFamily] = useState([])
  const [familyError, setFamilyError] = useState(false)
  const [bitcoinError, setBitcoinError] = useState(false)
  const [calsError, setCalsError] = useState(false)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(null)

  const load = async () => {
    setLoading(true)
    setErr(null)
    setFamilyError(false)
    setBitcoinError(false)
    setCalsError(false)
    const base = getApiUrl() || 'https://api.satohash.io'
    let metricsFailed = false
    let bitcoinFailed = false
    let calsFailed = false
    try {
      const [s, b, c, rec, met] = await Promise.all([
        fetch(`${base}/api/public/stats`)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
        fetch(`${base}/api/public/bitcoin`)
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`)
            return r.json()
          })
          .catch(() => {
            bitcoinFailed = true
            return null
          }),
        fetch(`${base}/api/public/calendar-status`)
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`)
            return r.json()
          })
          .catch(() => {
            calsFailed = true
            return null
          }),
        fetch(`${base}/api/stamps/recent`)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
        fetch(`${base}/metrics.json`)
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`)
            return r.json()
          })
          .catch(() => {
            metricsFailed = true
            return null
          })
      ])
      setStats(s)
      setBitcoinError(bitcoinFailed)
      setBitcoin(b)
      setCalsError(calsFailed)
      setCals(c)
      setRecent(rec?.stamps || rec?.results || [])
      if (metricsFailed) {
        setFamilyError(true)
        setFamily([])
      } else {
        setFamilyError(false)
        setFamily(met?.raw?.familyClients || met?.segments || [])
      }
    } catch (e) {
      setErr(e.message || t('networkPage.loadError'))
      setFamilyError(true)
      setBitcoinError(true)
      setCalsError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    let id = null
    const startPolling = () => {
      if (id != null) return
      id = setInterval(load, 60000)
    }
    const stopPolling = () => {
      if (id == null) return
      clearInterval(id)
      id = null
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') stopPolling()
      else startPolling()
    }
    if (document.visibilityState !== 'hidden') startPolling()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stopPolling()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const retryBtn = (large = false) => (
    <InlineRetry onRetry={load} loading={loading} large={large} label={t('networkPage.retry')} />
  )

  const calendars = cals?.calendars || []
  const calendarsUp = calendars.filter((c) => c.ok).length
  const calendarsDown = calendars.length - calendarsUp
  const finneyDown = calendars.some((c) => isFinneyCalendar(c) && !c.ok)
  const manyCalendarsDown = calendars.length > 0 && calendarsDown >= 2
  const nostrNotes = recent
    .map((s) => {
      const eventId = pickNostrEventId(s)
      if (!eventId) return null
      const hex = isSha256Hex(s.hash) ? s.hash.toLowerCase() : ''
      return {
        key: s.id || hex || eventId,
        hash: hex,
        prefix: hex || String(s.hash || ''),
        eventId
      }
    })
    .filter(Boolean)

  return (
    <div
      className="min-h-screen pb-16"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <section
        className="border-b px-4 pt-8 pb-12 sm:px-6 sm:pt-12"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mx-auto max-w-5xl">
          <p
            className="mb-2 text-[10px] font-black tracking-[0.22em] uppercase"
            style={{ color: 'var(--accent-gold)' }}
          >
            {t('networkPage.kicker')}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                {t('networkPage.title')}
              </h1>
              <p className="mt-2 max-w-xl text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t('networkPage.lede')}
              </p>
            </div>
            <button
              type="button"
              onClick={load}
              disabled={loading}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border px-4 py-2 text-[11px] font-black uppercase sm:self-auto"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />{' '}
              {t('networkPage.refresh')}
            </button>
          </div>
          <div className="mt-6" data-testid="network-chain-steps">
            <StampChainSteps t={t} blockHeight={bitcoin?.block_height} />
          </div>
          {manyCalendarsDown ? (
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'var(--accent-danger)' }}
              data-testid="calendars-degraded"
              role="status"
            >
              {t('networkPage.calendarsDegraded')}
            </p>
          ) : finneyDown ? (
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
              data-testid="calendars-alice-bob"
            >
              {t('networkPage.finneyHint')}
            </p>
          ) : null}
          {err && (
            <p className="mt-4 text-sm" style={{ color: 'var(--accent-danger)' }}>
              {err}
              {retryBtn()}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.div variants={fadeUp(0)}>
            <StatCard
              label={t('networkPage.stat24h')}
              value={stats?.stamps_created ?? stats?.stamps24h ?? '—'}
              hint={t('networkPage.stat24hHint')}
              icon={Fingerprint}
            />
          </motion.div>
          <motion.div variants={fadeUp(0.05)}>
            <StatCard
              label={t('networkPage.statBitcoin')}
              value={bitcoinError ? '—' : bitcoin?.source || '—'}
              hint={
                bitcoinError ? (
                  <>
                    {t('networkPage.bitcoinLoadError')}
                    {retryBtn()}
                  </>
                ) : loading && !bitcoin ? (
                  t('networkPage.loading')
                ) : bitcoin?.status === 'syncing' ? (
                  t('networkPage.ibdProgress', { pct: bitcoin.progress_pct ?? '—' })
                ) : bitcoin?.block_height != null ? (
                  t('networkPage.heightHint', { height: bitcoin.block_height.toLocaleString() })
                ) : bitcoin ? (
                  t('networkPage.noHeight')
                ) : (
                  t('networkPage.noNodeData')
                )
              }
              hintDanger={bitcoinError}
              icon={Bitcoin}
              color="#f97316"
            />
          </motion.div>
          <motion.div variants={fadeUp(0.04)}>
            <StatCard
              label={t('networkPage.statBlockHeight')}
              value={
                bitcoinError
                  ? '—'
                  : bitcoin?.block_height != null || bitcoin?.headers != null
                    ? (() => {
                        const h = bitcoin?.block_height ?? bitcoin?.headers
                        return (
                          <NumberFlow
                            value={h}
                            format={{ useGrouping: true, maximumFractionDigits: 0 }}
                            transformTiming={numberFlowTiming.transform}
                            opacityTiming={numberFlowTiming.opacity}
                            // respectMotionPreference is on by default — under
                            // prefers-reduced-motion the tip lands instantly, and
                            // the full end state stays visible.
                          />
                        )
                      })()
                    : '—'
              }
              hint={
                bitcoinError ? (
                  <>
                    {t('networkPage.bitcoinLoadError')}
                    {retryBtn()}
                  </>
                ) : loading && !bitcoin ? (
                  t('networkPage.loading')
                ) : bitcoin?.ibd ? (
                  t('networkPage.syncingHeaders')
                ) : bitcoin?.block_height != null ? (
                  t('networkPage.liveTip')
                ) : bitcoin ? (
                  t('networkPage.noHeight')
                ) : (
                  t('networkPage.noNodeData')
                )
              }
              hintDanger={bitcoinError}
              icon={Activity}
              color="#0ea5e9"
            />
          </motion.div>
          <motion.div variants={fadeUp(0.1)}>
            <StatCard
              label={t('networkPage.statCalendars')}
              value={
                calsError
                  ? '—'
                  : calendars.length
                    ? t('networkPage.calendarsUp', { up: calendarsUp, total: calendars.length })
                    : '—'
              }
              hint={
                calsError ? (
                  <>
                    {t('networkPage.calendarsLoadError')}
                    {retryBtn()}
                  </>
                ) : loading && !cals ? (
                  t('networkPage.loading')
                ) : calendars.length === 0 ? (
                  t('networkPage.noCalendarStatus')
                ) : manyCalendarsDown ? (
                  t('networkPage.calendarsDegraded')
                ) : finneyDown ? (
                  t('networkPage.finneyHint')
                ) : (
                  t('networkPage.calendarHealth')
                )
              }
              hintDanger={calsError || manyCalendarsDown}
              icon={Calendar}
              color="#22d3a5"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <div
            className="rounded-2xl border p-5"
            style={{ borderColor: 'var(--border)', background: 'var(--surface-raised)' }}
          >
            <div className="mb-4 flex items-center gap-2">
              <Calendar size={16} style={{ color: 'var(--accent-gold)' }} />
              <h2 className="text-sm font-black">{t('networkPage.timestampServers')}</h2>
            </div>
            {loading && calendars.length === 0 && !calsError ? (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('networkPage.loadingCalendars')}
              </p>
            ) : calsError ? (
              <p className="text-xs" style={{ color: 'var(--accent-danger)' }}>
                {t('networkPage.calendarsLoadError')}
                {retryBtn()}
              </p>
            ) : calendars.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('networkPage.noCalendarStatusBody')}
              </p>
            ) : (
              <ul className="space-y-2">
                {calendars.map((c) => {
                  const finney = isFinneyCalendar(c)
                  return (
                    <li
                      key={c.url}
                      className="rounded-xl border px-3 py-2.5"
                      style={{ borderColor: 'var(--border)', background: 'var(--bg-primary)' }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="truncate font-mono text-[10px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {(c.url || '').replace(/^https?:\/\//, '')}
                        </span>
                        <span
                          className="shrink-0 text-[10px] font-black uppercase"
                          style={{
                            color: c.ok ? 'var(--accent-success)' : 'var(--accent-danger)'
                          }}
                        >
                          {c.ok ? `${c.response_time_ms ?? '—'}ms` : t('networkPage.down')}
                        </span>
                      </div>
                      {finney ? (
                        <p
                          className="mt-1 text-[10px] leading-snug"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {t('networkPage.finneyFlaky')}
                        </p>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <div
            className="rounded-2xl border p-5"
            style={{ borderColor: 'var(--border)', background: 'var(--surface-raised)' }}
          >
            <div className="mb-4 flex items-center gap-2">
              <Zap size={16} style={{ color: 'var(--accent-gold)' }} />
              <h2 className="text-sm font-black">{t('networkPage.recentStamps')}</h2>
            </div>
            {loading && recent.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('networkPage.loadingRecent')}
              </p>
            ) : recent.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('networkPage.noRecent')}
              </p>
            ) : (
              <ul className="max-h-56 space-y-2 overflow-y-auto">
                {recent.slice(0, 12).map((s) => {
                  const hex = isSha256Hex(s.hash) ? s.hash.toLowerCase() : ''
                  const prefix = `${(hex || s.hash || '').slice(0, 18)}${hex || s.hash ? '…' : ''}`
                  const titleHash = hex ? `${hex.slice(0, 12)}…` : undefined
                  return (
                    <li
                      key={s.id || s.hash}
                      className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3"
                      style={{ borderColor: 'var(--border)', background: 'var(--bg-primary)' }}
                      title={titleHash}
                      onPointerEnter={() => {
                        if (document.querySelector('link[rel="prefetch"][href="/verify"]')) return
                        const link = document.createElement('link')
                        link.rel = 'prefetch'
                        link.href = '/verify'
                        link.as = 'document'
                        document.head.appendChild(link)
                      }}
                    >
                      {hex ? (
                        <Link
                          to={`/p/${hex}`}
                          title={titleHash}
                          aria-label={t('networkPage.proofAria', { hash: titleHash })}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center truncate font-mono text-[10px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {prefix}
                        </Link>
                      ) : (
                        <span
                          className="truncate font-mono text-[10px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {prefix || '—'}
                        </span>
                      )}
                      <span
                        className="shrink-0 text-[10px] font-bold uppercase"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {s.status || 'pending'}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
        <div
          className="rounded-2xl border p-5"
          style={{ borderColor: 'var(--border)', background: 'var(--surface-raised)' }}
        >
          <div className="mb-4 flex items-center gap-2">
            <Radio size={16} style={{ color: 'var(--accent-gold)' }} />
            <h2 className="text-sm font-black">{t('networkPage.nostrTitle')}</h2>
          </div>
          {nostrNotes.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t('networkPage.nostrEmptyBefore')} <code>nostr_event_id</code>
              {t('networkPage.nostrEmptyAfter')}
            </p>
          ) : (
            <ul className="space-y-2">
              {nostrNotes.map((n) => (
                <li
                  key={n.key}
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-3"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg-primary)' }}
                >
                  {n.hash ? (
                    <Link
                      to={`/p/${n.hash}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center truncate font-mono text-[10px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {n.hash.slice(0, 18)}…
                    </Link>
                  ) : (
                    <span
                      className="truncate font-mono text-[10px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {(n.prefix || '').slice(0, 18) || '—'}
                    </span>
                  )}
                  <a
                    href={`https://njump.me/${encodeURIComponent(n.eventId)}`}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex min-h-[44px] items-center text-[10px] font-black uppercase"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {t('networkPage.njump')}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6" data-testid="family-clients">
        <h2 className="mb-3 text-sm font-black">{t('networkPage.familyTitle')}</h2>
        {loading && family.length === 0 && !familyError ? (
          <ul
            className="space-y-2"
            aria-busy="true"
            aria-label={t('networkPage.familyLoadingAria')}
          >
            {[0, 1, 2, 3].map((i) => (
              <li
                key={i}
                className="h-10 rounded-xl bg-[var(--surface-raised)] motion-safe:animate-pulse"
              />
            ))}
          </ul>
        ) : familyError ? (
          <p className="text-xs" style={{ color: 'var(--accent-danger)' }}>
            {t('networkPage.familyLoadError')}
            {retryBtn(true)}
          </p>
        ) : family.length === 0 ? (
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {t('networkPage.noFamilyBefore')} <code>?ref=motopass</code>{' '}
            {t('networkPage.noFamilyAfter')}
          </p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {(Array.isArray(family) ? family : []).slice(0, 20).map((row) => {
              const count = Number(row.value ?? row.count ?? 0)
              return (
                <li
                  key={row.id || row.key || row.label}
                  className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface-raised)' }}
                >
                  <span className="font-bold">{row.label || row.id}</span>
                  {count === 0 ? (
                    <span
                      className="text-right text-[10px]"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      {t('networkPage.noWidgetStamps')}
                    </span>
                  ) : (
                    <span
                      className="text-right text-[10px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {count === 1
                        ? t('networkPage.attributedOne')
                        : t('networkPage.attributed', { count })}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="border-t px-4 py-12 sm:px-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Globe2 size={28} className="mb-3" style={{ color: 'var(--accent-gold)' }} />
          <h2 className="text-xl font-black">{t('networkPage.ctaTitle')}</h2>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {t('networkPage.ctaBody')}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/stamp"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-xs font-black uppercase"
              style={{ background: 'var(--accent-gold)', color: '#141b25' }}
            >
              {t('networkPage.stampCta')} <ArrowRight size={14} />
            </Link>
            <Link
              to="/verify"
              className="inline-flex min-h-[48px] items-center rounded-xl border px-6 py-3 text-xs font-black uppercase"
              style={{ borderColor: 'var(--border)' }}
            >
              {t('networkPage.verifyCta')}
            </Link>
            <Link
              to="/explorer"
              className="inline-flex min-h-[48px] items-center rounded-xl border px-6 py-3 text-xs font-black uppercase"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              {t('networkPage.explorerCta')}
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
