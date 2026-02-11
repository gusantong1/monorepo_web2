import { defineStore } from 'pinia';

export enum ThemeEnum {
  /**
   * @description 深色主题
   */
  DARK = 'dark',

  /**
   * @description 默认主题
   */

  DEFAULT = 'default',
  /**
   * @description 浅色主题
   */

  LIGHT = 'light',
}

interface ThemeStateModel {
  currentThemeDemo: ThemeEnum;
}

/**
 * @zh_CN 主题切换
 */
export const useDemo = defineStore('Demo', {
  actions: {
    /**
     * @description 设置当前主题
     * @param theme
     */
    setCurrentTheme(theme: ThemeEnum) {
      this.currentThemeDemo = theme;
      const root = document.documentElement;
      root.dataset.webTheme = theme;
    },
  },
  persist: {
    // 持久化
    pick: ['currentThemeDemo'],
  },
  state: (): ThemeStateModel => ({
    currentThemeDemo: ThemeEnum.DEFAULT,
  }),
});
