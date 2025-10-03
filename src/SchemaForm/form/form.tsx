import { PropsWithChildren, ReactNode, useEffect, useRef } from 'react';
import { useLocalStorage } from 'usehooks-ts';

import {
  Form,
  Grid,
  Input,
  InputNumber,
  RulesProps,
  Select,
  Skeleton,
  Slider,
  Switch,
} from '@arco-design/web-react';
import {
  IconEmpty,
  IconPlus,
} from '@arco-design/web-react/icon';

import IconButton from '../../IconButton';
import { Tooltip } from '../../Tooltip';
import { isArray } from '../../utils/is';
import { valueOf } from '../../utils/valueOf';
import styles from '../style/index.module.less';
import { defOf, getPath, refName } from '../util';
import FormItemWrapper, { type FormItemWrapperProps } from './item';
import {
  type FormOptions,
  type NormalizedFormOptions,
  normalizeFormOptions,
} from './option';


function FormListWrapper(props: {
  /** 对于顶级表项, 此参数无效. */
  path: string,
  /** 对于顶级表项和数组子项, 此参数无效. */
  name: string,
  subSchema: any,
  required: string[],
  options: NormalizedFormOptions,

  wprops: FormItemWrapperProps & PropsWithChildren,
}) {
  const {
    path,
    subSchema,
    required,
    options,

    wprops,
  } = props;
  const {
    customSchema,
    getGridRowProps,
    getFormListItemAddDefaultValue,
    showFormListAddBtn, disableFormListAddBtn, formListAddText,
  } = options;

  const formItemRef = useRef();
  // 表项宽度, 列表为空时, 用于设置添加按钮水平位置.
  const [width, setWidth] = useLocalStorage(`${path}.width`, 0);
  useEffect(() => {
    if (formItemRef?.current) {
      const newWidth = (formItemRef?.current as any)?.offsetWidth;
      // 注意: 如果新表项宽度是 0 就什么也不做, 防止添加按钮左右跳动.
      if (newWidth) {
        setWidth(newWidth);
      }
    }
  }, [formItemRef]);

  return (
    <FormItemWrapper key={path} {...wprops} ref={formItemRef}>
      <Form.List field={path}>
        {(fields, { add, remove, move }) => {
          return (
            <Grid.Row
              // 顶级表项和简单表项左边不需要缩进.
              style={path && { paddingLeft: '1em' }}
              {...getGridRowProps(wprops)}
            >
              {fields.length ? (
                fields.map(({ field, key }, index) => {
                  const itemSchema = subSchema.items;
                  const genedRules: RulesProps<any>[] = [];
                  // 如果元素类型为字符串, 不能为空.
                  if (itemSchema.type == 'string') {
                    genedRules.push({ required: true });
                  }
                  // 支持校验数组子项.
                  if (itemSchema.type == 'string' && 'pattern' in subSchema.items) {
                    genedRules.push({ match: new RegExp(subSchema.items.pattern) });;
                  }

                  const s = customSchema(field, '', itemSchema);
                  return createFormItem(
                    field,
                    '',
                    index, fields.length, { remove, move, add },
                    s,
                    required,
                    genedRules,
                    options,
                  );
                })
              ) : showFormListAddBtn(wprops) && (
                // 添加按钮.
                <Tooltip contents={formListAddText}>
                  <IconButton
                    disabled={disableFormListAddBtn(wprops)}
                    style={{ marginLeft: width / 3 }}
                    className={styles['form-item-btn']}
                    bordered={false}
                    transparent
                    icon={<IconPlus className={styles.icon} />}
                    onClick={() => add(getFormListItemAddDefaultValue(wprops))}
                  />
                </Tooltip>
              )}
            </Grid.Row>
          );
        }}
      </Form.List>
    </FormItemWrapper>
  );
}

