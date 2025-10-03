import { type ReactNode } from 'react';

import {
  ColProps,
  FormItemProps,
  FormProps,
  InputNumberProps,
  InputProps,
  RowProps,
  Select,
  SelectProps,
  SliderProps,
  SkeletonProps,
  SwitchProps,
} from '@arco-design/web-react';

import { isArray } from '../../utils/is';
import { type FormItemWrapperProps } from './item';


export interface FormOptions {
  schema: any | string,
  /** 自定义表项 schema, 默认返回原 schema. */
  customSchema?: (path: string, name: string, schema: any) => any,
  /** 自定义创建表项. */
  customCreate?: (wprops: FormItemWrapperProps) => undefined | ReactNode,

  /** 查询表项 RowProps, 默认 gutter 为 { xs: 8, sm: 16, md: 24}. */
  getGridRowProps?: (wprops: FormItemWrapperProps) => RowProps,
  /** 查询表项 ColProps, 默认 span 为 24, 独占一行. */
  getGridColProps?: (wprops: FormItemWrapperProps) => ColProps,

  /** 表单属性. */
  formProps?: FormProps,

  /** 查询表项属性. */
  getFormItemProps?: (wprops: FormItemWrapperProps) => FormItemProps,
  /** 查询表项默认值, 默认解析并使用 props.subSchema.default. 如果返回值无效, 不显示表项重置按钮. 如果返回值与当前值相同, 禁用表项重置按钮. */
  getFormItemDefaultValue?: (wprops: FormItemWrapperProps) => undefined | any,
  /** 查询新添加数组元素默认值. 如果返回值无效, 使用 false, 0, 空字符串等默认值. */
  getFormListItemAddDefaultValue?: (wprops: FormItemWrapperProps) => undefined | any,
  /** 查询是否显示重置按钮, 默认显示. */
  showFormItemResetBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用重置按钮, 默认不. */
  disableFormItemResetBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 重置按钮文本. */
  formItemResetText?: string,
  /** 查询是否显示文件按钮, 默认不显示, 仅对叶子表项输入框有效. */
  showFormItemFileBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用文件按钮, 默认不. */
  disableFormItemFileBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 文件按钮文本. */
  formItemFileText?: string,
  /** 查询是否显示随机按钮, 默认显示. */
  showFormItemRandomBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用随机按钮, 默认不. */
  disableFormItemRandomBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 随机按钮文本. */
  formItemRandomText?: string,
  /** 查询是否显示数组删除按钮, 默认显示. */
  showFormListRemoveBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用数组删除按钮, 默认不. */
  disableFormListRemoveBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 数组删除按钮文本. */
  formListRemoveText?: string,
  /** 查询是否显示数组移动按钮, 默认显示. */
  showFormListMoveBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用数组移动按钮, 默认不. */
  disableFormListMoveBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 数组向前移动按钮文本. */
  formListMoveForwardText?: string,
  /** 数组向后移动按钮文本. */
  formListMoveBackwardText?: string,
  /** 查询是否显示数组添加按钮, 默认显示. */
  showFormListAddBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 查询是否禁用数组添加按钮, 默认不. */
  disableFormListAddBtn?: (wprops: FormItemWrapperProps) => boolean,
  /** 数组移添加钮文本. */
  formListAddText?: string,
  /** 渲染表项之前调用. */
  beforeRenderFormItem?: (wprops: FormItemWrapperProps, props: FormItemProps) => void,

  /** 查询叶子表项输入框属性. */
  getInputFieldProps?: (wprops: FormItemWrapperProps) => InputProps,
  /** 查询叶子表项数字输入框属性. */
  getInputNumberFieldProps?: (wprops: FormItemWrapperProps) => InputNumberProps;
  /** 查询叶子表项选择器属性. */
  getSelectFieldProps?: (wprops: FormItemWrapperProps) => SelectProps,
  /** 查询叶子表项滑动输入条属性. */
  getSliderFieldProps?: (wprops: FormItemWrapperProps) => SliderProps,
  /** 查询叶子骨架属性. */
  getSkeletonFieldProps?: (wprops: FormItemWrapperProps) => SkeletonProps,
  /** 查询叶子表项开关属性. */
  getSwitchFieldProps?: (wprops: FormItemWrapperProps) => SwitchProps,

  /** 调试功能: 开启后, 表项显示随机颜色, 默认关闭. */
  devFormItemRandomColor?: boolean,
}

export interface NormalizedFormOptions {
  schema: any,
  customDefss: any[],
  customSchema: (path: undefined | string, name: undefined | string, schema: any) => any,
  customCreate: (wprops: FormItemWrapperProps) => ReactNode,

