export default [
  { ignores: ["dist/**", ".idea/**"] },
  {
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
    },
  },
  {
    files: ["src/**/*.js"],
    languageOptions: {
      globals: Object.fromEntries(
        [
          "HTMLElement",
          "document",
          "window",
          "customElements",
          "URLSearchParams",
          "setTimeout",
          "clearTimeout",
          "setInterval",
          "clearInterval",
        ].map((name) => [name, "readonly"]),
      ),
    },
  },
];
