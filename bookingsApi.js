const KEY = 'hemmah_bookings'

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch { return [] }
}
const toMinutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function createBooking(booking) {
  await delay(600)
  const start = toMinutes(booking.time)
  const end = start + Number(booking.duration) * 60
  const clash = read().some((b) => {
    const s = toMinutes(b.time)
    const e = s + Number(b.duration) * 60
    return b.fieldId === booking.fieldId && b.date === booking.date && start < e && s < end
  })
  if (clash) throw new Error('هذا الموعد محجوز مسبقاً، اختر وقتاً آخر.')

  const saved = { ...booking, id: Date.now(), createdAt: new Date().toISOString() }
  localStorage.setItem(KEY, JSON.stringify([...read(), saved]))
  return saved
}
