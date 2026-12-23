# me-pika

Restores missing **ë** and **ç** in Albanian text.

`Cka eshte kjo?` → `Çka është kjo?`

It runs entirely in your browser. There is no server, no tracking and nothing to install.

## Use it

Download the project and open `index.html`. Paste your text on the left.

- **Green** words were fixed automatically.
- **Underlined** words have two possible meanings (`te` / `të`). Click one to switch it.
- **Prano sugjerimet** accepts the likely suggestions. Check them before you send the text.

## How it works

| File | What it does |
|---|---|
| `src/words.js` | The word lists |
| `src/fixer.js` | Splits text into words and looks them up |
| `src/app.js` | Connects the page to the fixer |
| `index.html`, `style.css` | The page |
| `test/fixer.test.js` | Tests |

You can also use the fixer from Node:

```js
const { fix } = require('./src/fixer.js');
fix('Eshte mire'); // 'Është mirë'
```

## Limits

- It only knows the words in `src/words.js`. The list is small and hand-written. Unknown words are left as they are.
- It does not read context, so it cannot choose between `te` and `të` for you.
- A foreign word or name can match an Albanian one: `Jane` becomes `Janë`.
- It follows standard Albanian, not Gheg spelling.
- It does not fix other spelling mistakes.

## Contribute

The easiest way to help is to add a word:

1. Open `src/words.js`.
2. If the word without ë/ç means nothing else, add the correct spelling to `SAFE`.
3. If it could be another word, add it to `LIKELY` or `UNCLEAR`.
4. Run `npm test` (needs Node 20 or newer).

Please do not copy words from GPL dictionaries, because this project is MIT.

## Similar projects

[alb-spell-fix](https://github.com/erionc/alb-spell-fix) is a Python desktop and terminal tool that corrects Albanian spelling.

## License

[MIT](LICENSE)
