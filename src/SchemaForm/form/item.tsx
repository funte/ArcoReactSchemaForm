import equal from 'deep-equal';
import randomColor from 'randomcolor';
import {
  PropsWithChildren,
  ReactNode,
  forwardRef,
} from 'react';

import {
  Form,
  FormItemProps,
  Grid,
  Space,
  Upload,
} from '@arco-design/web-react';
import {
  IconArrowDown,
  IconArrowUp,
  IconDelete,
  IconDice,
  IconFile,
  IconPlus,
  IconRefresh,
} from '@arco-design/web-react/icon';

import IconButton from '../../IconButton';
import { Tooltip, TooltipContents } from '../../Tooltip';
import { cloneReactNode } from '../../utils/clone';
import { isStringArray } from '../../utils/is';
import { valueOf } from '../../utils/valueOf';
import styles from '../style/index.module.less';
import { getRandExp } from '../util';
import { type NormalizedFormOptions } from './option';


export interface FormItemWrapperProps {
  path: undefined | string,
  name: undefined | string,
  listIndex: undefined | number,
  listLength: undefined | number,
  listOperation: undefined | {
    remove?: (index: number) => void;
    move?: (fromIndex: number, toIndex: number) => void;
    add?: (defaultValue?: any, index?: number) => void;
  },
  subSchema: any,
  required: string[],
  /** true 表示复杂类型表项. */
  nested?: boolean,
  /** 自动生成的表项属性, 优先级低于用户定义的表项属性. */
  genedProps: FormItemProps,
  options: NormalizedFormOptions,
}

