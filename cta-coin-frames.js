(function () {
  const base = "https://cdn.prod.website-files.com/6ac4f76204430eb900a80285/";

  const ids = [
    "6ad217ba11a3f5504bc50eaf", "6ad217baa47d4f2d0faadee0", "6ad217bc831de0fa86a4dfca", "6ad217bab1c4d00e7a2c4629", "6ad217ba11a3f5504bc50eb2",
    "6ad217bb43829e389a4b3e33", "6ad217bab1c4d00e7a2c4671", "6ad217bae14a351c4c3a6ea4", "6ad217ba82cb766f16ef5756", "6ad217bb1cf14c09beb2d585",
    "6ad217ba959ad8a31e26221d", "6ad217bb1d23302bde854829", "6ad217baf926cd24408632b3", "6ad217bab1c4d00e7a2c4630", "6ad217c7e56e845ad974755e",
    "6ad217baba7586accb0fb3bf", "6ad217bac93335cbf562ef27", "6ad217ba733ee95b1dc2bbdb", "6ad217ba43efd0c91bd8420a", "6ad217ba7fb35a4aae957607",
    "6ad217bb1d23302bde8547e5", "6ad217ba43829e389a4b3da8", "6ad217ba961d47f1b526cdd4", "6ad217c3426dd13e845a0903", "6ad217ba959ad8a31e2621f1",
    "6ad217baba7586accb0fb39e", "6ad217ba1d23302bde854770", "6ad217ba1d23302bde854759", "6ad217ba1cf14c09beb2d540", "6ad217bae463dee21817717b",
    "6ad217ba7fe05daffb6f47f4", "6ad217baa47d4f2d0faade9b", "6ad217bab1c4d00e7a2c4666", "6ad217ba418c5af2c45087fa", "6ad217ba092593be162f6a61",
    "6ad217badcb1889d3e25d4a3", "6ad217baecb2766668362f33", "6ad217bbf926cd24408632ec", "6ad217bbb1c4d00e7a2c467c", "6ad217bae463dee2181771d7"
  ];

  window.ctaCoinFrameURLs = ids.map((id, index) =>
    `${base}${id}_5_${String(index).padStart(2, "0")}.avif`
  );
})();
