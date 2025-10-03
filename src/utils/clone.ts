import { cloneElement, isValidElement, ReactNode } from 'react';

import { isArray } from './is';


export function cloneReactNode(v: ReactNode): any {
  if (isArray(v)) {
    return (v as ReactNode[]).map(node => cloneReactNode(node));
  } else if (isValidElement(v)) {
    return cloneElement(v);
  } else {
    return v;
  }
}