/** 根据校验数据自动生成 React arco-design 表项. */
export function createFormItem(
  /** 对于顶级表项, 此参数无效. */
  path: undefined | string,
  /** 对于顶级表项和数组子项, 此参数无效. */
  name: undefined | string,
  /** 仅数组子项有效. */
  listIndex: undefined | number,
  /** 数组长度. */
  listLength: undefined | number,
  /** 仅数组子项有效. */
  listOperation: undefined | {
    remove?: (index: number) => void;
    move?: (fromIndex: number, toIndex: number) => void;
    add?: (defaultValue?: any, index?: number) => void;
  },
  subSchema: any,
  required: string[],
  genedRules: RulesProps<any>[],
  options: NormalizedFormOptions,
) {
  if (typeof subSchema == 'string') {
    subSchema = JSON.parse(subSchema);
  }
  const {
    schema, customDefss, customSchema, customCreate,
    getGridRowProps,
    formProps,
    getInputFieldProps, getInputNumberFieldProps,
    getSelectFieldProps,
    getSliderFieldProps,
    getSkeletonFieldProps,
    getSwitchFieldProps,
  } = options;
  // 例如:
  // "push": {
  //   "$ref": "#/$defs/Push"
  // }
  if ('$ref' in subSchema) {
    // 查询引用.
    subSchema = defOf([schema?.['$defs'], ...customDefss], subSchema?.['$ref']);
    // 使用新的 required.
    required = subSchema?.required || [];
  }

  const wprops: FormItemWrapperProps = {
    path, name,
    listIndex, listLength, listOperation,
    subSchema,
    required,
    genedProps: { rules: genedRules },
    options,
  };
  if (required.includes(name)) {
    wprops.genedProps.rules.push({ required: true });
  }

  // 创建自定义表项.
  var customItem = customCreate(wprops);
  if (customItem) {
    return customItem;
  }

  // 自动生成表项.
  if (subSchema?.type == 'object') {
    if ('properties' in subSchema) {
      // 复杂的字典类型, 参考 https://arco.design/react/components/form#%E5%A4%8D%E6%9D%82%E7%B1%BB%E5%9E%8B%E7%9A%84%E6%95%B0%E6%8D%AE
      wprops.nested = true;
      // 自动使用垂直布局, 避免表项水平缩进太多.
      wprops.genedProps.layout = 'vertical';
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Grid.Row
            // 顶级表项和简单表项左边不需要缩进.
            style={path && { paddingLeft: '1em' }}
            {...getGridRowProps(wprops)}
          >
            {Object.keys(subSchema?.properties || {}).map(k => {
              const s = customSchema(getPath(path, k), k, subSchema?.properties[k]);
              return createFormItem(
                getPath(path, k),
                k,
                undefined, undefined, undefined,
                s,
                subSchema?.required || [],
                [],
                options,
              );
            })}
          </Grid.Row>
        </FormItemWrapper>
      );
    } else if ('additionalProperties' in subSchema) {
      // 复杂的字典类型, 存储指定类型的值.
      wprops.nested = true;
      // 自动使用垂直布局, 避免表项水平缩进太多.
      wprops.genedProps.layout = 'vertical';
      const valueName = refName(subSchema.additionalProperties['$ref']);
      const valueSchema = defOf([schema?.['$defs'], ...customDefss], subSchema.additionalProperties['$ref']);
      const mapObj = valueOf(formProps.initialValues, path);
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Grid.Row
            // 顶级表项和简单表项左边不需要缩进.
            style={path && { paddingLeft: '1em' }}
            {...getGridRowProps(wprops)}
          >
            {Object.keys(mapObj).map(k => {
              const s = customSchema(getPath(path, k), valueName, valueSchema);
              return createFormItem(
                getPath(path, k),
                valueName,
                undefined, undefined, undefined,
                s,
                s?.required || [],
                [],
                options,
              );
            })}
          </Grid.Row>
        </FormItemWrapper>
      );
    }
  } else if (subSchema?.type == 'array') {
    // 复杂的数组类型.
    wprops.nested = true;
    // 自动使用垂直布局, 避免表项水平缩进太多.
    wprops.genedProps.layout = 'vertical';
    return (
      <FormListWrapper
        key={path}
        path={path}
        name={name}
        subSchema={subSchema}
        required={required}
        options={options}
        wprops={wprops}
      />
    );
  } else if (subSchema?.type == 'boolean') {
    wprops.genedProps.triggerPropName = 'checked';
    return (
      <FormItemWrapper key={path} {...wprops}>
        <Switch {...getSwitchFieldProps(wprops)} />
      </FormItemWrapper>
    );
  } else if (subSchema?.type == 'integer') {
    if (subSchema.enum) {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Select {...getSelectFieldProps(wprops)} />
        </FormItemWrapper>
      );
    } if ('minimum' in subSchema && 'maximum' in subSchema) {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Slider {...getSliderFieldProps(wprops)} />
        </FormItemWrapper >
      );
    } else {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <InputNumber {...getInputNumberFieldProps(wprops)} />
        </FormItemWrapper >
      );
    }
  } else if (subSchema?.type == 'number') {
    if (subSchema.enum) {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Select {...getSelectFieldProps(wprops)} />
        </FormItemWrapper>
      );
    } else if ('minimum' in subSchema && 'maximum' in subSchema) {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Slider {...getSliderFieldProps(wprops)} />
        </FormItemWrapper >
      );
    } else {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <InputNumber {...getInputNumberFieldProps(wprops)} />
        </FormItemWrapper >
      );
    }
  } else if (subSchema?.type == 'string') {
    if (subSchema.enum) {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Select {...getSelectFieldProps(wprops)} />
        </FormItemWrapper>
      );
    } else {
      return (
        <FormItemWrapper key={path} {...wprops}>
          <Input {...getInputFieldProps(wprops)} />
        </FormItemWrapper>
      );
    }
  } else {
    // 默认返回空项.
    return (
      <FormItemWrapper key={path} {...wprops}>
        <Skeleton {...getSkeletonFieldProps(wprops)} />
      </FormItemWrapper>
    );
  }
}

/** 根据校验数据动态创建 React arco-design 表单. */
export function createForm(
  options: FormOptions,
  ref?: any,
): ReactNode {
  const normalizedOptions = normalizeFormOptions(options);
  // 统计表项数量.
  const oldCustomCreate = normalizedOptions.customCreate;
  var itemsCount = 0;
  normalizedOptions.customCreate = wprops => {
    itemsCount++;
    return oldCustomCreate(wprops);
  };

  const {
    schema, customSchema,
    formProps,
    getGridRowProps,
  } = normalizedOptions;

  const countChildren = node => {
    var res = 0;
    if (isArray(node?.props?.children)) {
      (node?.props?.children as any[]).forEach(child => {
        console.log('  found child:', child);
        res += countChildren(child);
      });
      res += node?.props?.children?.length || 0;
    }
    return res;
  }

  const s = customSchema(undefined, undefined, schema);
  // 创建顶级表项.
  const topItem = createFormItem(
    undefined,
    undefined,
    undefined, undefined, undefined,
    s,
    s.required || [],
    [],
    normalizedOptions,
  );
  return (
    <Form {...formProps} ref={ref}>
      <Grid.Row
        {...getGridRowProps({ nested: true, subSchema: schema } as FormItemWrapperProps)}
      >
        {itemsCount > 1 ? topItem : (
          // 如果表单为空, 显示空图标.
          <div className={styles.empty}>
            <IconEmpty className={styles.icon} />
          </div>
        )}
      </Grid.Row>
    </Form>
  );
}