  getGridRowProps: (wprops: FormItemWrapperProps) => RowProps,
  getGridColProps: (wprops: FormItemWrapperProps) => ColProps,

  formProps: FormProps,

  getFormItemProps: (props: FormItemWrapperProps) => FormItemProps,
  getFormItemDefaultValue: (props: FormItemWrapperProps) => undefined | any,
  getFormListItemAddDefaultValue: (wprops: FormItemWrapperProps) => undefined | any,
  showFormItemResetBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormItemResetBtn: (wprops: FormItemWrapperProps) => boolean,
  formItemResetText?: string,
  showFormItemFileBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormItemFileBtn: (wprops: FormItemWrapperProps) => boolean,
  formItemFileText?: string,
  showFormItemRandomBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormItemRandomBtn: (wprops: FormItemWrapperProps) => boolean,
  formItemRandomText?: string,
  showFormListRemoveBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormListRemoveBtn: (wprops: FormItemWrapperProps) => boolean,
  formListRemoveText?: string,
  showFormListMoveBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormListMoveBtn: (wprops: FormItemWrapperProps) => boolean,
  formListMoveForwardText?: string,
  formListMoveBackwardText?: string,
  showFormListAddBtn: (wprops: FormItemWrapperProps) => boolean,
  disableFormListAddBtn: (wprops: FormItemWrapperProps) => boolean,
  formListAddText?: string,
  beforeRenderFormItem: (wprops: FormItemWrapperProps, props: FormItemProps) => void,

  getInputFieldProps: (wprops: FormItemWrapperProps) => InputProps,
  getInputNumberFieldProps: (wprops: FormItemWrapperProps) => InputNumberProps;
  getSelectFieldProps: (wprops: FormItemWrapperProps) => SelectProps;
  getSliderFieldProps: (wprops: FormItemWrapperProps) => SliderProps,
  getSkeletonFieldProps: (wprops: FormItemWrapperProps) => SkeletonProps,
  getSwitchFieldProps: (wprops: FormItemWrapperProps) => SwitchProps,

  devFormItemRandomColor: boolean,
}

