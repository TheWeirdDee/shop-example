# shop-example

A small service that keeps shopping carts in memory, and tests that ask it. It is here to show [Midstep](https://github.com/TheWeirdDee/midstep) with a project that is not Midstep: its job runs on a Midstep runner, and when a test fails, the running service can still be asked in a copy of the machine.

```sh
npm start &     # carts live in this process only
npm run seed
npm test
```
