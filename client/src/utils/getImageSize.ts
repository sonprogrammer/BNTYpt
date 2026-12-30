export interface ImageSize {
    width?: number
    height?: number
}

export const getImageSize = (file: File) => new Promise<ImageSize>(resolve => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    const finish = (size: ImageSize) => {
        URL.revokeObjectURL(url)
        resolve(size)
    }
    image.onload = () => finish({ width: image.naturalWidth, height: image.naturalHeight })
    image.onerror = () => finish({})
    image.src = url
})
