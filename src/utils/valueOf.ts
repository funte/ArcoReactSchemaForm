/** 
 * 嵌套获取对象属性, 支持数组元素.  
 * @see https://stackoverflow.com/a/8817473.
 * ```
 * // 下列代码将打印 2:
 * const m = { a: { b: [1, 2, 3, 4] } };
 * console.log(valueOf(m, 'a.b[1]'));
 * ```
*/
export function valueOf(obj, path: string | string[]) {
  if (obj == null || obj == undefined) {
    return undefined;
  }
  if (!path) {
    return obj;
  }
  if (typeof path == 'string') {
    path = path.split('.');
  }
  for (const k of path) {
    if (k) {
      const regex = /^([a-z,A-Z,0-9]*)\[([0-9]*)\]$/;
      // 如果是数组元素.
      if (regex.test(k)) {
        const m = regex.exec(k);
        if (m) {
          const k = m[1];
          const i = m[2];
          obj = obj?.[k]?.[Number(i)]
        }
      } else {
        obj = obj?.[k];
      }
      if (obj == null || obj == undefined) {
        return undefined;
      }
    }
  };
  return obj;
};