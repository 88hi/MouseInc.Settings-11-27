import { createStore } from 'vuex'
import { localSave, localRead, getBreadCrumbList, getMenuByRouter } from '@/libs/util'
import { wheelGestureIcons } from '@/libs/wheelGestures'
import routers from '@/router/routers'

import type { MenuItem } from '@/types'

// 浏览器分组自动补充 360chromex.exe 支持
export const ensureBrowserSupport = (cfg: Record<string, unknown>): boolean => {
  const matchCustom = cfg?.MatchCustom
  if (!Array.isArray(matchCustom)) return false

  let changed = false
  for (const item of matchCustom) {
    if (!item || typeof item !== 'object') continue
    const group = item as { Name?: string; Match?: unknown }
    if (!Array.isArray(group.Match)) continue

    const name = (group.Name || '').trim().toLowerCase()
    const matchesLower = group.Match
      .filter((m): m is string => typeof m === 'string')
      .map(m => m.toLowerCase())

    const isBrowserGroup =
      name === '浏览器' ||
      name === '瀏覽器' ||
      name === 'browser' ||
      matchesLower.includes('360chrome.exe') ||
      (matchesLower.includes('chrome.exe') && matchesLower.includes('firefox.exe'))

    if (isBrowserGroup && !matchesLower.includes('360chromex.exe')) {
      group.Match.push('360chromex.exe')
      changed = true
    }
  }
  return changed
}

// 版本兼容处理
const handleVersionCompat = (settings: { cfg: Record<string, unknown>; gestures: Record<string, unknown> }) => {
  if (settings.cfg.OcrService === undefined) {
    settings.cfg.OcrService = 0
  }
  if (!settings.cfg.HotCorner) {
    settings.cfg.HotCorner = {
      'BottomLeft': {
        'Actions': [['SendKeys', 'Win']],
        'Name': '开始菜单',
        'Valid': true
      },
      'BottomRight': {
        'Actions': [['SendKeys', 'Win+D']],
        'Name': '显示桌面',
        'Valid': true
      },
      'Open': false,
      'TopLeft': {
        'Actions': [['SendKeys', 'Win+Tab']],
        'Name': '切换桌面',
        'Valid': true
      },
      'TopRight': {
        'Actions': [['SendKeys', 'Alt+F4']],
        'Name': '关闭程序',
        'Valid': false
      }
    }
  }
  ensureBrowserSupport(settings.cfg)
  return settings
}

export default createStore({
  state: {
    breadCrumbList: [] as MenuItem[],
    local: localRead('local'),
    cfg: {} as Record<string, unknown>,
    gestures: {} as Record<string, unknown>
  },

  getters: {
    breadCrumbList: (state: { breadCrumbList: MenuItem[] }) => state.breadCrumbList,
    local: state => state.local,
    menuList: _state => getMenuByRouter(routers, []),
    cfg: state => state.cfg,
    gestures: state => state.gestures
  },

  mutations: {
    setBreadCrumb (state, route: { matched?: Array<{ name?: string; meta?: RouteMeta }> }) {
      state.breadCrumbList = getBreadCrumbList(route)
    },
    setLocal (state, lang) {
      let normalizedLang = lang
      if (normalizedLang === 'zh') normalizedLang = 'zh-CN'
      if (normalizedLang === 'en') normalizedLang = 'en-US'
      if (!['zh-CN', 'zh-TW', 'en-US'].includes(normalizedLang)) {
        normalizedLang = 'zh-CN'
      }

      localSave('local', normalizedLang)
      state.local = normalizedLang
    },
    setSettings (state, settings: { cfg: Record<string, unknown>; gestures: Record<string, unknown> }) {
      const compatSettings = handleVersionCompat(settings)
      state.cfg = compatSettings.cfg
      state.gestures = {
        ...(compatSettings.gestures || {}),
        WheelSwitchUp: wheelGestureIcons.WheelSwitchUp,
        WheelSwitchDown: wheelGestureIcons.WheelSwitchDown
      }
    },
    updateConfig (state, payload: { key: string; value: unknown }) {
      if (state.cfg && typeof state.cfg === 'object') {
        state.cfg = { ...state.cfg, [payload.key]: payload.value }
      }
    }
  },

  actions: {
    setBreadCrumb ({ commit }, route: { matched?: Array<{ name?: string; meta?: RouteMeta }> }) {
      commit('setBreadCrumb', route)
    },
    setLocal ({ commit }, lang) {
      commit('setLocal', lang)
    },
    setSettings ({ commit }, settings: { cfg: Record<string, unknown>; gestures: Record<string, unknown> }) {
      commit('setSettings', settings)
    }
  }
})
