(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6aed7a3589d553e04caae209", "6aed7a35aa3af7eaab8b214f", "6aed7a35f11812e46b5e5eff", "6aed7a35b869ecd53989d076", "6aed7a35d026fd2dbc597954",
    "6aed7a35c24c48749c1279ff", "6aed7a3584669bc8ac8cca1a", "6aed7a357d4a22153ea47116", "6aed7a35643e646ea6ee5e4c", "6aed7a35b869ecd53989d0aa",
    "6aed7a351e92aeff0eecded3", "6aed7a35d72fcfdc9fb99d47", "6aed7a351c9dca3784931414", "6aed7a35e3a4a4c2ac996dc0", "6aed7a3522d9bc4cb2cefaf5",
    "6aed7a3529fb7bcfe9f5fe55", "6aed7a35fabdcc660996a076", "6aed7a35fa93bb924830f5d3", "6aed7a3572636d2cdd71f62f", "6aed7a357d4a22153ea47119",
    "6aed7a3584669bc8ac8cc9f6", "6aed7a35b9a694829ef68bfa", "6aed7a35be21ef2205ec649c", "6aed7a358fc13460be6a3c20", "6aed7a35b9a694829ef68bf7",
    "6aed7a35d72fcfdc9fb99d36", "6aed7a35ef3c137e337ecfc7", "6aed7a358e7543ae746b791f", "6aed7a351c9dca37849313f8", "6aed7a357f4d3dd615924a2c",
    "6aed7a35ef3c137e337ecfcc", "6aed7a3516ce867181c95451", "6aed7a357d4a22153ea4711e", "6aed7a3548ef9dc1782f8b4e", "6aed7a35b869ecd53989d0ad",
    "6aed7a35571a4c8ab627550f", "6aed7a3504aa34248fb3203d", "6aed7a3537f06d0d1b58e062", "6aed7a35571a4c8ab627550b", "6aed7a354db181b1d2e5c6dd",
    "6aed7a3548ef9dc1782f8b4a", "6aed7a351c9dca378493141c", "6aed7a35e1d56cf3e117584c", "6aed7a3589d553e04caae21a", "6aed7a355596c634de632086",
    "6aed7a351e92aeff0eecdf09", "6aed7a35f11812e46b5e5f10", "6aed7a3522d9bc4cb2cefb06", "6aed7a3515b169236ff364e0", "6aed7a351c9dca378493142b"
  ];

  window.partnersShutterFrameURLs = ids.map((id, index) =>
    `${base}${id}_${String(index + 1).padStart(4, "0")}.avif`
  );
})();
