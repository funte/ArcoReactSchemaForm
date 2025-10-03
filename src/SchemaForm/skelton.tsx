import equal from 'deep-equal';
import randomColor from 'randomcolor';
import { PropsWithChildren } from 'react';

import {
  ColProps,
  Form,
  FormItemProps,
  FormProps,
  Grid,
  RowProps,
  Skeleton,
  SkeletonProps,
} from '@arco-design/web-react';

import { defOf, getPath } from './util';


export interface SkeletonOptions {
  schema: any | string,
  defss?: any[],

  /** 查询表项 RowProps, 默认 gutter 为 { xs: 8, sm: 16, md: 24}. */
  getGridRowProps?: (wprops: SkeletonItemWrapperProps) => RowProps,
  /** 查询表项 ColProps, 默认 span 为 24, 独占一行. */
  getGridColProps?: (wprops: SkeletonItemWrapperProps) => ColProps,

  /** 表单属性. */
  formProps?: FormProps,

  /** 查询表项属性. */
  getFormItemProps?: (wprops: SkeletonItemWrapperProps) => FormItemProps,
  /** 渲染表项之前调用. */
  beforeRenderSkeletonItem?: (wprops: SkeletonItemWrapperProps, props: FormItemProps) => void,

  /** 查询叶子骨架属性. */
  getSkeletonFieldProps?: (wprops: SkeletonItemWrapperProps) => SkeletonProps,

  /** 调试功能: 开启后, 表项显示随机颜色, 默认关闭. */
  devFormItemRandomColor?: boolean,
}

export interface NormalizedSkeletonOptions {
  schema: any,
  defss: any[],

  getGridRowProps: (wprops: SkeletonItemWrapperProps) => RowProps,
  getGridColProps: (wprops: SkeletonItemWrapperProps) => ColProps,

  formProps: FormProps,

  getFormItemProps: (wprops: SkeletonItemWrapperProps) => FormItemProps,
  beforeRenderSkeletonItem: (wprops: SkeletonItemWrapperProps, props: FormItemProps) => void,

  getSkeletonFieldProps: (wprops: SkeletonItemWrapperProps) => SkeletonProps,

  devFormItemRandomColor: boolean,
}

export function normalizeSkeletonOptions(options: SkeletonOptions) {
  const o = {} as NormalizedSkeletonOptions;

  o.schema = options.schema;
  if (typeof o.schema == 'string') {
    o.schema = JSON.parse(o.schema);
  }
  o.defss = options.defss || [];
  // 手动添加 defs.
  if (o.schema?.['$defs']) {
    var isAdded = false;
    for (const defs of o.defss) {
      if (equal(defs, o.schema?.['$defs'])) {
        isAdded = true;
        break;
      }
    }
    if (!isAdded) {
      o.defss.push(o.schema?.['$defs']);
    }
  }

  o.getGridRowProps = wprops => {
    const props = options?.getGridRowProps?.(wprops) || {};
    if (props.gutter == null || props.gutter == undefined) {
      props.gutter = { xs: 8, sm: 16, md: 24 };
    }
    return props;
  };
  o.getGridColProps = wprops => {
    const props = options?.getGridColProps?.(wprops) || {};
    if (props.span == null || props.span == undefined) {
      props.span = 24;
    }
    return props;
  };

  o.formProps = {
    size: 'mini',
    ...options?.formProps,
  };
  if (!o.formProps.initialValues) {
    o.formProps.initialValues = {};
  }

  o.getFormItemProps = wprops => options?.getFormItemProps?.(wprops) || {};
  o.beforeRenderSkeletonItem = (wprops, props) => options?.beforeRenderSkeletonItem?.(wprops, props);

  o.getSkeletonFieldProps = wprops => ({
    text: { rows: 1 },
    animation: true,
    ...options?.getSkeletonFieldProps?.(wprops),
  });

  o.devFormItemRandomColor = options?.devFormItemRandomColor;
  if (o.devFormItemRandomColor == null || o.devFormItemRandomColor == undefined) {
    o.devFormItemRandomColor = false;
  }

  return o;
}

interface SkeletonItemWrapperProps {
  path: string,
  name: string,
  subSchema: any,
  /** true 表示复杂类型表项. */
  nested?: boolean,
  /** 自动生成的表项属性, 优先级高于用户定义的表项属性. */
  genedProps: FormItemProps,
  options: NormalizedSkeletonOptions,
}

