if (link.isFinished()) {
    // 1. Gather file and folder paths
    var fileDirectory = link.getPackage().getDownloadFolder();
    var fileNameWithExt = link.getName();

    var lastDotIndex = fileNameWithExt.lastIndexOf('.');
    var fileNameBase = (lastDotIndex > 0)
        ? fileNameWithExt.substring(0, lastDotIndex)
        : fileNameWithExt;

    if (fileNameBase === "") {
        fileNameBase = fileNameWithExt;
    }

    var jsonOutputPath = fileDirectory + "/" + fileNameBase + ".info.json";

    // 2. Fetch both the direct link and source tracking URLs
    var directLink = link.getUrl() || "Unknown";
    var sourceUrl = link.getPluginURL() || link.getContentURL() || "Unknown";
    var packageName = link.getPackage().getName();

    // Generate date in YYYY-MM-DD format
    var dateObj = new Date();
    var yyyy = dateObj.getFullYear().toString();
    var mm = ("0" + (dateObj.getMonth() + 1)).slice(-2);
    var dd = ("0" + dateObj.getDate()).slice(-2);
    var downloadDate = yyyy + "-" + mm + "-" + dd;

    // 3. Create a descriptive multi-line note string for Stash
    var notesText = "Downloaded via JDownloader\n" +
                    "• Direct File Link: " + directLink+ "\n" +
                    "• Source Page: " + sourceUrl + "\n" +
                    "• Download Date: " + downloadDate;
                    
    // 4. Construct the updated yt-dlp schema
    var infoJson = {
        "id": fileNameBase,
        "title": fileNameBase,
        "url": directLink,
        "webpage_url": directLink,
        "extractor": "jdownloader",
        "tags": [packageName],
        "description": notesText
    };

    // 5. Output the JSON file
    try {
        writeFile(jsonOutputPath, JSON.stringify(infoJson, null, 4), false);
    } catch (err) {
        log("Stash JSON Link Tweak Error: " + err.message);
    }
}
