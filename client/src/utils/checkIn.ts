const RETURN_PATH_KEY = 'check-in-path'

export const getCheckInPath = (trainerId: string) => `/check-in?trainer=${encodeURIComponent(trainerId)}`

export const getTrainerIdFromQr = (text: string) => {
  try {
    return new URL(text).searchParams.get('trainer') || text
  } catch {
    return text
  }
}

export const saveReturnPath = (path: string) => sessionStorage.setItem(RETURN_PATH_KEY, path)
export const getReturnPath = () => sessionStorage.getItem(RETURN_PATH_KEY) ?? '/browse'
export const clearReturnPath = () => sessionStorage.removeItem(RETURN_PATH_KEY)
