window.PUMPFREE = {
  name: "PumpFree",
  ticker: "PumpFree",
  mint: "DY64TFQkizGCYSzS5tsmCDyQJSYEKNmKt4DbAwyUNK5R",
  x: "https://x.com/freefrompump",
  venues: [
    {
      id: "jupiter",
      name: "Jupiter",
      href: function (mint) {
        return "https://jup.ag/swap/SOL-" + mint;
      },
    },
  ],
};
