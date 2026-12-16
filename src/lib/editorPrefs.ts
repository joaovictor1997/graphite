// Editor preferences kept on this machine: Vim key bindings, lint
// hints and colored syntax (off: the editor is monochrome like the rest of the app).
import { reactive, watch } from 'vue'

export interface EditorPrefs {
  vim: boolean
  lint: boolean
  color: boolean
}

const KEY = 'graphite.editor'
const saved: Partial<EditorPrefs> = (() => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
})()

export const editorPrefs = reactive<EditorPrefs>({ vim: false, lint: true, color: false, ...saved })
watch(editorPrefs, (v) => localStorage.setItem(KEY, JSON.stringify(v)), { deep: true })
