
export const defaultSchema = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$defs": {
    "object": {
      "properties": {
        "bool": {
          "type": "boolean"
        },
        "int": {
          "type": "integer"
        },
        "string": {
          "type": "string"
        }
      },
      "additionalProperties": false,
      "type": "object",
      "required": [
        "bool",
        "int",
        "string"
      ]
    }
  },
  "properties": {
    "bool": {
      "type": "boolean"
    },
    "float": {
      "type": "number"
    },
    "int": {
      "type": "integer"
    },
    "string": {
      "type": "string"
    },
    "boolList": {
      "items": {
        "type": "boolean"
      },
      "type": "array",
      "minItems": 1
    },
    "intList": {
      "items": {
        "type": "integer"
      },
      "type": "array",
      "minItems": 1
    },
    "stringList": {
      "items": {
        "type": "string"
      },
      "type": "array",
      "minItems": 1
    },
    "object": {
      "$ref": "#/$defs/object"
    },
    "objectList": {
      "items": {
        "$ref": "#/$defs/object"
      },
      "type": "array"
    }
  },
  "additionalProperties": false,
  "type": "object",
  "required": [
    "bool",
    "float",
    "int",
    "string",
    "boolList",
    "intList",
    "stringList",
    "object",
    "objectList"
  ]
}`;

export const initialValues = {
  bool: true,
  float: 99.99,
  int: 99,
  string: 'a',
  boolList: [true, false],
  intList: [1, 2, 3],
  stringList: ['a', 'b', 'c'],
  object: {
    bool: true,
    int: 99,
    string: 'a',
  },
  // objectList: [{
  //   bool: true,
  //   int: 99,
  //   string: 'a',
  // }, {
  //   bool: true,
  //   int: 99,
  //   string: 'a',
  // }],
};
