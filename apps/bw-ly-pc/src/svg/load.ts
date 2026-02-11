import type { IconifyIconStructure } from '@web/icons';

import { addIcon } from '@web/icons';

// 使用懒加载模式，每个SVG文件会被单独打包
const svgModules = import.meta.glob('./icons/**', {
  eager: false,
  query: '?raw',
});

// 缓存已加载的图标，避免重复加载
const loadedIcons = new Set<string>();

function parseSvg(svgData: string): IconifyIconStructure {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(svgData, 'image/svg+xml');
  const svgElement = xmlDoc.documentElement;

  const svgContent = [...svgElement.childNodes]
    .filter((node) => node.nodeType === Node.ELEMENT_NODE)
    .map((node) => new XMLSerializer().serializeToString(node))
    .join('');

  const viewBoxValue = svgElement.getAttribute('viewBox') || '';
  const [left, top, width, height] = viewBoxValue.split(' ').map((val) => {
    const num = Number(val);
    return Number.isNaN(num) ? undefined : num;
  });

  return {
    body: svgContent,
    height,
    left,
    top,
    width,
  };
}

/**
 * 按需加载单个SVG图标
 * @param iconName 图标名称，例如 'avatar-1'
 */
export async function loadSvgIcon(iconName: string): Promise<void> {
  const iconKey = `svg:${iconName}`;

  // 如果已经加载过，直接返回
  if (loadedIcons.has(iconKey)) {
    return;
  }

  // 查找对应的SVG文件路径
  const svgPath = `./icons/${iconName}.svg`;
  const loadSvg = svgModules[svgPath];

  if (!loadSvg) {
    console.warn(`SVG icon not found: ${iconName}`);
    return;
  }

  // 动态加载SVG文件
  const body = await loadSvg();

  if (!body) {
    console.warn(`Failed to load SVG: ${iconName}`);
    return;
  }

  const svgData =
    typeof body === 'object' && 'default' in body ? body.default : body;

  // 解析并注册图标
  addIcon(iconKey, {
    ...parseSvg(typeof svgData === 'string' ? svgData : String(svgData)),
  });

  loadedIcons.add(iconKey);
}