export function normalizeFormOptions(options: FormOptions) {
  const o = {} as NormalizedFormOptions;

  o.schema = options.schema;
  if (typeof o.schema == 'string') {
    o.schema = JSON.parse(o.schema);
  }
  o.customDefss = [];
  o.customSchema = (path, name, schema) => {
    const customSchema = options?.customSchema?.(path, name, schema);
    if (customSchema) {
      if (customSchema?.['$defs']) {
        o.customDefss.push(customSchema?.['$defs']);
      }
      return customSchema;
    } else {
      return schema;
    }
  }
  o.customCreate = wprops => options?.customCreate?.(wprops);

  o.getGridRowProps = wprops => ({
    gutter: { xs: 8, sm: 16, md: 24 },
    ...options?.getGridRowProps?.(wprops),
  });
  o.getGridColProps = wprops => ({
    span: 24,
    ...options?.getGridColProps?.(wprops),
  });

  o.formProps = {
    size: 'mini',
    initialValues: {},
    ...options?.formProps,
  };

  o.getFormItemProps = wprops => options?.getFormItemProps?.(wprops) || {};
  o.getFormItemDefaultValue = wprops => {
    if (options.getFormItemDefaultValue) {
      const v = options.getFormItemDefaultValue(wprops);
      if (v != null && v != undefined) {
        return v;
      }
    }

    // 解析简单类型.
    const parseSimpleDefault = (v, t) => {
      if (t == 'boolean') {
        if (['true', 'True', 'TRUE'].includes(v)) {
          return true;
        } else if (['false', 'False', 'FALSE'].includes(v)) {
          return false;
        } else {
          return v;
        }
      } else if (t == 'integer') {
        if (typeof v == 'string') {
          return parseInt(v);
        } else {
          return v;
        }
      } else if (t == 'number') {
        if (typeof v == 'string') {
          return parseFloat(v);
        } else {
          return v;
        }
      } else {
        return v;
      }
    };
    const { subSchema } = wprops;
    if (subSchema?.type == 'array') {
      if (isArray(subSchema?.default)
        && ['boolean', 'integer', 'number', 'string'].includes(subSchema?.items?.type)
      ) {
        return subSchema?.default.map(v => parseSimpleDefault(v, subSchema?.items?.type));
      } else {
        // 如果元素是复杂的字典类型, 什么也不做.
        return subSchema?.default;
      }
    } else {
      return parseSimpleDefault(subSchema?.default, subSchema?.type);
    }
  };
  o.getFormListItemAddDefaultValue = wprops => {
    const v = options?.getFormListItemAddDefaultValue?.(wprops);
    if (v != null && v != undefined) {
      return v;
    }

    const { subSchema } = wprops;
    if (subSchema?.items?.type == 'boolean') {
      return false;
    } else if (subSchema?.items?.type == 'integer') {
      return 0;
    } else if (subSchema?.items?.type == 'number') {
      return 0;
    } else if (subSchema?.items?.type == 'string') {
      return '';
    } else {
      return undefined;
    }
  };
  o.showFormItemResetBtn = wprops => {
    const res = options?.showFormItemResetBtn?.(wprops);
    if (res == null || res == undefined) {
      return true;
    } else {
      return res;
    }
  };
  o.disableFormItemResetBtn = wprops => {
    const res = options?.disableFormItemResetBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formItemResetText = options.formItemResetText;
  o.showFormItemFileBtn = wprops => {
    const res = options?.showFormItemFileBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  };
  o.disableFormItemFileBtn = wprops => {
    const res = options?.disableFormItemFileBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formItemFileText = options.formItemFileText;
  o.showFormItemRandomBtn = wprops => {
    const res = options?.showFormItemRandomBtn?.(wprops);
    if (res == null || res == undefined) {
      return true;
    } else {
      return res;
    }
  };
  o.disableFormItemRandomBtn = wprops => {
    const res = options?.disableFormItemRandomBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formItemRandomText = options.formItemRandomText;
  o.showFormListRemoveBtn = wprops => {
    const res = options?.showFormListRemoveBtn?.(wprops);
    if (res == null || res == undefined) {
      return true;
    } else {
      return res;
    }
  };
  o.disableFormListRemoveBtn = wprops => {
    const res = options?.disableFormListRemoveBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formListRemoveText = options.formListRemoveText;
  o.showFormListMoveBtn = wprops => {
    const res = options?.showFormListMoveBtn?.(wprops);
    if (res == null || res == undefined) {
      return true;
    } else {
      return res;
    }
  };
  o.disableFormListMoveBtn = wprops => {
    const res = options?.disableFormListMoveBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formListMoveForwardText = options.formListMoveForwardText;
  o.formListMoveBackwardText = options.formListMoveBackwardText;
  o.showFormListAddBtn = wprops => {
    const res = options?.showFormListAddBtn?.(wprops);
    if (res == null || res == undefined) {
      return true;
    } else {
      return res;
    }
  };
  o.disableFormListAddBtn = wprops => {
    const res = options?.disableFormListAddBtn?.(wprops);
    if (res == null || res == undefined) {
      return false;
    } else {
      return res;
    }
  }
  o.formListAddText = options.formListAddText;
  o.beforeRenderFormItem = (wprops, props) => options?.beforeRenderFormItem?.(wprops, props);

  o.getInputFieldProps = wprops => ({
    size: 'mini',
    ...options?.getInputFieldProps?.(wprops)
  });
  o.getInputNumberFieldProps = wprops => {
    const { subSchema } = wprops;
    const defaultProps = {
      min: subSchema.minimum,
      max: subSchema.maximum,
      mode: 'button',
      size: 'mini',
    } as InputNumberProps;
    if (subSchema?.type == 'integer') {
      defaultProps.step = 1;
      defaultProps.precision = 0;
    } else if (subSchema?.type == 'number') {
      defaultProps.step = 0.1;
      defaultProps.precision = 0.1;
    }
    return { ...defaultProps, ...options?.getInputNumberFieldProps?.(wprops) };
  };
  o.getSelectFieldProps = wprops => ({
    size: 'mini',
    children: wprops.subSchema.enum.map((v, i) => (
      <Select.Option key={i} value={v}>
        {v}
      </Select.Option>
    )),
    ...(options?.getSelectFieldProps?.(wprops)),
  });
  o.getSliderFieldProps = wprops => ({
    step: 1,
    min: wprops.subSchema.minimum,
    max: wprops.subSchema.maximum,
    ...options?.getSliderFieldProps?.(wprops),
  });
  o.getSkeletonFieldProps = wprops => ({
    text: { rows: 1 },
    animation: true,
    ...options?.getSkeletonFieldProps?.(wprops),
  });
  o.getSwitchFieldProps = wprops => ({
    size: 'small',
    ...options?.getSwitchFieldProps?.(wprops),
  });

  o.devFormItemRandomColor = options?.devFormItemRandomColor;
  if (o.devFormItemRandomColor == null || o.devFormItemRandomColor == undefined) {
    o.devFormItemRandomColor = false;
  }

  return o;
}

