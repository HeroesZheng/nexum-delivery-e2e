# Changelog

## Unreleased

- `createServer` 支持传入口令数组，轮换期间新旧口令均可使用，空数组拒绝所有请求。
- 新增仅监听 `127.0.0.1` 的 `GET /greet` 问候服务。所有路径先校验 `x-token`，口令缺失或错误时返回 403，口令正确但路径不是 `/greet` 时返回 404。
- 修复 `numbered(items)` 只返回前五项的问题，现按原顺序保留全部条目。
- 新增 `numbered(items)`，将文字数组按顺序排成从 1 开始编号的多行清单。
- 新增 `farewell` 函数，可生成带名字或不带名字的英文告别语。
- 修复 `greet()` 在未传入名字时显示 `undefined` 的问题，现在返回 `Hello!`。
- 新增 `initials(name)`，将姓名转换为大写缩写。
- `greet` 支持一次传入多个名字，按传入顺序问候所有人。
- Demo project
