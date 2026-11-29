(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6afb10891c458215f187679c", "6afb10892e211067847ec9e7", "6afb1089c66ac1acbd8608f4", "6afb10896fb56068a631bcc4", "6afb10896a1a84549fd61d54",
    "6afb108924ca19e9fb61beac", "6afb108a7e3ff4296929a8d1", "6afb1099ab9f0bef189c5632", "6afb10890c2168ede80e57b7", "6afb10895880ee503a9837e8",
    "6afb108ab959efb70fa2eaee", "6afb10899e46fbbcf9b5e31f", "6afb108ae47dc7edce786d6a", "6afb108acc8a5c46c50d34ca", "6afb1089f26ff0e0a2ea0236",
    "6afb1089f26ff0e0a2ea0233", "6afb10895ee4f6092ca28321", "6afb108902d63c76fa44728e", "6afb108a507f0eb46b82f1c6", "6afb108acc8a5c46c50d34c7",
    "6afb108954fa095c5495ca77", "6afb10894e87b7ed107318e0", "6afb10895fb871c7c4f2d2ff", "6afb1089f26ff0e0a2ea025d", "6afb1089e4a1214a88cd46d7",
    "6afb108ab19e1bed914a3b41", "6afb1089c1a261294027b319", "6afb1089bc0a9d87a216439b", "6afb1089fe7b3160f21eb1ed", "6afb1089927dd3fa34967dbc",
    "6afb1089412a1f70eef965e8", "6afb1089950941c7f647c986", "6afb10899e46fbbcf9b5e36f", "6afb108902d63c76fa4472b3", "6afb108fe61609529f9f71ea",
    "6afb1089c66ac1acbd860913", "6afb108a66afaf6b5130d136", "6afb108a124982256d44e126", "6afb1089f26ff0e0a2ea028b", "6afb10895fb871c7c4f2d345",
    "6afb10896a1a84549fd61d9a", "6afb1089fe7b3160f21eb47c", "6afb1089f26ff0e0a2ea0294", "6afb1089fcf2f32cd822fb37", "6afb108a0c2168ede80e583f",
    "6afb1089e260efc7de44d075", "6afb108a29f6c7017b0f1fc1", "6afb108965211d28d312c842", "6afb108a507f0eb46b82f1db", "6afb1089f5fad3c6e69fa0a6"
  ];

  window.partnersShutterMobileFrameURLs = ids.map((id, index) =>
    `${base}${id}_${String(index + 1).padStart(4, "0")}.avif`
  );
})();
