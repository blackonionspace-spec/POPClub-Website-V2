(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6af7efa01224a3892dac6644", "6af7efa7c7280f9ee2c81c69", "6af7efa7f707c2a1758e2b2e", "6af7efa756e6ddc74531712e", "6af7efa73db1b80b244a6f0c",
    "6af7efa756e6ddc74531711d", "6af7efa7c7280f9ee2c81c58", "6af7efa704f767a5b7a6b1ea", "6af7efa6f84242a649ab8c67", "6af7efa7b85b58bb9a7a8e4e",
    "6af7efa75087645ebe4831d9", "6af7efa7d7572e483e9f1e20", "6af7efa7d7572e483e9f1e23", "6af7efa7f84242a649ab8c8a", "6af7efa7f707c2a1758e2b28",
    "6af7efa7d7572e483e9f1e1b", "6af7efa7dd30da1efb34ca07", "6af7efa7ffcc43f455610a41", "6af7efa7cf5a56bdc6d45e99", "6af7efa7f84242a649ab8c9b",
    "6af7efa74ea199d98c5bfc11", "6af7efa700c4433bf924a1c0", "6af7efa700c4433bf924a1af", "6af7efa79a240af399117306", "6af7efa71224a3892dac6672",
    "6af7efa704f767a5b7a6b1fb", "6af7efa7f84242a649ab8cad", "6af7efa66cca54008f581b9c", "6af7efa7f84242a649ab8c87", "6af7efa7e60d5ea5c438f8f9",
    "6af7efa727eec5c5e08f6cc6", "6af7efa7eae56f54a599fdf9", "6af7efa7cf5a56bdc6d45e88", "6af7efa761ae74f71bee81ae", "6af7efa75051b3f2e7a823fc",
    "6af7efa7dd30da1efb34ca19", "6af7efa74f535392c001e5d0", "6af7efa779c0e4f0e712d694", "6af7efa73db1b80b244a6f1d", "6af7efa7f707c2a1758e2b4b",
    "6af7efa74f535392c001e5cc", "6af7efa7c7280f9ee2c81c7a", "6af7efa7be4f46454295971e", "6af7efa779c0e4f0e712d690", "6af7efa757696f1d08c263be",
    "6af7efa75087645ebe4831ea", "6af7efa7f707c2a1758e2b50", "6af7efa7ffcc43f455610a58", "6af7efa75051b3f2e7a823ff", "6af7efac27eec5c5e08f74d8",
    "6af7efb272f986bd3868a1c2", "6af7efb21224a3892dac6726", "6af7efb257696f1d08c26473", "6af7efb2dd30da1efb34da46", "6af7efb29a240af399117c2d",
    "6af7efb2e60d5ea5c438facf", "6af7efb279c0e4f0e712df91", "6af7efb2f84242a649ab953c", "6af7efb200c4433bf924aa21", "6af7efb29a240af399117c2a",
    "6af7efb2cf5a56bdc6d466ba", "6af7efb21e8a2fdb6cc438f1", "6af7efb227eec5c5e08f7555", "6af7efb2f84242a649ab954e", "6af7efb25087645ebe4832b6",
    "6af7efb2cf5a56bdc6d466d9", "6af7efb227e8ba6281636208", "6af7efb2be4f4645429597a2", "6af7efb2f707c2a1758e339e", "6af7efb2272c86df460adcb9",
    "6af7efb25272f40157140d77", "6af7efb2ffcc43f4556112a9", "6af7efb25087645ebe4832bb", "6af7efb27915a34301c82a9b", "6af7efb278008228b62e9b9e",
    "6af7efb278008228b62e9b9b", "6af7efb27ab7472980c2f82a", "6af7efb27ab7472980c2f826", "6af7efb2cf5a56bdc6d466dd", "6af7efb2eae56f54a599fee9",
    "6af7efb2eae56f54a599feed", "6af7efb278008228b62e9baf", "6af7efb378008228b62e9bc0", "6af7efb3c6137cda46ae5f09", "6af7efb356e6ddc7453171c4",
    "6af7efb3cf5a56bdc6d4670c", "6af7efb3a54e94bf3dfd3a9b", "6af7efb3cf5a56bdc6d46708", "6af7efb35087645ebe4832d0", "6af7efb7eae56f54a599ff21",
    "6af7efbea30a0a2c689109a7", "6af7efbe7ab7472980c30118", "6af7efbe05da06bf8e77e92a", "6af7efbe79c0e4f0e712e026", "6af7efbe9a34658b1b06b1dd",
    "6af7efbe78008228b62e9c71", "6af7efbe4f535392c001f86d", "6af7efbec154f2a749e3415b", "6af7efbee60d5ea5c4391358", "6af7efbec7280f9ee2c82ef8",
    "6af7efbe1e8a2fdb6cc449c3", "6af7efbef707c2a1758e3452", "6af7efbe27eec5c5e08f7de5", "6af7efbeffcc43f45561133b", "6af7efbedfc6d6e6066c3eab",
    "6af7efbeb85b58bb9a7aa7a8", "6af7efbef589cdd7feabcc14", "6af7efbee4dd9b5115bff6a2", "6af7efbe04f767a5b7a6cac8", "6af7efbefb2e13f8c611ba42",
    "6af7efbea30a0a2c689109a3", "6af7efbec6137cda46ae6002", "6af7efbe9a34658b1b06b1ee", "6af7efbe7ab7472980c30129", "6af7efbe53e05460a5dbb4aa",
    "6af7efbe5087645ebe483357", "6af7efbea30a0a2c6891099e", "6af7efbe6cca54008f582e5c", "6af7efbe27e8ba6281637a68", "6af7efbe9a240af3991184d9",
    "6af7efbe00c4433bf924b2a7", "6af7efbe272c86df460aed4f", "6af7efbe7915a34301c82af9", "6af7efbe7ab7472980c30166", "6af7efbe27e8ba6281637a79",
    "6af7efbe27eec5c5e08f7df8", "6af7efbee60d5ea5c4391374", "6af7efbe61ae74f71bee9276", "6af7efbe53e05460a5dbb56a", "6af7efc23db1b80b244aa14a",
    "6af7efc900c4433bf924b347", "6af7efc9dfc6d6e6066c4f65", "6af7efc927eec5c5e08f8f59", "6af7efc97915a34301c82bec", "6af7efc9c154f2a749e35260",
    "6af7efc9129c1c7c8720e921", "6af7efc9f589cdd7feabccf6", "6af7efc9e4dd9b5115bfffb0", "6af7efc9c6137cda46ae60d4", "6af7efc9e4dd9b5115bfff9f",
    "6af7efc9ffcc43f455611429", "6af7efc94ea199d98c5c06e6", "6af7efc9b85b58bb9a7ab088", "6af7efc9f84242a649ab966b", "6af7efc9a54e94bf3dfd5426",
    "6af7efc99a240af399118fe5", "6af7efc9d7572e483e9f384d", "6af7efc927eec5c5e08f8f74", "6af7efc94ea199d98c5c06b6", "6af7efc9c7280f9ee2c840cf",
    "6af7efc95309359fcbd26d83", "6af7efce61ae74f71bee94fb", "6af7efc9b85b58bb9a7ab08b", "6af7efc97ab7472980c30d32", "6af7efc9e9c33edad4bdc607",
    "6af7efc9eae56f54a59a084d", "6af7efc956e6ddc745317b96", "6af7efc96cca54008f583f49", "6af7efc9be4f46454295a134", "6af7efce61ae74f71bee9526",
    "6af7efc978008228b62ea578", "6af7efc99a34658b1b06b2a8", "6af7efc935ac99b796d5cc76", "6af7efc9f84242a649ab967c", "6af7efc95087645ebe483c55",
    "6af7efc94ea199d98c5c06f7", "6af7efce61ae74f71bee9532", "6af7efca1e8a2fdb6cc44a9b", "6af7efcae4dd9b5115bfffc1", "6af7efca27e8ba6281638b7d"
  ];

  window.beliefMobileFrameURLs = ids.map((id, index) =>
    `${base}${id}_2_${3000 + index}.avif`
  );
})();
