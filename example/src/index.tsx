import { ReactNode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

import '@arco-design/web-react/dist/css/arco.css';
import { ColProps, Form, Input, Space, Switch, Typography } from '@arco-design/web-react';
import {
  FormItemProps,
} from '@arco-design/web-react';

import schemaFrom from 'ArcoReactSchemaForm';
import { initialValues, defaultSchema } from './data';
import styles from './index.module.less';


function Forms() {
  const [schema, setSchema] = useState(defaultSchema);
  const [schemaError, setSchemaError] = useState('');
  const [devFormItemRandomColor, setFormItemRandomColor] = useState(false);
  const [formDom, setFormDom] = useState<ReactNode>();
  const [form] = Form.useForm();
  const [formData, setFormData] = useState('');
  const [skeletonDom, setSkeletonDom] = useState<ReactNode>();
  const [skeltonVisible, showSkeleton] = useState(false);
  // 创建表单元素.
  useEffect(() => {
    try {
      if (schema) {
        setFormDom(schemaFrom.createForm({
          schema,

          getGridColProps: wprops => {
            const { name, nested } = wprops;
            const props = { style: {} } as ColProps;
            if (nested) {
              // 复杂类型独占一行.
              props.span = 24;
            } else {
              // 默认一行三列.
              props.span = 8;
            }
            // 隐藏名称 hidden 开头的表项.
            if (/^hidden_[a-z,A-Z,0-9]*$/.test(name)) {
              props.style.display = 'none';
            }
            return props;
          },

          formProps: {
            form,
            // 垂直布局.
            layout: 'vertical',
            autoComplete: 'off',
            initialValues,
            onValuesChange: (value, values) => {
              setFormData(JSON.stringify(values));
            },
          },

          getFormItemProps: wprops => {
            const { path, name, nested, subSchema } = wprops;
            const props = { style: {}, rules: [] } as FormItemProps;

            // 设置叶子表项宽度.
            if (!nested) {
              props.style.width = 170;
            }

            // 设置表项标签文本.
            if (path == 'bool') {
              props.label = '布尔';
            } else if (path == 'float') {
              props.label = '浮点';
            } else if (path == 'int') {
              props.label = '整数';
            } else if (path == 'string') {
              props.label = '字符串';
            } else if (path == 'boolList') {
              props.label = '布尔列表';
            } else if (path == 'intList') {
              props.label = '整数列表';
            } else if (path == 'stringList') {
              props.label = '字符串列表';
            } else if (path == 'object') {
              props.label = '复杂对象';
            } else if (path == 'objectList') {
              props.label = '复杂对象列表';
            } else {
              props.label = name;
            }

            return props;
          },

          devFormItemRandomColor,
        }));
        if (!skeltonVisible) setSchemaError('');
      }
    } catch (e) {
      setFormDom(undefined);
      setFormData('');
      if (!skeltonVisible) setSchemaError(e.toString());
    }
  }, [schema, devFormItemRandomColor]);
  // 创建骨架元素.
  useEffect(() => {
    try {
      if (schema) {
        setSkeletonDom(schemaFrom.createSkeleton({
          schema,

          getGridColProps: wprops => {
            const { name, nested } = wprops;
            const props = { style: {} } as ColProps;
            if (nested) {
              // 复杂类型独占一行.
              props.span = 24;
            } else {
              // 默认一行三列.
              props.span = 8;
            }
            // 隐藏名称 hidden 开头的表项.
            if (/^hidden_[a-z,A-Z,0-9]*$/.test(name)) {
              props.style.display = 'none';
            }
            return props;
          },

          formProps: {
            form,
            // 垂直布局.
            layout: 'vertical',
            autoComplete: 'off',
          },

          getFormItemProps: wprops => {
            const { path, name, nested, subSchema } = wprops;
            const props = { style: {}, rules: [] } as FormItemProps;

            // 设置叶子表项宽度.
            if (!nested) {
              props.style.width = 170;
            }

            // 设置表项标签文本.
            if (path == 'bool') {
              props.label = '布尔';
            } else if (path == 'float') {
              props.label = '浮点';
            } else if (path == 'int') {
              props.label = '整数';
            } else if (path == 'string') {
              props.label = '字符串';
            } else if (path == 'boolList') {
              props.label = '布尔列表';
            } else if (path == 'intList') {
              props.label = '整数列表';
            } else if (path == 'stringList') {
              props.label = '字符串列表';
            } else if (path == 'object') {
              props.label = '复杂对象';
            } else if (path == 'objectList') {
              props.label = '复杂对象列表';
            } else {
              props.label = name;
            }

            return props;
          },

          devFormItemRandomColor,

        }));
        if (skeltonVisible) setSchemaError('');
      }
    } catch (e) {
      setSkeletonDom(undefined);
      if (skeltonVisible) setSchemaError(e.toString());
    }
  }, [schema, devFormItemRandomColor]);

  return (
    <div>
      <div className={styles.input}>
        <div className={styles.left}>
          <p>Schema:</p>
          <Input.TextArea
            className={styles.schema}
            value={schema}
            onChange={(value, e) => setSchema(value)}
          />
        </div>

        <div className={styles.right}>
          <p>Error:</p>
          <Typography.Text>{schemaError}</Typography.Text>
        </div>
      </div>

      <Space>
        <div>
          <p>devFormItemRandomColor</p>
          <Switch
            style={{ marginLeft: '20px' }}
            onChange={(value, e) => { setFormItemRandomColor(value) }}
          />
        </div>
        <div>
          <p>showSkeleton</p>
          <Switch
            style={{ marginLeft: '20px' }}
            onChange={(value, e) => { showSkeleton(value) }}
          />
        </div>
      </Space>

      <div className={styles.form}>
        {skeltonVisible ? skeletonDom : formDom}
      </div>

      {!skeltonVisible && <Typography.Paragraph>
        <p>Form Data: {formData}</p>
      </Typography.Paragraph>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<Forms />);
