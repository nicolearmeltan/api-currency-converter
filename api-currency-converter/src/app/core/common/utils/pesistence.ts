export function setLocalStorage(key: string, items: object) {
  localStorage.setItem(key, JSON.stringify(items));
}

export function getLocalStorage(key: string) {
  return JSON.parse(JSON.stringify(localStorage.getItem(key)));
}
