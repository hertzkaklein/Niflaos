# Changing the Niflaos homepage

Edit `features.js` on a review branch. Change the first item in `cover` to choose the opening illustration. Visitors can switch among the cover topics. The two items in `highlights` appear underneath.

For a weekly or fortnightly change, add a row to `schedule` using the commented example. Use a date formatted YYYY-MM-DD and include both lists. The latest eligible row wins on page load, using New York time. With an empty schedule, the ordinary lists apply. A schedule selects existing content. It does not publish anything, send mail, or hide future content from readers.

## Add a story

1. Give the story a unique key under `stories`. Copy an illustrated entry, change the wording, add the art and alt text, and set its link. Use ink for engravings on white, storm for wide dark artwork or space for a black background. Include a credit and creditUrl for a photo.
2. Link to an existing destination or add a new article with its own permanent address. Keep the original article, game, media, and link so the archive still works. Adding a listing alone does not create an article or a game.
3. Use illustrated entries for the cover and highlights. The archive lists every story, including text-only links. Issue and quiz records still live in WEEKS and ISSUES in index.html.
4. Preview on desktop and mobile. Check the illustration, photo switch, action and archive link. Test the magazine, quiz and sheet before approving a release.

## Subscriptions

Set emailSignup and whatsapp to approved HTTPS signup links and correctionsEmail to a public contact address. Never put passwords or API keys in this file. There is no subscriber database in this static site.
