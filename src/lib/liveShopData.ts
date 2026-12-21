import {
  availableFromStatus,
  googleSheetCsvUrl,
  googleSheetServicesCsvUrl,
  isTodayStatus,
  startingAtServices,
  stylistsConfig,
  type StartingAtService,
  type StylistConfig,
} from '../config/shopConfig'

export interface LiveShopData {
  stylists: StylistConfig[]
  services: StartingAtService[]
  source: 'local' | 'sheet'
}

const LOCAL_DATA: LiveShopData = {
  stylists: stylistsConfig,
  services: startingAtServices,
  source: 'local',
}

function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
}

/** RFC-style CSV parse that keeps quoted commas and escaped quotes intact. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  const input = stripBom(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n')

  for (let i = 0; i < input.length; i++) {
    const char = input[i]
    if (quoted) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          cell += '"'
          i += 1
        } else {
          quoted = false
        }
      } else {
        cell += char
      }
      continue
    }
    if (char === '"') {
      quoted = true
      continue
    }
    if (char === ',') {
      row.push(cell.trim())
      cell = ''
      continue
    }
    if (char === '\n') {
      row.push(cell.trim())
      if (row.some(value => value.length > 0)) rows.push(row)
      row = []
      cell = ''
      continue
    }
    cell += char
  }

  row.push(cell.trim())
  if (row.some(value => value.length > 0)) rows.push(row)
  return rows
}

function headerKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function recordsFromCsv(text: string): Record<string, string>[] {
  const rows = parseCsv(text)
  if (rows.length < 2) return []
  const headers = rows[0].map(headerKey)
  return rows.slice(1).map(row => {
    const record: Record<string, string> = {}
    headers.forEach((header, index) => {
      if (header) record[header] = row[index] ?? ''
    })
    return record
  })
}

function pick(record: Record<string, string>, keys: string[]): string {
  for (const key of keys) {
    const value = record[key]
    if (value) return value
  }
  return ''
}

function looksLikeService(record: Record<string, string>): boolean {
  const type = pick(record, ['recordtype', 'type', 'kind']).toLowerCase()
  if (type === 'service' || type === 'services') return true
  if (type === 'stylist' || type === 'stylists') return false
  return Boolean(pick(record, ['startingat', 'startingprice', 'price']))
}

function mergeStylists(records: Record<string, string>[]): StylistConfig[] {
  const byId = new Map(records.map(record => [pick(record, ['id', 'stylistid', 'stylist']).toLowerCase(), record]))
  return stylistsConfig.map(stylist => {
    const record = byId.get(stylist.id.toLowerCase())
    if (!record || looksLikeService(record)) return stylist
    const statusRaw = pick(record, ['todaystatus', 'status'])
    const todayStatus = isTodayStatus(statusRaw) ? statusRaw : stylist.todayStatus
    const statusNote = pick(record, ['statusnote', 'note']) || stylist.statusNote
    const bookingUrl = pick(record, ['bookingurl', 'squareurl', 'square']) || stylist.bookingUrl
    return {
      ...stylist,
      todayStatus,
      statusNote,
      bookingUrl,
      isAvailableToday: availableFromStatus(todayStatus),
    }
  })
}

function mergeServices(records: Record<string, string>[]): StartingAtService[] {
  const parsed = records
    .filter(looksLikeService)
    .map(record => {
      const id = pick(record, ['id', 'serviceid'])
      const name = pick(record, ['name', 'service', 'title'])
      const startingAt = Number(pick(record, ['startingat', 'startingprice', 'price']).replace(/[^0-9.]/g, ''))
      const detail = pick(record, ['detail', 'description', 'note'])
      if (!id || !name || !Number.isFinite(startingAt) || startingAt <= 0) return null
      return { id, name, startingAt, detail }
    })
    .filter((service): service is StartingAtService => service !== null)

  if (parsed.length === 0) return startingAtServices

  const byId = new Map(startingAtServices.map(service => [service.id, service]))
  for (const service of parsed) {
    const existing = byId.get(service.id)
    byId.set(service.id, {
      id: service.id,
      name: service.name,
      startingAt: service.startingAt,
      detail: service.detail || existing?.detail || '',
    })
  }
  return [...byId.values()]
}

export function applyLiveShopCsv(
  stylistCsv: string | null,
  servicesCsv: string | null = null,
): LiveShopData {
  const stylistRecords = stylistCsv ? recordsFromCsv(stylistCsv) : []
  const serviceRecords = [
    ...(servicesCsv ? recordsFromCsv(servicesCsv) : []),
    ...stylistRecords.filter(looksLikeService),
  ]
  const stylists = stylistRecords.length > 0 ? mergeStylists(stylistRecords) : stylistsConfig
  const services = serviceRecords.length > 0 ? mergeServices(serviceRecords) : startingAtServices
  const source = stylistCsv || servicesCsv ? 'sheet' : 'local'
  return { stylists, services, source }
}

async function fetchCsv(url: string, signal: AbortSignal): Promise<string | null> {
  const response = await fetch(url, { signal, cache: 'no-store' })
  if (!response.ok) return null
  const text = await response.text()
  return text.trim() ? text : null
}

export async function loadLiveShopData(signal: AbortSignal): Promise<LiveShopData> {
  const stylistUrl = googleSheetCsvUrl.trim()
  const servicesUrl = googleSheetServicesCsvUrl.trim()
  if (!stylistUrl && !servicesUrl) return LOCAL_DATA

  try {
    const [stylistCsv, servicesCsv] = await Promise.all([
      stylistUrl ? fetchCsv(stylistUrl, signal) : Promise.resolve(null),
      servicesUrl ? fetchCsv(servicesUrl, signal) : Promise.resolve(null),
    ])
    if (!stylistCsv && !servicesCsv) return LOCAL_DATA
    try {
      return applyLiveShopCsv(stylistCsv, servicesCsv)
    } catch {
      return LOCAL_DATA
    }
  } catch {
    return LOCAL_DATA
  }
}

export function localLiveShopData(): LiveShopData {
  return LOCAL_DATA
}
