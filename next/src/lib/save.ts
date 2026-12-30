// Gives the person a file: iPhones keep it through their share sheet, everything else downloads it
export function save(name: string, b: Blob) { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000) }
