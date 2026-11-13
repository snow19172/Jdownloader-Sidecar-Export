if (link.isFinished()) {
    // XML-escape text so comments and URLs cannot break the sidecar.
    function xmlEscape(value) {
        return String(value)
            .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&apos;");
    }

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

    // Sidecar looks for a same-basename .xml file.
    var xmlOutputPath = fileDirectory + "/" + fileNameBase + ".xml";

    // 2. Fetch links and other metadata
    var directLink = link.getUrl() || "Unknown";
    var sourceUrl = link.getPluginURL() || link.getContentURL() || "Unknown";
    var packageName = link.getPackage().getName() || "";
    var linkComment = link.getComment() || "";

    // Generate date in YYYY-MM-DD format
    var dateObj = new Date();
    var yyyy = dateObj.getFullYear().toString();
    var mm = ("0" + (dateObj.getMonth() + 1)).slice(-2);
    var dd = ("0" + dateObj.getDate()).slice(-2);
    var downloadDate = yyyy + "-" + mm + "-" + dd;

    // Put the comment first in the description, when one exists
    var commentText = linkComment
        ? "" + linkComment + "\n"
        : "";

    // Keep the download note and date, but omit URLs from the description
    var notesText = commentText +
                    "Downloaded via JDownloader\n" +
                    "• Download Date: " + downloadDate;

    // 3. Create tags, avoiding a duplicate Jdownloader tag
    var tagNames = [];

    if (packageName) {
        tagNames.push(packageName);
    }

    var hasJdownloaderTag = false;
    for (var i = 0; i < tagNames.length; i++) {
        if (tagNames[i].toLowerCase() === "jdownloader") {
            hasJdownloaderTag = true;
            break;
        }
    }

    if (!hasJdownloaderTag) {
        tagNames.push("Jdownloader");
    }

    var tagElements = "";
    for (var j = 0; j < tagNames.length; j++) {
        tagElements += "    <tag>" + xmlEscape(tagNames[j]) + "</tag>\n";
    }

    // The Sidecar Kodi parser reads repeated <url> elements.
    var urlElements = "";

    if (directLink !== "Unknown") {
        urlElements += "    <url>" + xmlEscape(directLink) + "</url>\n";
    }

    if (sourceUrl !== "Unknown" && sourceUrl !== directLink) {
        urlElements += "    <url>" + xmlEscape(sourceUrl) + "</url>\n";
    }

    // 4. Construct Kodi-style XML
    var xmlOutput =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        "<movie>\n" +
        "    <title>" + xmlEscape(fileNameBase) + "</title>\n" +
        "    <plot>" + xmlEscape(notesText) + "</plot>\n" +
        urlElements +
        tagElements +
        "</movie>\n";

    // 5. Write the XML sidecar
    try {
        writeFile(xmlOutputPath, xmlOutput, false);
    } catch (err) {
        log("Stash Sidecar XML Error: " + err.message);
    }
}
