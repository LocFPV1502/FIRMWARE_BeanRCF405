export const REPO = 'LocFPV1502/FIRMWARE_BeanRCF405'
export const BRANCH = 'main'
export const GITHUB_TREE = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`
export const GITHUB_URL = `https://github.com/${REPO}`

export const STACKS = [
  {
    id: 'ardupilot',
    name: 'ArduPilot',
    logo: '/logos/ardupilot.png',
    tagline: 'Copter · Plane · Rover',
    hint: 'HEX flash DFU lần đầu. APJ cập nhật trong Mission Planner.',
  },
  {
    id: 'betaflight',
    name: 'Betaflight',
    logo: '/logos/betaflight.png',
    tagline: 'Freestyle · racing',
    hint: 'Flash file HEX trong Betaflight Configurator.',
  },
  {
    id: 'inav',
    name: 'INAV',
    logo: '/logos/inav.png',
    tagline: 'GPS · wing · long range',
    hint: 'Flash file HEX trong INAV Configurator.',
  },
  {
    id: 'rotorflight',
    name: 'RotorFlight',
    logo: '/logos/rotorflight.png',
    tagline: 'Trực thăng',
    hint: 'Flash file HEX trong Rotorflight Configurator. File này ghi từ đầu flash và thay firmware đang có trên mạch. Ảnh kiểm tra trên bàn: gyro phải hiện ICM42688P trước khi arm. HSE 8 MHz, thang pin 11.0 và dòng 40 A/V chưa đo lại. La bàn IST8310 chưa có driver.',
  },
]

const FIRMWARE_EXT = /\.(hex|apj|bin)$/i
const VERSION_RE = /(\d+\.\d+(?:\.\d+)?(?:-[A-Za-z0-9.]+)?)/

export const FALLBACK_FILES = [
  { path: 'ardupilot_4.6.3/arducopter-bl.apj', size: 776839 },
  { path: 'ardupilot_4.6.3/arducopter-bl.hex', size: 2472156 },
  { path: 'ardupilot_4.6.3/arduplane-bl.apj', size: 813455 },
  { path: 'ardupilot_4.6.3/arduplane-bl.hex', size: 2573768 },
  { path: 'ardupilot_4.6.3/ardurover-bl.apj', size: 712715 },
  { path: 'ardupilot_4.6.3/ardurover-bl.hex', size: 2248516 },
  { path: 'ardupilot_4.6.3/arducopter-nobidir-bl.apj', size: 772359 },
  { path: 'ardupilot_4.6.3/arducopter-nobidir-bl.hex', size: 2460760 },
  { path: 'ardupilot_4.6.3/arduplane-nobidir-bl.apj', size: 809599 },
  { path: 'ardupilot_4.6.3/arduplane-nobidir-bl.hex', size: 2561800 },
  { path: 'ardupilot_4.6.3/ardurover-nobidir-bl.apj', size: 708111 },
  { path: 'ardupilot_4.6.3/ardurover-nobidir-bl.hex', size: 2236856 },
  { path: 'betaflight_2026.6.0-alpha_STM32F405_BEANRCF405.hex', size: 1547397 },
  { path: 'inav_9.1.0_BEANRCF405.hex', size: 1759275 },
  { path: 'rotorflight_4.7.0_BEANRCF405.hex', size: 1415298 },
]

export function isFirmwarePath(path) {
  if (!path || path.startsWith('web/')) return false
  const base = path.split('/').pop()
  if (!base || base === 'LICENSE' || base.startsWith('.')) return false
  return FIRMWARE_EXT.test(base)
}

