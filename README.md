# greet demo

A tiny library used to try out delivery tools. Run `npm test`.

## 一次问候多人

把每个名字作为单独的参数传给 `greet`，它会按传入顺序返回一条问候语。

```js
import { greet } from "./src/greet.js";

console.log(greet("Ada", "Bob", "Cara")); // Hello, Ada, Bob and Cara!
```