function SkeletonItemWrapper(
  wprops: SkeletonItemWrapperProps & PropsWithChildren,
) {
  const {
    path,
    subSchema,
    nested = false,
    genedProps,
    options,
    children: genedChildren,
  } = wprops;
  const {
    getGridColProps,
    getFormItemProps,
    beforeRenderSkeletonItem,
    devFormItemRandomColor,
  } = options;

  // 自动生成的表项属性, 优先级低于用户定义的表项属性, 合并时自动生成的属性会被用户定义的属性覆盖.
  const {
    style: genedStyle = {},
    ...restGenedProps
  } = genedProps;
  // 自动生成 style.
  if (nested && subSchema?.type != 'array') {
    // 注意: 底部外边距默认 20px, 如果是复杂类型就设置为 0, 避免嵌套导致表项底部空间太大.
    // 注意: 因为数组表项不显示子项, 所以数组表项使用默认底部外边距.
    genedStyle.marginBottom = 0;
  }
  if (devFormItemRandomColor) {
    genedStyle.backgroundColor = randomColor({
      luminosity: 'dark',
      format: 'rgba',
      alpha: 0.5,
    });
  }

  const {
    style: userStyle = {},
    ...restUserProps
  } = getFormItemProps(wprops) || {};
  // 合成表项属性.
  const props = {
    field: path,
    style: { ...genedStyle, ...userStyle },
    ...{ ...restGenedProps, children: genedChildren, ...restUserProps },
  } as FormItemProps;

  beforeRenderSkeletonItem(wprops, props);
  // 顶级表项不显示标签, 不显示后缀.
  return (
    <Grid.Col key={path} {...getGridColProps(wprops)}>
      <Form.Item {...props} />
    </Grid.Col>
  );
}

/** 根据校验数据动态创建 React arco-design 表单骨架. */
export function createSkeleton(options: SkeletonOptions) {
  const normalizedOptions = normalizeSkeletonOptions(options);
  const {
    schema, defss,
    formProps,
    getGridRowProps,
    getSkeletonFieldProps,
  } = normalizedOptions;

  const createSkeletonItem = (
    /** 对于顶级表项, 此参数无效. */
    path: undefined | string,
    /** 对于顶级表项和数组子项, 此参数无效. */
    name: undefined | string,
    subSchema: any,
  ) => {
    // 例如:
    // "push": {
    //   "$ref": "#/$defs/Push"
    // }
    if ('$ref' in subSchema) {
      // 查询引用.
      subSchema = defOf(defss, subSchema?.['$ref']);
    }

    const wprops: SkeletonItemWrapperProps = {
      path, name,
      subSchema,
      genedProps: {},
      options: normalizedOptions,
    };
    if (subSchema.type == 'object') {
      if ('properties' in subSchema) {
        // 复杂的字典类型, 参考 https://arco.design/react/components/form#%E5%A4%8D%E6%9D%82%E7%B1%BB%E5%9E%8B%E7%9A%84%E6%95%B0%E6%8D%AE
        wprops.nested = true;
        // 自动使用垂直布局, 避免表项水平缩进太多.
        wprops.genedProps.layout = 'vertical';
        return (
          <SkeletonItemWrapper key={path} {...wprops}>
            <Grid.Row
              // 顶级表项和简单表项左边不需要缩进.
              style={path && { paddingLeft: '1em' }}
              {...getGridRowProps(wprops)}
            >
              {Object.keys(subSchema?.properties || {})
                .map(k => createSkeletonItem(
                  getPath(path, k),
                  k,
                  subSchema?.properties[k],
                ))}
            </Grid.Row>
          </SkeletonItemWrapper>
        );
      }
    } else if (subSchema?.type == 'array') {
      // 复杂的数组类型.
      wprops.nested = true;
      // 自动使用垂直布局, 避免表项水平缩进太多.
      wprops.genedProps.layout = 'vertical';
      // 默认返回空项.
      return (
        <SkeletonItemWrapper key={path} {...wprops}>
          <Skeleton {...getSkeletonFieldProps(wprops)} />
        </SkeletonItemWrapper>
      );
    } else {
      // 默认返回空项.
      return (
        <SkeletonItemWrapper key={path} {...wprops}>
          <Skeleton {...getSkeletonFieldProps(wprops)} />
        </SkeletonItemWrapper>
      );
    }
  }

  return (
    <Form {...formProps}>
      <Grid.Row
        {...getGridRowProps({
          nested: true,
          subSchema: schema,
        } as SkeletonItemWrapperProps)}
      >
        {createSkeletonItem(
          undefined,
          undefined,
          schema,
        )}
      </Grid.Row>
    </Form>
  );
}
