import { PropsWithChildren, ReactNode } from 'react';

import {
  Tooltip as ArcoTooltip,
} from '@arco-design/web-react';

import { isArray } from '../utils/is';
import styles from './style/index.module.less';


export interface TooltipProps {
  contents: string | string[]
}

/** 文字气泡提示组件内容. */
export function TooltipContents(props: TooltipProps) {
  const contents = isArray(props.contents)
    ? props.contents
    : [props.contents];

  return (
    <>
      {(contents as []).map((v, i) => (
        <p key={i} className={styles.content}>{v}</p>
      ))}
    </>
  );
}

/** 文字气泡提示组件, 可以接收子组件. */
export function Tooltip(props: TooltipProps & PropsWithChildren) {
  const { contents, ...rest } = props;

  return (
    <ArcoTooltip
      content={(
        TooltipContents({ contents })
      )}
      {...rest}
    />
  );
}

export interface TooltipIconProps {
  icon: ReactNode,
  contents: string | string[],
}

/** 文字气泡提示图标. */
export function TooltipIcon(props: TooltipIconProps) {
  const { icon, contents } = props;

  return (
    <Tooltip contents={contents}>
      {icon}
    </Tooltip>
  );
}
