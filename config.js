window.PUMPFREE = {
  name: "PumpFree",
  ticker: "PumpFree",
  mint: "",
  x: "https://x.com/freefrompump",
  venues: [
    {
      id: "jupiter",
      name: "Jupiter",
      href: function (mint) {
        return "https://jup.ag/swap/SOL-" + mint;
      },
    },
    {
      id: "axiom",
      name: "Axiom",
      href: function (mint) {
        return "https://axiom.trade/t/" + mint;
      },
    },
    {
      id: "based",
      name: "Based",
      href: function (mint) {
        return "https://based.one/";
      },
    },
  ],
};
