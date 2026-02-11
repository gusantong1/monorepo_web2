import { defineComponent, h, ref } from 'vue';

import { IconifyIcon } from '@web/icons';

import { loadSvgIcon } from './load';

/**
 * 创建懒加载的SVG图标组件
 * 只有在组件被使用时才会加载对应的SVG文件
 */
function createLazySvgIcon(iconName: string) {
  return defineComponent({
    name: `Svg${iconName.charAt(0).toUpperCase() + iconName.slice(1).replaceAll(/-([a-z])/g, (_, letter) => letter.toUpperCase())}Icon`,
    setup(props, { attrs }) {
      const loaded = ref(false);

      // 立即开始加载SVG图标（异步）
      loadSvgIcon(iconName).then(() => {
        loaded.value = true;
      });

      return () => {
        if (!loaded.value) {
          return null;
        }
        return h(IconifyIcon, { icon: `svg:${iconName}`, ...props, ...attrs });
      };
    },
  });
}

// 为每个SVG图标创建懒加载组件
const SvgAvatar1Icon = createLazySvgIcon('avatar-1');
const SvgAvatar2Icon = createLazySvgIcon('avatar-2');
const SvgAvatar3Icon = createLazySvgIcon('avatar-3');
const SvgAvatar4Icon = createLazySvgIcon('avatar-4');
const SvgDownloadIcon = createLazySvgIcon('download');
const SvgCardIcon = createLazySvgIcon('card');
const SvgBellIcon = createLazySvgIcon('bell');
const SvgCakeIcon = createLazySvgIcon('cake');
const SvgAntdvLogoIcon = createLazySvgIcon('antdv-logo');

export {
  SvgAntdvLogoIcon,
  SvgAvatar1Icon,
  SvgAvatar2Icon,
  SvgAvatar3Icon,
  SvgAvatar4Icon,
  SvgBellIcon,
  SvgCakeIcon,
  SvgCardIcon,
  SvgDownloadIcon,
};
