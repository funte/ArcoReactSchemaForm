
export function isArray(val: any): boolean {
  return Object.prototype.toString.call(val) === '[object Array]';
}

export function isString(val: any): boolean {
  return Object.prototype.toString.call(val) === '[object String]';
}

export function isStringArray(val: any): boolean {
  try {
    if (!isArray(val)) { return false; }
    for (const e of val) {
      if (!isString(e)) { return false; }
    }
    return true;
  } catch (e) {
    return false;
  }
}
