## FAQ

__Can deleted visits be restored?__

No. Visits are removed from Matomo's raw data tables for good. Make a database backup before large deletions.

__How is this different from Matomo's GDPR tool?__

It uses the same deletion routine, but selects visits by segment, date range and website instead of one person at a time.

__Are my reports corrected?__

Yes. The affected days are marked for processing again, including roll-up websites. The reports are right when they are next opened or, where only a cron job calculates reports, after its next run; the page tells you which applies. If Matomo deletes old raw data and calculates reports when they are opened, open the changed reports while their raw data is still there: a report that is calculated later is empty or incomplete. `./console core:archive` does that for all reports except those with segments that are processed in real time. The unique visitors of the week and the month whose raw data is partly deleted can come out too low after a deletion; if your Matomo also calculates yearly unique visitors (off by default), the same holds for that year.

__Why does my IP address match nothing?__

Matomo shortens the IP addresses it stores, by two bytes in its default setting: 198.51.100.7 becomes 198.51.0.0. Then a whole address or a narrow range usually matches nothing, and a shortened address stands for up to 65,536 addresses, so a segment on it can match other visitors too. After "Check matches" the page tells you when this applies, and when nothing matched it offers to check again with the shortened address.

__What happens if I close the page?__

The deletion continues: an hourly background task goes on where it stopped (unless a super user switched background processing off in the settings), and very large deletions can run on the console without a time limit.

__Who can delete visits?__

Super users only.

__Does a segment on pages delete only those pages?__

No. A segment on page or conversion data deletes the whole matching visit.

__Where do I find more Feinwerk plugins?__

Install Feinwerk Connector from the Matomo Marketplace. It lists all Plugins for Matomo by Feinwerk, free and paid, and installs and updates them with one click.
