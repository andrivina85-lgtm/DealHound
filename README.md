# DealHound

[![make.fun rank](https://make.fun/api/competitions/black-friday-deal-finder-01/badge/rank?owner=andrivina85-lgtm&repo=DealHound)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/api/competitions/black-friday-deal-finder-01/badge/reward?owner=andrivina85-lgtm&repo=DealHound)](https://make.fun/bounty/black-friday-deal-finder-01)

DealHound is a Black Friday deal finder: 25 real deals, each with its product, store, sale price, usual price, discount, store link and check time — plus an honest verdict on whether each one is really a deal.

Every price on the board was read in the named deals source on 28 Nov 2026. No invented listings: each deal names its source, and the verdict (all-time low, strong price, good price, routine sale) says what the evidence supports.

## Features

- 25 checked deals across Audio, TVs, Laptops, Smart home, Home and Gaming
- Search, category, store and discount filters, plus sorting by discount, saving or price
- A page per deal with its verdict, the evidence behind it, and the same product's price at other stores where it was tracked
- Works offline from its own files; no framework, no network calls

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080

## Built with

Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty.

[make.fun](https://make.fun/bounty/black-friday-deal-finder-01?ref=rxrkgd09)
