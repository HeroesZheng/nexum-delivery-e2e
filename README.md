# greet demo

A tiny library used to try out delivery tools. Run `npm test`.

## 一次问候多人

把每个名字作为单独的参数传给 `greet`，它会按传入顺序返回一条问候语。

```js
import { greet } from "./src/greet.js";

console.log(greet("Ada", "Bob", "Cara")); // Hello, Ada, Bob and Cara!
```

## 生成编号清单

把字符串数组传给 `numbered(items)`，它会按原顺序从 1 开始编号，返回每项占一行的字符串。

```js
import { numbered } from "./src/numbered.js";

console.log(numbered(["a", "b"]));
```

输出如下。

```text
1. a
2. b
```
