(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6af6ed9f793de08111937fda", "6af6ed9f9126f064e27b7e0f", "6af6ed9f6e5c085c340e1957", "6af6ed9f94e3bed33ab8ae17", "6af6ed9f94e3bed33ab8ae0e",
    "6af6ed9f1b579fe284ba9061", "6af6ed9f9b5cdcb7d54f11c5", "6af6ed9fcb68dc54f0361513", "6af6eda5f0769be667d5eb04", "6af6ed9f518cf01d78647692",
    "6af6ed9f63a18ed00624fe88", "6af6ed9ffb1832997e7da50e", "6af6ed9ffb1832997e7da51f", "6af6ed9f63a18ed00624fe6e", "6af6ed9f9a326b94024f8afd",
    "6af6ed9f518cf01d78647696", "6af6eda058d53d8b56f17f5a", "6af6ed9f7acf50a0a9ba3440", "6af6ed9f1759666bf4ffd6d7", "6af6eda17677c1a2aa874dc2",
    "6af6ed9f7c8aea60fc78e449", "6af6ed9f9b5cdcb7d54f11c9", "6af6ed9f3b6bb9a7b956adf7", "6af6ed9f9a326b94024f8afa", "6af6ed9f58d53d8b56f17e32",
    "6af6ed9f22f902572ca4a619", "6af6ed9fc9a1967680282a7f", "6af6ed9f855fd4063120032d", "6af6eda17677c1a2aa874dbe", "6af6ed9f2490921dd8119db5",
    "6af6ed9f793de08111938042", "6af6ed9fe6c403834de158cb", "6af6ed9fabb7a08f6a9acd8f", "6af6ed9fa4532ef2d249be4e", "6af6ed9f7605d40410e766a6",
    "6af6ed9f7c8aea60fc78e4b1", "6af6ed9f855fd4063120038c", "6af6ed9f7c8aea60fc78e4a1", "6af6ed9fcb68dc54f036183b", "6af6eda3fc4ebf8e1e325279",
    "6af6eda005c22912b3c1eddb", "6af6ed9f7c8aea60fc78e4ae", "6af6ed9f9f265eee4bdcca8c", "6af6ed9f1759666bf4ffd704", "6af6ed9f2480e59c769b04ef",
    "6af6ed9fd2a64ebba6e8cc61", "6af6ed9f94e3bed33ab8ae3c", "6af6eda6f0769be667d5eb0c", "6af6ed9f17ad6afa755e840d", "6af6eda6f0769be667d5eb43",
    "6af6eda03b6bb9a7b956b162", "6af6eda17677c1a2aa874dea", "6af6ed9f7acf50a0a9ba34b2", "6af6eda010cab91c0bf6aac4", "6af6ed9fcb68dc54f036185c"
  ];

  window.problemMobileFrameURLs = ids.map((id, index) =>
    `${base}${id}_2_${String(index).padStart(2, "0")}.avif`
  );
})();