function FormItemWrapper(
  wprops: FormItemWrapperProps & PropsWithChildren,
  ref,
) {
  const {
    path,
    listIndex, listLength, listOperation,
    subSchema, nested = false,
    genedProps,
    options,
    children: genedChildren,
  } = wprops;
  // true 表示顶级表项.
  const isRoot = path == null || path == undefined;
  const {
    getGridColProps,
    formProps,
    getFormItemProps,
    getFormItemDefaultValue,
    getFormListItemAddDefaultValue,
    showFormItemResetBtn, disableFormItemResetBtn, formItemResetText,
    showFormItemFileBtn, disableFormItemFileBtn, formItemFileText,
    showFormItemRandomBtn, disableFormItemRandomBtn, formItemRandomText,
    showFormListRemoveBtn, disableFormListRemoveBtn, formListRemoveText,
    showFormListMoveBtn, disableFormListMoveBtn, formListMoveForwardText, formListMoveBackwardText,
    showFormListAddBtn, disableFormListAddBtn, formListAddText,
    beforeRenderFormItem,
    devFormItemRandomColor,
  } = options;

  // 自动生成的表项属性, 优先级低于用户定义的表项属性, 合并时自动生成的属性会被用户定义的属性覆盖.
  const {
    style: genedStyle = {},
    rules: genedRules = [],
    ...restGenedProps
  } = genedProps;
  // 自动生成 style.
  if (nested) {
    // 注意: 底部外边距默认 20px, 如果是复杂类型就设置为 0, 避免嵌套导致表项底部空间太大.
    genedStyle.marginBottom = 0;
  }
  if (devFormItemRandomColor) {
    genedStyle.backgroundColor = randomColor({
      luminosity: 'dark',
      format: 'rgba',
      alpha: 0.5,
    });
  }
  if (!isRoot) {
    // 根据校验数据自动生成校验规则.
    if ('minLength' in subSchema) {
      genedRules.push({ minLength: subSchema.minLength });
    }
    if ('maxLength' in subSchema) {
      genedRules.push({ maxLength: subSchema.maxLength });
    }
    if ('minimum' in subSchema) {
      genedRules.push({ min: subSchema.minimum });
    }
    if ('maximum' in subSchema) {
      genedRules.push({ max: subSchema.maximum });
    }
    if ('pattern' in subSchema) {
      genedRules.push({ match: new RegExp(subSchema.pattern) });
    }
    // 数组元素不能重复.
    if (subSchema.type == 'array' && 'uniqueItems' in subSchema) {
      genedRules.push({
        validator: (value, cb) => {
          if (new Set(value).size != value.length) {
            return cb('元素不能重复');
          } else {
            return cb();
          }
        },
      });
    }
  }

  const {
    style: userStyle = {},
    rules: userRules = [],
    ...restUserProps
  } = getFormItemProps(wprops) || {};
  // 合成表项属性.
  const props = {
    ref,
    field: path,
    style: { ...genedStyle, ...userStyle },
    rules: [...genedRules, ...userRules],
    ...{ ...restGenedProps, children: genedChildren, ...restUserProps },
  } as FormItemProps;

  if (!isRoot) {
    const value = valueOf(formProps.initialValues, path);
    const defaultValue = getFormItemDefaultValue(wprops);
    // true 表示标签文本无效.
    const noLabel = props.label == null || props.label == undefined
      || props.label == '';
    // true 表示显示标签.
    const showLabel = !noLabel || nested;

    // 后缀按钮.
    const btns: ReactNode[] = [];
    // 重置按钮.
    if (showFormItemResetBtn(wprops)
      && defaultValue != null && defaultValue != undefined
    ) {
      btns.push(
        <Tooltip key='reset' contents={formItemResetText} >
          <IconButton
            disabled={(() => {
              if (formProps.form) {
                const value = formProps.form.getFieldValue(path);
                return equal(value, defaultValue);
              }
              return false;
            })() || disableFormItemResetBtn(wprops)}
            className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
            bordered={false}
            transparent
            icon={<IconRefresh className={styles['reset-icon']} />}
            onClick={e => {
              e.preventDefault();
              if (formProps.form) {
                const value = formProps.form.getFieldValue(path);
                if (!equal(value, defaultValue)) {
                  formProps.form.setFieldValue(path, defaultValue);
                }
              }
            }}
          />
        </Tooltip>
      );
    }
    // 文件按钮.
    if (subSchema?.type == 'string' && showFormItemFileBtn(wprops)) {
      btns.push(
        <Tooltip key='file' contents={formItemFileText}>
          <Upload disabled={disableFormItemFileBtn(wprops)} beforeUpload={file => {
            if (formProps.form) {
              formProps.form.setFieldValue(path, file.name);
            }
            // 总是返回 false, 拦截选中的文件.
            return false;
          }}>
            <IconButton
              disabled={disableFormItemFileBtn(wprops)}
              className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
              bordered={false}
              transparent
              icon={<IconFile className={styles.icon} />}
            />
          </Upload>
        </Tooltip>
      );
    }
    // 随机按钮.
    const patternExp = getRandExp(subSchema.pattern, value);
    if (patternExp && showFormItemRandomBtn(wprops)) {
      btns.push(
        <Tooltip key='random' contents={formItemRandomText} >
          <IconButton
            disabled={disableFormItemRandomBtn(wprops)}
            className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
            bordered={false}
            transparent
            icon={<IconDice className={styles.icon} />}
            onClick={e => {
              e.preventDefault();
              if (formProps.form) {
                formProps.form.setFieldValue(path, patternExp.gen());
              }
            }}
          />
        </Tooltip>
      );
    }
    // 删除按钮, 仅对数组子项有效.
    if (listOperation?.remove && listIndex >= 0
      && showFormListRemoveBtn(wprops)
    ) {
      btns.push(
        <Tooltip key='remove' contents={formListRemoveText}>
          <IconButton
            disabled={disableFormListRemoveBtn(wprops)}
            className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
            bordered={false}
            transparent
            icon={<IconDelete className={styles.icon} />}
            onClick={() => listOperation?.remove(listIndex)}
          />
        </Tooltip>
      );
    }
    // 移动按钮, 仅对数组子项有效.
    if (listOperation?.move && listIndex >= 0
      && showFormListMoveBtn(wprops)
    ) {
      btns.push(
        <Tooltip key='move' contents={listIndex > 0 ? formListMoveForwardText : formListMoveBackwardText} >
          <IconButton
            disabled={disableFormListMoveBtn(wprops)}
            className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
            bordered={false}
            transparent
            icon={
              listIndex > 0
                ? <IconArrowUp className={styles.icon} />
                : <IconArrowDown className={styles.icon} />
            }
            onClick={() => listOperation?.move(listIndex, listIndex > 0 ? listIndex - 1 : listIndex + 1)}
          />
        </Tooltip >
      );
    }
    // 添加按钮, 仅对数组最后子项有效.
    if (listOperation?.add && listIndex >= 0 && listIndex == (listLength - 1)
      && showFormListAddBtn(wprops)
    ) {
      btns.push(
        <Tooltip key='add' contents={formListAddText} >
          <IconButton
            disabled={disableFormListAddBtn(wprops)}
            className={showLabel ? styles['form-label-btn'] : styles['form-item-btn']}
            bordered={false}
            transparent
            icon={<IconPlus className={styles.icon} />}
            onClick={() => listOperation?.add(getFormListItemAddDefaultValue(wprops))}
          />
        </Tooltip>
      );
    }

    if (showLabel) {
      // 重新构造标签元素, 并添加按钮.
      if (!noLabel || btns.length > 0) {
        props.label = (
          <Space className={styles['form-label']} size='mini'>
            {!noLabel && (
              <div style={{ marginRight: '4px' }}>
                {cloneReactNode(props.label)}
              </div>
            )}
            {btns.length > 0 && <Space size='mini'>{btns}</Space>}
          </Space>
        );
      }

      // 如果显示标签, 重新构造提示图标.
      if (props.tooltip != undefined && props.tooltip != null) {
        if (['string', 'number', 'boolean'].includes(typeof props.tooltip)) {
          if (props.tooltip != '') {
            props.tooltip = (<TooltipContents contents={`${props.tooltip}`} />);
          }
        } else if (isStringArray) {
          props.tooltip = (<TooltipContents contents={props.tooltip as string[]} />);
        }
      }
    }

    beforeRenderFormItem(wprops, props);
    // true 表示需要手动管理后缀按钮.
    const manualBtns = !showLabel && btns.length > 0;
    if (manualBtns) {
      return (
        <Grid.Col key={path} {...getGridColProps(wprops)}>
          <Space size='mini' className={styles['form-item']}>
            <Form.Item {...props} />
            {btns}
          </Space>
        </Grid.Col>
      );
    } else {
      return (
        <Grid.Col key={path} {...getGridColProps(wprops)}>
          <Form.Item {...props} />
        </Grid.Col>
      );
    }
  } else {
    beforeRenderFormItem(wprops, props);
    // 顶级表项不显示标签, 不显示后缀.
    return (
      <Grid.Col key={path} {...getGridColProps(wprops)}>
        <Form.Item {...props} />
      </Grid.Col>
    );
  }
}

export default forwardRef(FormItemWrapper);
