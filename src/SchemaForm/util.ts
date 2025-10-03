import { valueOf } from '../utils/valueOf';
import RandExp from 'randexp';


/** 查询引用. */
export function defOf(defss: any[], ref: string) {
  if (!ref) {
    return;
  }
  const path = refName(ref);
  for (const defs of defss) {
    const def = valueOf(defs, path);
    if (def) {
      return def;
    }
  }
}

/** 查询子元素路径名称. */
export function getPath(path: string, name: string) {
  const names = [];
  if (path) {
    names.push(...path.split('.'));
  }
  if (name) {
    names.push(name);
  }
  return names.filter(e => e).join('.');
}

/** 查询索引子元素路径名称. */
export function getIndexPath(path: string, index: number) {
  return `${path}[${index}]`;
}

export const refName = (ref: string) => {
  // 例如 #/$defs/BaseBoardInfo 去掉开头的 #/$defs/ 就是 schema 名称.
  return ref.slice('#/$defs/'.length);
}

// 用于测试是否为 GUID 字符串, 不允许为空.
const regexpGuid = /^[{(]?[0-9A-Fa-f]{8}[-]?(?:[0-9A-Fa-f]{4}[-]?){3}[0-9A-Fa-f]{12}[)}]?$/;
// 用于测试是否为 MAC 字符串, 不允许为空.
const regexpMac = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;

/** 根据 pattern 查询此字符串的随机生成器, 支持 GUID 和 MAC 类型的字符串. */
export function getRandExp(pattern: string, value: string): RandExp | undefined {
  if (!pattern || typeof value != 'string') {
    return undefined;
  } else if (!value) {
    // 如果是无效字符串, 使用默认的 pattern.
    return new RandExp(new RegExp(pattern));
  } else if (regexpGuid.test(value)) {
    if (value.includes('-')) {
      if (value.includes('{')) {
        return new RandExp(/^\{[0-9A-Fa-f]{8}-(?:[0-9A-Fa-f]{4}-){3}[0-9A-Fa-f]{12}\}$/);
      } else if (value.includes('(')) {
        return new RandExp(/^\([0-9A-Fa-f]{8}-(?:[0-9A-Fa-f]{4}-){3}[0-9A-Fa-f]{12}\)$/);
      } else {
        return new RandExp(/^[0-9A-Fa-f]{8}-(?:[0-9A-Fa-f]{4}-){3}[0-9A-Fa-f]{12}$/);
      }
    } else {
      if (value.includes('{')) {
        return new RandExp(/^\{[0-9A-Fa-f]{8}(?:[0-9A-Fa-f]{4}){3}[0-9A-Fa-f]{12}\}$/);
      } else if (value.includes('(')) {
        return new RandExp(/^\([0-9A-Fa-f]{8}(?:[0-9A-Fa-f]{4}){3}[0-9A-Fa-f]{12}\)$/);
      } else {
        return new RandExp(/^[0-9A-Fa-f]{8}(?:[0-9A-Fa-f]{4}){3}[0-9A-Fa-f]{12}$/);
      }
    }
  } else if (regexpMac.test(value)) {
    if (value.includes(':')) {
      return new RandExp(/^([0-9A-Fa-f]{2}:){5}([0-9A-Fa-f]{2})$/);
    } else if (value.includes('-')) {
      return new RandExp(/^([0-9A-Fa-f]{2}-){5}([0-9A-Fa-f]{2})$/);
    }
  }
  return undefined;
}