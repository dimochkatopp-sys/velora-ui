# Contributing to Velora UI

For a bug report, include the component name, browser, viewport width, steps to reproduce, expected result and actual result. Remove personal data and client information from examples.

For a pull request, use a small focused branch. Keep runtime code dependency-free and scope styles to the component. Use native HTML where possible, test with a keyboard and honor reduced motion. Update the catalog, documentation and tests with any new behavior.

Run `node build.mjs`, then `node tests/check.mjs`. Serve the repository over HTTP and open `tests/browser.html`. Include the generated `index.html` when you commit catalog changes.

Submit only code and assets that you can contribute under the MIT license.
