# Changelog

## 5.5.1

- Installing the Feinwerk Connector from this plugin's page: when the download brings no file, the installation stops with a message, and the page shows how to install the connector by hand.
- When the installation fails for another reason, for example because a firewall keeps Matomo from its Marketplace, the page shows Matomo's message and the steps by hand, too, with a link to the plugins page and a note on the connection the connector needs. Screen readers start at the message.
- When copying the connector's files fails, for example because the disk is full, the page removes the incomplete connector again. Before, it could offer to activate it, and Matomo's pages then stopped working. A second click waits for the first installation instead of starting another one beside it.
- The command for the command line on that page has a copy button and is shown in full on phones, and the page says that one of the two download sources is enough.
- The texts of the step-by-step check behind "Check matches" are now translated in all 29 languages. Before, 24 of them showed these texts in English.
- The links in the tips below the admin page and in Matomo's reports are easier to tap, and the frame around a link that has the keyboard focus is easier to see in dark mode.

## 5.5.0

- **Requires Matomo 5.12 or newer.** On Matomo 5.1 to 5.11 version 5.4.0 stays installed and keeps working.
- **Custom dimensions, please check earlier deletions:** with versions up to 5.4.0 a deletion started on the admin page could take too many visits when all of this came together: the segment had a condition "is not" or "does not contain" on a custom dimension; another website was selected in Matomo than the one you deleted from; and the dimension with this number is an action dimension on the website you deleted from, but a visit dimension on the selected one. Then visits that had the excluded value on one page and not on another were deleted as well. The number and the sample shown before deleting already included them. A deletion created on the console or through the API could be affected as well, if a page open in Matomo (this plugin's admin page or the Visits Log with the delete button) carried it on; then more visits were deleted than the number shown before. Deletions that ran on the console from start to end were not affected. Now the custom dimensions of the website you delete from always apply, and a segment is no longer refused because the selected website does not have the dimension.
- "Check matches" works on very large websites, too: it counts in steps of a few seconds instead of one long request that ran into the time limit of the web server, shows how far it is and how many visits it has found, and can be stopped. A deletion started from the page begins without counting again.
- Checking and deleting on hundreds of websites at once needs far less memory, for 500 websites about 60 MB instead of 230 MB.
- 24 more languages: Basque, Bulgarian, Catalan, Chinese (simplified and traditional), Czech, Danish, Dutch, Finnish, Greek, Hungarian, Indonesian, Japanese, Korean, Norwegian (Bokmål and Nynorsk), Polish, Portuguese (Brazil and Portugal), Romanian, Swedish, Turkish, Ukrainian and Vietnamese.
- Segments that depend on the time zone of the website, as some plugins add them, are right on the console and in the hourly background task, too.
- API: the new method `previewDeletionInSteps` checks in short calls, for large websites; `createJob` takes its total as `countedVisits` and does not count again.
- The status in the History and the link to the visitor profile on phones stay on one line in every language. On screens narrower than 1600 px the sample leaves more room for that link.
- With `feedback = 0` the support link below the admin page is there again in browsers that had voted thumb down before.
- Dark mode: the grey of the Feinwerk logo is easier to read.
- German: the texts call the Visits Log "Besucher-Log", as Matomo 5 does.

## 5.4.0

- The tip on Feinwerk Tracking Spam Score below the admin page shows for 30 days after a deletion; then it makes room for the other tips. Before, it could stay for good.
- The tips on paid Feinwerk plugins name the free trial with its price, where your Matomo can start one (with Feinwerk Connector 5.16.0 or newer).
- When the connection to the server is lost, the page and the button in the Visits Log say so after about a second. Before, they waited without a message. If it happens while a deletion starts, the message asks you to look in the History first, because the deletion may have started all the same. The button in the Visits Log says likewise that the visit may be gone.
- When nothing matches, the page gives one answer with the reason, also for days whose raw data Matomo has already deleted, and for an IP address a button that checks again with the address as Matomo stores it. The console names deleted raw data then, too, and `FeinwerkDeleteVisitsFilter.previewDeletion` returns `raw_data_limit` also when nothing matches.
- When your Matomo shortens the IP addresses it stores, a warning at the matches and in the confirmation says that a shortened address can match other visitors too. Before, it was a small note below the matches.
- The delete button in the Visits Log names a visit by the time of its first action, as Matomo's entry of the visit does. Before, it was the time of the last action.
- When "Continue deletion" in the History gets no answer from the server, the message says that the deletion may go on all the same.
- The result of a deletion starts with its outcome in bold; the note to open the changed reports in time stands on its own below it.
- For one website the matches show the number once, in the heading, with the link to the Visits Log beside it.
- When you have to type the number of visits to confirm a deletion on a phone, the dialog starts at its title, and the number and the days stand again at the field.
- The feedback question below the admin page: a short question in a very narrow window, and after a vote with the keyboard the focus goes on to the support link. After a thumb down the thanks ends with the link to the contact form.
- Dark mode: the frame around the element that has the keyboard focus is lighter and easier to see.

## 5.3.0

- **Corrected reports for earlier deletions, one click per deletion:** if you deleted visits with a version before 5.2.1 and reports with a segment still show them, open the History, then the details of that deletion, and choose "Recalculate reports". Matomo calculates the days of that deletion again, as far as it still has the raw data of their week and month. Also on the console (`./console feinwerkdeletevisitsfilter:jobs --recalculate=12`) and in the API (`recalculateReports`).
- The matches show their share of all visits, for example "400 of 12,300 (3%)", per website, in total and in the confirmation. When a segment matches at least half of a website's visits in the period, the page and the confirmation say so.
- A segment with an IP address: when Matomo shortens the addresses it stores, the page says how many addresses a stored one stands for, and that a whole address or a narrow range usually matches nothing.
- The page says when the reports show a deletion: when they are next opened, or after the next archiving run, depending on your Matomo. Where Matomo deletes old raw data, it also says which changed reports you have to open before that, so that they do not end up empty.
- After "Check matches" the page scrolls to the matches, so the notes above them are read before the delete button is used.
- When Matomo deletes old raw data and the date range reaches that limit, the page says before you delete which reports keep their numbers, and for which week and month the unique visitors can come out too low.
- A deletion takes only visits that had started when you checked the matches; before, visits that started until you confirmed were included. API: `previewDeletion` returns the time as `checked_at`, `createJob` takes it as `startedUpTo`.
- When "Check matches" or the start of a deletion does not work, the message stands beside the button; before, it could be out of view.
- While you scroll through the matches, the tables no longer cover the buttons at the bottom of the screen.
- After you stop a deletion, its result line says how many visits had already been deleted.
- After a deletion the tip line below the admin page names Feinwerk Tracking Spam Score, which can keep bots out before they are counted, as long as it is not installed.
- Fixed: on Matomo 5.1 to 5.8 visits could not be deleted on the admin page. On 5.1 the form did not appear, up to 5.8 "Check matches" always answered that the segment was missing. The console and the API were not affected.

## 5.2.1

- After a deletion, reports with a segment lose the deleted visits too, on every Matomo. Before, they could keep showing them for good where reports are calculated when somebody opens them (Matomo's default setting), also with an archiving cron. The same holds for days on which a deletion leaves no visit at all, where only a cron job archives. To correct a segment's reports after a deletion made with an earlier version, name the website, the days and the segment: `./console core:invalidate-report-data --sites=1 --dates=2026-11-01,2026-11-30 --segment="deviceType==smartphone"`.
- A semicolon or comma inside a segment value and a space or plus sign at its end (for example a page title that ends with `;`) are matched exactly as in Matomo. Before, they could get lost, so the segment matched more visits than its text says; the number and the sample shown before deleting already included them. The link to the Visits Log shows the same visits.
- When a deleted visit started on a day whose raw data Matomo has already deleted, the reports of that day stay as they are.

## 5.2.0

- Spanish and Italian texts quote values with «…» like the rest of the language.
- Feedback votes use the Feinwerk Connector's store address only while the connector is activated; otherwise they go to Feinwerk's store.
- New: a delete button in Matomo's Visits Log. When a super user switches it on in the plugin's settings, super users see a button at every visit that deletes this one visit after a confirmation; the deleted visit then shrinks to one line that names it, and a failure is shown at the visit. The History lists these deletions with the source "Visits Log". API: `deleteVisit`.
- The buttons of the Delete form stay at the bottom of the screen while the form is in view, with a short summary of what they act on (the websites and days, or the number of matching visits); the website selector and the segment's remove button stay below them.
- After the start the page scrolls to the running deletion; when it ends, a line with its result stays there with "Show in History" and "Hide". Stop sits at the right of the deletion's heading, the progress next to the bar.
- API: the deprecated method `deleteVisits` deletes only the visits that started up to the call. On servers that keep a short time limit for one request, it answers with an error that names the deletion, which continues in the background (or with the console command `feinwerkdeletevisitsfilter:work`).
- A deletion takes only the visits that started before it was confirmed; visits that start while it waits or runs are kept. The confirmation dialog and the console say so.
- On phones the buttons of the dialogs before deleting, stopping and continuing a deletion wrap inside the dialog instead of hiding the second one below it.
- While the matches are checked again, the page shows that it is working and the delete button waits for the new number.
- On narrow screens the history no longer draws a line under every field of a deletion.
- Wording: after a lost connection the page says it tries again shortly; "Batch size" in sentence case; the batch size setting speaks of batches and writes 10,000 with a thousands separator.
- The button that checks the matches has a stronger colour in light and dark mode (at least 4.5:1 for its text).
- The typed confirmation accepts the number as Matomo shows it in every language, also with the Indian grouping (12,34,567).
- Less load on every Matomo page: the texts of this plugin are now sent only with its own pages, not with the dashboard and every report (about 20 KB less per page).
- A segment with more than 20 conditions (for example a long list of IP addresses) opens as text instead of in Matomo's segment editor, which asked the server for suggestions once per condition and could stall the page.
- After repeated errors (for example an expired login) the admin page asks the server less and less often, at most once a minute.
- API and console: a number that is not a whole number (for example `limit=abc`, `idJob=12abc`, `--max-time=abc` or the console's batch size `abc`) is refused with HTTP 400 or an error that names the parameter, instead of being read as another number or the default.
- A deletion that is interrupted while it deletes a batch (for example by a database restart) deletes that batch completely when it continues, also when the segment refers to pages or conversions.
- A deletion that pauses goes on after the last deleted visit instead of searching part of the period again, and deletions over many websites keep their saved progress small.
- When a deleted visit started before midnight, the reports of the day before are processed again as well; for a visit over several days (Matomo's `create_new_visit_after_midnight = 0`) every day from its first to its last action.
- A deletion started through the API with `expectedVisits` or from the console no longer counts all matching visits a second time before it starts.
- The admin page also opens when the address names no website, for example after a click in the administration menu on the connector installer's page; it then starts with the first website.
- French texts keep a colon, semicolon, exclamation or question mark on the line of the word before it.
- The buttons of the connector installer have a stronger colour in light and dark mode, and after a failed activation the installer page shows the real state (Activate) at once.
- Secondary buttons (Stop, Refresh, Show all, Previous, Next, Check matches again, Add all matching) now have a visible outline instead of plain capital letters, in a darker shade that is easier to read, and they no longer stay filled after a click.
- The saved segments are offered completely, not only the first 100, and the pages of the history work with every `API_datatable_default_limit`.
- Works on servers that switch off PHP functions such as `set_time_limit` (`disable_functions`): the admin page, the hourly task and the API now delete within the time limit the server keeps, instead of failing with an error.
- Feinwerk tips: the campaigns tip offers the free plugin Feinwerk Campaign Manager; where it is installed, the tip opens its overview, and it no longer shows once Campaign Manager is connected or switched off; on narrow screens the connector tip uses a short link text; the label of the connector installer's button sits in the middle.
- The tip line below the admin page keeps its sentence only when it fits whole on narrow screens. The connector installer's button may wrap, screen readers hear its progress, and the button works again when you come back to the page with the browser's back button.

## 5.1.0

- Preview: the sample shows browser and operating system by name (the code on hover) and covers every website with matches instead of only the first one.
- Admin page: once the matches are shown, the delete button is the only filled button; the button that deletes in the confirmation dialog is red like the delete button of the page; the dialogs before deleting, stopping and continuing a deletion show the action first and Cancel last, as Matomo does, and put the focus on the safe choice in every supported Matomo version; the date and saved segment selects line up with the other fields; an untouched segment condition no longer shows a half finished definition.
- History: when no deletion matches the filters, the page says so and offers to show all; numbers in the details are formatted.
- Wording: the English page says "Stop" for stopping a deletion and "Started via" for the filter; date ranges read "du ... au ..." in French, "del ... al ..." in Spanish and "dal ... al ..." in Italian.
- Keyboard and screen readers: the tabs work with the arrow keys and show the focus, the details link says whether it is open, and each remove button names its website.
- A deletion survives a short loss of the database connection ("MySQL server has gone away"): it connects again and continues. If the database stays away, the deletion is marked as failed and can be continued from the history, and the next deletion starts at once instead of after up to 10 minutes.
- API for scripts and AI assistants: createJob takes expectedVisits (nothing is queued when the number of matching visits differs) and dryRun=1 (only counts) and returns the created job; getJobs and createJob refuse unknown filter and source values with the allowed ones; every method describes its parameters and result, and the README shows example calls; an internal helper no longer appears in Matomo's API list.
- The Feinwerk Connector tip leads super users to the one-click installer under Administration, Feinwerk Plugins, where it is offered.
- The connector installer shows its progress after the click and takes no second click; it also updates a connector that no longer fits this Matomo instead of activating it.
- The tip below the admin page drops its sentence on very narrow screens instead of cutting it; the Feinwerk tip on the start page of the administration sits below Matomo's own notices.
- A deletion that makes no progress for two minutes now says since when and that it continues by itself; the admin page no longer says that another process is working then. A deletion that searches a long period for rare matches counts as working, not as stalled.
- History: the outcome and the actions stay in view (who started a deletion and how long it took are shown under the time and the count), dates no longer break in the middle, and on narrow screens each deletion is shown as one block with its fields aligned.
- Better contrast for the instruction in the confirmation dialog and for the website choice; the website name filter wraps on narrow screens; French texts put a space before colons.

## 5.0.5

- Super users no longer see the Feinwerk Connector tip where Matomo's Marketplace offers only a download instead of its install button (automatic updates switched off or a multi-server setup).
- The plugin is now also available in French, Spanish and Italian.
- Super users can install and activate the free Feinwerk Connector with one click under Administration, Feinwerk Plugins, while it is not active; `connector_installer = 0` hides the entry.
- The Feinwerk Connector link in the tip below the admin page opens in the same tab when it leads a super user into their own Matomo Marketplace.

## 5.0.4

- The tip below the admin page also points to the Feinwerk Connector on the Matomo Marketplace while it is not installed and this Matomo can install plugins from its Marketplace (not in Matomo for WordPress, where it cannot install plugins yet).
- The tip below the admin page starts with the Feinwerk Plugins logo; on narrow screens only its round mark.
- The hide control of the tip below the admin page stays right after its link, also next to other Feinwerk plugins.

## 5.0.3

- "1 website added." instead of "1 websites added." when a name filter adds a single website.
- API errors for scripts and integrations come with a fitting HTTP status: 400 for invalid input, 404 for an unknown deletion.
- The Feinwerk tip on the start page of Matomo's administration now appears at the top of the page.
- The Feinwerk tips on the start page of the administration and on matching reports show the Feinwerk Plugins logo.
- The feedback question and the tip below the admin page are quieter and always take a single line; the support link has a help icon.

## 5.0.2

- History: the start of a deletion is shown like the date ranges (for example 2026-11-11 22:57), and website names no longer wrap after every word.
- The total of the matching visits lines up with the counts above it.
- The confirmation field has some room next to its label, and long names of saved segments no longer run into the arrow of the list.

## 5.0.1

- The feedback question and the tip under the admin page now take a single compact line each.

## 5.0.0

- New version numbers that follow Matomo: version 5.x is for Matomo 5, version 6.x for Matomo 6.
- Below the admin page you can tell us whether deleting visits works as expected (thumbs up or down), and "Support" opens the Feinwerk contact form. The question can be switched off with `feedback = 0` (README, "Feedback and support").
- Short tips on other Feinwerk offers for administrators: one line under the admin page, one banner on the start page of Matomo's administration and one box at the end of the Campaigns, Ecommerce overview and Goals overview reports. A tip can be hidden for 30 days, and `promotions = 0` switches them off (README, "Tips from Feinwerk").
- The plugin's settings in General settings are headed "Feinwerk Delete Visits Filter".

## 2.2.3

- The history fits the page: its filters line up, and wide tables scroll inside their box instead of widening the page.
- The custom date range shows both calendars side by side.
- The field for website names has a label for screen readers.
- The labels of the filters in the history start at the left edge of their field.
- The list of saved segments offers "Please choose" as its empty entry, and empty values show a plain hyphen.
- The console job list and the Activity Log show date ranges as "2026-01-01 to 2026-01-31".
- Small wording improvements in the plugin description, on the admin page and in the settings help.

## 2.2.2

- This version is for Matomo 5. Matomo 6 support comes with the next major version of the plugin.

## 2.2.1

- Clearer segment input: a switch between the segment editor and text mode; in text mode a full-width field that grows with the segment, with a short syntax hint and a character counter (segments longer than 8,192 characters are refused right away).
- The admin page is now compatible with Matomo's dark mode and follows the theme chosen in Matomo (light, dark or automatic).
- Segments are shown in one consistent, quieter style in the progress area, the history and the confirmation dialog.
- Number column headers are right-aligned like their values.

## 2.2.0

- New admin page:
  - choose one website, several websites (also all whose name contains a text) or all websites;
  - pick the date range from presets such as "last 30 days" or "last year", or from a calendar;
  - use a saved segment, the segment editor or plain text.
- "Check matches" shows the matching visits per website, a sample of visits (with the visitor profile) and a link to the visitor log before anything is deleted.
- Deleting 10,000 or more visits must be confirmed by typing the number of visits.
- Running deletions show their progress, speed and estimated remaining time, can be cancelled and continue after the page is reloaded. If the console or the background task is already working, the page shows that instead of competing with it.
- New history of all deletions with filters, details, "use as template" and "try again" for failed deletions.
- The admin page refuses segment conditions without a value (for example from an untouched row in the segment editor); deliberate "is empty" conditions still work in the console and the API.
- Website names with special characters are shown correctly in previews and console output.
- Faster deletions with negated page conditions (e.g. `pageUrl!@/spam`) over long date ranges.
- The admin page responds faster when several deletions are queued: it no longer starts another queued deletion late in a request.

## 2.1.0

- Deletions now run as jobs that keep going in the background: if the page is closed or a request times out, the
  hourly background task continues where the deletion stopped. Very large deletions can run without a time limit via
  `./console feinwerkdeletevisitsfilter:work`.
- Date ranges are interpreted in each website's timezone (previously UTC). The affected days are marked for
  re-processing in the website's timezone, including roll-up websites.
- Data of other plugins that store visit data in their own log tables (e.g. forms, heatmaps, media, A/B tests) is
  deleted together with the visits.
- Console: `feinwerkdeletevisitsfilter:delete` accepts several website IDs or `all`, shows the matches per website,
  asks for confirmation (`--yes` skips it) and offers `--dry-run`. New commands `feinwerkdeletevisitsfilter:work`
  and `feinwerkdeletevisitsfilter:jobs`. Scripts that run `feinwerkdeletevisitsfilter:delete` without a terminal must
  now pass `--yes`; without it the command stops with an error instead of deleting.
- New API methods `previewDeletion`, `createJob`, `processJobs`, `getJob`, `getJobs`, `cancelJob`, `retryJob`.
  `findVisits` and `deleteVisits` are deprecated but keep working.
- New settings: background processing time per hour and default batch size.
- Finished, failed and cancelled deletions appear in the Activity Log if that plugin is installed.
- Requires Matomo 5.1 or newer.
- Segments that Matomo would silently change are refused: a segment without a valid condition (it would match every visit) and segments longer than 8192 characters.
- Segments with a negated page condition (e.g. `pageUrl!@/spam`) follow Matomo's report semantics: a visit matches if none of its actions matches (this also includes visits without any page view).
- The admin page now shows errors returned by the API (previously some errors were shown as a completed deletion with 0 visits), and the deprecated `deleteVisits` API method reports an error unless the deletion finished within the request.

## 2.0.0

- The plugin is now published by Feinwerk.io and has been renamed from `DeleteVisitsFilter` to
  `FeinwerkDeleteVisitsFilter`.
- API methods are now `FeinwerkDeleteVisitsFilter.countVisits` and `FeinwerkDeleteVisitsFilter.deleteVisits`.
- The console command is now `feinwerkdeletevisitsfilter:delete`; the previous name
  `deletevisitsfilter:delete` keeps working as an alias.
- Upgrading from `DeleteVisitsFilter`: activate `FeinwerkDeleteVisitsFilter`, then uninstall
  `DeleteVisitsFilter`. No settings or data need to be migrated.

## 1.0.0

- Initial release.
