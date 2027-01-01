# Weather

A small app for [Colibrium](https://github.com/colibriumos/colibrium):
the weather for one place, as a tile and as an item in the bar.

## Install it

```sh
clbr install github.com/colibriumos/weather
```

`clbr` says what the app asks for and installs it only after you said
yes. Weather asks for two things:

- to reach `api.open-meteo.com` over the internet
- to show an item in the bar, and wake every 15 minutes to keep it fresh

You can turn each off later in System, under Access. To remove the app:

```sh
clbr remove colibriumos-weather
```

A Colibrium that installs apps from an address takes the same files
from theirs:

```sh
clbr install https://raw.githubusercontent.com/colibriumos/weather/main
```

`app.json` gives the version and lists every file with its fingerprint,
and `clbr` takes no file that differs. After a change to any file, give
`app.json` a new version and run `clbr pack` before the push.

## How it is made

It is plain HTML, CSS and JavaScript, with nothing to build. A release
is a tag, and `clbr` installs the files as they are at that tag.

| File | What it is |
| --- | --- |
| `app.json` | What the app says about itself: its name, the one site it reaches, and its item in the bar |
| `index.html`, `app.css`, `app.js` | The tile |
| `popup.html`, `popup.css` | The card under the item in the bar |
| `refresh.html`, `refresh.js` | A page the desktop loads unseen every 15 minutes, to keep the item fresh |
| `weather.js` | The place, and the one request all three pages share |
| `icon.svg` | The item's picture |

The place is set at the top of `weather.js`.

The weather comes from [Open-Meteo](https://open-meteo.com).

## License

MIT. See [LICENSE](LICENSE).
