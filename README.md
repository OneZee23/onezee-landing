[![onezee.dev | Eight projects in my inventory and a drive to the Black Sea on the monitor](docs/inventory.svg)](https://onezee.dev/#inventory)

On [onezee.dev](https://onezee.dev/) I tell the stories behind eight projects. Each has an example you can try. [Renew a lesson pack](https://onezee.dev/work/teachtrack/) to see how four prepaid lessons went missing, or [rewind a map](https://onezee.dev/work/triptrack/) to see which roads you knew in April.

I keep my projects in a Steam-style inventory on [onezee.dev](https://onezee.dev/), sorted by rarity. You can download RoadTrack, my driving game, from the App Store. To try WortTrack, my German vocabulary app, you’d have to borrow my phone.

The site has its own slot. [Open the inventory](https://onezee.dev/#inventory), search for `Astro` and click **Source code**. You’ll end up right back here.

[Русская версия](https://onezee.dev/ru/) · [Blog](https://onezee.dev/blog) · [Job search stats](https://onezee.dev/en/job-hunt)

## How it works

Astro builds the [inventory](src/steam/Inventory.astro) from a [list of projects](src/steam/data.ts) in English and Russian. All the cards are already in the HTML, so you can filter by tech stack without another request.

I write my posts in [Telegram](https://t.me/onezee_co). When I add `#site`, a [scheduled workflow](.github/workflows/ingest-telegram.yml) saves the post as [Markdown](src/content/posts) and downloads the images. Astro builds the blog from those files.

## Run locally

Use Node.js 22 and Yarn Classic (1.x).

```sh
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:4321](http://localhost:4321/). The blog comes with the repo. Likes and views stay in memory unless you set `REDIS_URL`.

- `yarn test:parser` runs the Telegram parser tests offline.
- `yarn run check` checks the Astro and TypeScript files.
- `yarn build && yarn start` builds and serves the production site.
