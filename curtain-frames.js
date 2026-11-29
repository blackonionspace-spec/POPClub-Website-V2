(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6ac8f222110784ca9a05bb6f", "6ac8f741666bfc66ef1a8bf6", "6ac8f222371b327cbf8b3a51", "6ac8f222ee2ca46b73d1fb25", "6ac8f222ee2ca46b73d1fb2f",
    "6ac8f2225ce71c9d1489c972", "6ac8f222a43e5fd5156539bf", "6ac8f2223f9b6913b1606229", "6ac8f222223a2ba0f78bacee", "6ac8f222824b198591e6933a",
    "6ac8f22280ee6416ebc1f861", "6ac8f222c0a2f3b2c36a6336", "6ac8f222037fabf52a057b1f", "6ac8f222b83fd8295b7c2cf4", "6ac8f22269f7da42832fd081",
    "6ac8f2222f8a028a6574abf4", "6ac8f223c950679a87f9dfea", "6ac8f222e2d389f772e0989c", "6ac8f222bb48524c5cdc9a60", "6ac8f222d83d73eb3fb064e1",
    "6ac8f2222f8a028a6574abd8", "6ac8f22280ee6416ebc1f870", "6ac8f2229002983838709d23", "6ac8f222fccb404fe7e3d3e4", "6ac8f224fccb404fe7e3d43c",
    "6ac8f2233cf0f8a108801dd3", "6ac8f22235bf3662f7d06916", "6ac8f2225ce71c9d1489c96c", "6ac8f222d3cf209c5828b9bd", "6ac8f22235bf3662f7d06913",
    "6ac8f222c0a2f3b2c36a6317", "6ac8f22269f7da42832fd05b", "6ac8f222e2d389f772e09880", "6ac8f222f25df2ebeebd01c8", "6ac8f22235bf3662f7d068d3",
    "6ac8f222116d3eaaec026c0a", "6ac8f222f25df2ebeebd01da", "6ac8f222e21d8f8037ca4aab", "6ac8f222d96614d1469d0db6", "6ac8f222d0755f75e38c9479"
  ];

  window.curtainFrameUrls = ids.map((id, index) =>
    `${base}${id}_1_${200 + index}.avif`
  );
})();
