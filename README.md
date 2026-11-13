# JDownloader Sidecar Exporter

This JDownloader Event Scripter creates a Kodi-style XML sidecar for each completed download. The scraper [Sidecar](https://github.com/stashapp/CommunityScrapers/tree/master/scrapers/Sidecar) in the [CommunityScrapers](https://github.com/stashapp/CommunityScrapers) Repo  can read the XML metadata and import both the direct download link and the source page as Stash URLs.

## Features

- Writes a same-basename `.xml` file beside each downloaded file.
- Adds the download filename as the title.
- Stores the direct download link and source page as separate URLs.
- Adds “Downloaded via JDownloader” and the download date to the description; URLs are not repeated there.
- Adds the JDownloader package name as a tag and always adds the `Jdownloader` tag.

## Setup and use

1. In JDownloader, enable the **Event Scripter** extension and add a script.
2. Paste in the exporter script and choose a trigger that runs when a download stops or completes. The script checks that the link is finished before writing a sidecar.
3. Save the script. If JDownloader prompts for permission to write files, allow it.
4. Download a test file. The XML is written to the package’s download folder, using the downloaded filename with `.xml` in place of its original extension. Event Scripter scripts are configured with a trigger, and permission prompts may appear when a script accesses files. <citation src="1"></citation>
5. Keep the XML beside the media file and make sure their basenames match—for example, `clip.mp4` and `clip.xml`.
6. Run the Sidecar scraper in Stash for the matching scene.

## Helpful notes

The title comes from the downloaded filename, while the package name becomes a tag. If the JDownloader comment contains useful context, it will appear at the beginning of the description.

The direct download link and source page are stored as separate URLs in the XML. Direct download links can sometimes expire, so the source page may be the more durable link. A same-basename XML file is overwritten if another completed download writes to that path.
