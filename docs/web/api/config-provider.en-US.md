---
title: Global property configuration
description: The global attribute configuration contains the text language configuration of each component and other common configurations to reduce duplicate common configurations.
isComponent: true
tdDocTabs: [{ tab: 'demo', name: '示例' }, { tab: 'api', name: 'API' }]
spline: other
---

### Internationalization

The supported language TDesign provided:

| Language              | File    |
| --------------------- | ------- |
| Chinese (Simplified)  | `zh_CN` |
| Chinese (Traditional) | `zh_TW` |
| English               | `en_US` |
| Korean                | `ko_KR` |
| Japanese              | `ja_JP` |
| Russian               | `ru_RU` |
| Italian               | `it_IT` |
| Arabic                | `ar_KW` |
| German                | `de_DE` |
| Vietnamese            | `vi_VN` |
| Portuguese (Brazil)   | `pt_BR` |
| French                | `fr_FR` |
| Turkish               | `tr_TR` |
| Azerbaijani           | `az_AZ` |

If you want to contribute more language packs, please refer to [How to add a language pack](https://github.com/Tencent/tdesign-common/blob/develop/js/global-config/locale/CONTRIBUTING.md) PR.

{{ global }}

> Attention! When you use esm to import other components, make sure to import ConfigProvider with the corresponding esm version as well. Otherwise, there may be an issue with the language pack not taking effect.

### Pagination

{{ pagination }}

### Input

{{ input }}

### DatePicker

{{ date-picker }}

### Calendar

{{ calendar }}

### Dialog

{{ dialog }}

### Popconfirm

{{ popconfirm }}

### Table

{{ table }}

### others

{{ others }}
