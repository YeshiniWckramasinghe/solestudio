// canvas dataURL eka podi JPEG ekak widiyata
export function makeThumbnail(dataUrl, width = 720, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const scale = width / img.width
      const c = document.createElement('canvas')
      c.width = width
      c.height = Math.round(img.height * scale)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      resolve(c.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => resolve(null)
    img.src = dataUrl
  })
}

// saved preview eka PNG file ekak widiyata download karanna
export function downloadAsPng(dataUrl, filename) {
  const img = new Image()
  img.onload = () => {
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    c.getContext('2d').drawImage(img, 0, 0)
    const a = document.createElement('a')
    a.href = c.toDataURL('image/png')
    a.download = filename
    a.click()
  }
  img.src = dataUrl
}