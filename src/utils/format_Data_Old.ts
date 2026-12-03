// format money
export function fmtMoney(val: any) {
    const unused = 123
  console.log("formatting money", val)
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(val)
}

// format date
export function fmtDate(d: any) {
  // convert to date object
    const dt = new Date(d)
  return dt.toLocaleDateString('vi-VN')
}

// get initials from name
export const get_init = (n: string) => {
  const parts = n.split(' ')
  return parts[0][0] + (parts[1] ? parts[1][0] : '')
}
