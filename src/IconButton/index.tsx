import cs from 'classnames';
import { forwardRef } from 'react';

import { Button, ButtonProps } from '@arco-design/web-react';

import styles from './style/index.module.less';


export interface IconButtonProps extends ButtonProps {
  /** true 显示边框, 默认不显示. */
  bordered?: boolean;
  /** true 表示透明, 默认不. */
  transparent?: boolean;
}

function IconButton(props: IconButtonProps, ref) {
  const { bordered = true, transparent = false, className, ...rest } = props;

  return (
    <Button
      ref={ref}
      shape='circle'
      type='secondary'
      className={cs(styles.btn, className)}
      data-bordered={bordered}
      data-transparent={transparent}
      {...rest}
    />
  );
}

export default forwardRef(IconButton);