export function parseFirmwarePath(path, size = 0) {
  const name = path.split('/').pop()
  const folder = path.includes('/') ? path.split('/')[0] : ''
  const hay = `${folder} ${name}`.toLowerCase()

  let stack = 'other'
  if (/ardupilot|arducopter|arduplane|ardurover/.test(hay)) stack = 'ardupilot'
  else if (/betaflight/.test(hay)) stack = 'betaflight'
  else if (hay.includes('rotorflight')) stack = 'rotorflight'
  else if (hay.includes('inav')) stack = 'inav'

  const versionMatch = folder.match(VERSION_RE) || name.match(VERSION_RE)
  const version = versionMatch ? versionMatch[1] : ''

  let role = 'firmware'
  let format = 'hex'
  if (/\.apj$/i.test(name)) {
    role = 'gcs_update'
    format = 'apj'
  } else if (/\.bin$/i.test(name)) {
    format = 'bin'
  } else if (/with_bl|-bl\.hex$/i.test(name)) {
    role = 'first_flash'
  }

  let vehicle = ''
  let bdshot = false
  if (stack === 'ardupilot') {
    const lower = name.toLowerCase()
    if (lower.includes('copter')) vehicle = 'copter'
    else if (lower.includes('plane')) vehicle = 'plane'
    else if (lower.includes('rover')) vehicle = 'rover'
    bdshot = !lower.includes('nobidir') && !lower.includes('nobd')
  }

  return { path, name, stack, version, role, format, size, vehicle, bdshot }
}

export const ARDUPILOT_VEHICLES = [
  {
    id: 'copter',
    name: 'Copter',
    detail: 'Máy bay nhiều cánh quạt: quad, hex, octa.',
  },
  {
    id: 'plane',
    name: 'Plane',
    detail: 'Máy bay cánh cố định hoặc tàu lượn.',
  },
  {
    id: 'rover',
    name: 'Rover',
    detail: 'Xe mặt đất hoặc thuyền.',
  },
]

export const ARDUPILOT_BDSHOT = [
  {
    id: 'yes',
    name: 'Có bdshot',
    detail: 'ESC trả telemetry qua DShot hai chiều.',
  },
  {
    id: 'no',
    name: 'Không bdshot',
    detail: 'Chỉ DShot một chiều. ESC không trả telemetry.',
  },
]

export const ARDUPILOT_KINDS = [
  {
    role: 'first_flash',
    name: 'Nạp lần đầu',
    detail: 'Mạch chưa chạy ArduPilot. File HEX, nạp bằng DFU.',
  },
  {
    role: 'gcs_update',
    name: 'Cập nhật',
    detail: 'Đã có ArduPilot. File APJ, nạp trong Mission Planner.',
  },
]

export function groupByStack(files) {
  return STACKS.map((stack) => {
    const items = files
      .filter((file) => file.stack === stack.id)
      .sort((a, b) => roleOrder(a.role) - roleOrder(b.role) || a.name.localeCompare(b.name))
    const version = items.find((item) => item.version)?.version || ''
    return { ...stack, version, files: items }
  }).filter((stack) => stack.files.length > 0)
}

function roleOrder(role) {
  if (role === 'first_flash') return 0
  if (role === 'gcs_update') return 1
  return 2
}

export function formatBytes(bytes) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`
  const mb = kb / 1024
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`
}

export function roleLabel(role) {
  if (role === 'first_flash') return 'Flash lần đầu · DFU'
  if (role === 'gcs_update') return 'Cập nhật GCS'
  return 'Firmware HEX'
}

export function formatName(format) {
  if (format === 'apj') return 'APJ'
  if (format === 'bin') return 'BIN'
  return 'HEX'
}

let catalogPromise

export function fetchFirmwareCatalog() {
  if (!catalogPromise) catalogPromise = loadCatalog()
  return catalogPromise
}

async function loadCatalog() {
  const response = await fetch(GITHUB_TREE, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok) {
    throw new Error(`GitHub ${response.status}`)
  }
  const data = await response.json()
  const files = (data.tree || [])
    .filter((node) => node.type === 'blob' && isFirmwarePath(node.path))
    .map((node) => parseFirmwarePath(node.path, node.size))
  return groupByStack(files)
}

export function fallbackCatalog() {
  return groupByStack(FALLBACK_FILES.map((file) => parseFirmwarePath(file.path, file.size)))
}
